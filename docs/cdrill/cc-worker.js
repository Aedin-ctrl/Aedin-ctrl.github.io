/* Compiles and runs the C, off the main thread. Wraps binji/wasm-clang
   (toolchain/, Apache-2.0) without modifying it: clang -cc1 to an object,
   wasm-ld to a wasm module, then instantiate it once per test case. */
'use strict';
importScripts('toolchain/shared.js');

const CC_ARGS = [
  '-disable-free', '-isysroot', '/',
  '-internal-isystem', '/include',
  '-internal-isystem', '/lib/clang/8.0.1/include',
  '-ferror-limit', '19', '-fmessage-length', '0', '-fno-color-diagnostics',
];
const STACK = 1024 * 1024;

let api = null, prog = null, sink = () => {};
const ansi = s => s.replace(/\x1b\[[0-9;]*m/g, '');
/* The wasm-clang host prints its own "Error: process exited with code N."
   whenever a tool exits non-zero. That is ours, not the program's. */
const EXITED = /Error: process exited with code \d+\.\n?$/;
const clean = s => ansi(s).replace(EXITED, '').trim();

const CRASHES = [
  [/call stack size exceeded|stack overflow/i, 'ran out of stack - runaway recursion?'],
  [/out of bounds/i, 'bad memory access: an index or pointer outside what the program owns'],
  [/unreachable/i, 'the program hit a trap (undefined behaviour)'],
  [/divide by zero|integer division/i, 'divided by zero'],
];
const explain = msg => {
  for (const [re, text] of CRASHES) if (re.test(msg)) return 'crashed: ' + text;
  return 'crashed: ' + msg;
};

async function ready() {
  if (api) return api.ready;
  api = new API({
    readBuffer: f => fetch(f).then(r => r.arrayBuffer()),
    compileStreaming: f => fetch(f).then(r => r.arrayBuffer()).then(b => WebAssembly.compile(b)),
    hostWrite: s => sink(s),
    clang: 'toolchain/clang.wasm', lld: 'toolchain/lld.wasm',
    sysroot: 'toolchain/sysroot.tar', memfs: 'toolchain/memfs.wasm',
  });
  await api.ready;              // memfs up and the sysroot untarred
  api.hostLog = () => {};       // drop the demo's decorative "> clang ..." logging
  api.hostLogAsync = (msg, p) => p;
  return api.ready;
}

async function build(source) {
  await ready();
  let diag = '';
  sink = s => { diag += s; };
  prog = null;
  api.memfs.addFile('prog.c', source);
  try {
    const clang = await api.getModule('toolchain/clang.wasm');
    await api.run(clang, 'clang', '-cc1', '-emit-obj', ...CC_ARGS,
                  '-O0', '-std=c11', '-Wall', '-Wextra',
                  '-o', 'prog.o', '-x', 'c', 'prog.c');
  } catch (e) {
    return {ok: false, stage: 'compile', diag: clean(diag)};
  }
  try {
    const lld = await api.getModule('toolchain/lld.wasm');
    await api.run(lld, 'wasm-ld', '--no-threads', '-z', `stack-size=${STACK}`,
                  '-Llib/wasm32-wasi', 'lib/wasm32-wasi/crt1.o', 'prog.o',
                  '-lc', '-lm', '-o', 'prog.wasm');
    prog = await WebAssembly.compile(api.memfs.getFileContents('prog.wasm').slice().buffer);
  } catch (e) {
    return {ok: false, stage: 'link', diag: clean(diag) + '\n' + e.message};
  }
  return {ok: true, diag: clean(diag)};
}

async function run(stdin) {
  if (!prog) return {error: 'nothing built'};
  let out = '';
  sink = s => { out += s; };
  api.memfs.setStdinStr(stdin == null ? '' : String(stdin));
  let exit = 0, crash = null;
  try {
    await api.run(prog, 'prog.wasm');
  } catch (e) {
    if (typeof e.code === 'number') exit = e.code;
    // A wasm trap is this build's segfault: out-of-bounds, a bad call, or the
    // stack blown by runaway recursion.
    else crash = explain(e.message);
  }
  out = ansi(out);
  if (crash) {                       // drop the host's error dump and stack
    const i = out.lastIndexOf('Error: ');
    if (i >= 0) out = out.slice(0, i);
  }
  return {stdout: out.replace(EXITED, ''), exit, crash};
}

self.onmessage = async ev => {
  const {id, kind, data} = ev.data;
  let result;
  try {
    if (kind === 'warm') { await ready(); result = {ok: true}; }
    else if (kind === 'build') result = await build(data);
    else if (kind === 'run') result = await run(data);
    else result = {error: 'unknown message ' + kind};
  } catch (e) {
    result = {error: String(e && e.message || e)};
  }
  self.postMessage({id, result});
};
