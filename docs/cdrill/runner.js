/* Drives cc-worker.js: build once, run each test case, and grade the result.
   The only way to stop a wasm program that never ends is to kill the worker,
   so a timeout terminates it and the next run starts a fresh one. */
(function (root) {
'use strict';
const C = root.CDrill;
const TIMEOUT_MS = 5000;     // per test case
const BUILD_TIMEOUT_MS = 180000;

let worker = null, seq = 0, waiting = new Map();

function spawn() {
  worker = new Worker('cc-worker.js');
  worker.onmessage = e => {
    const w = waiting.get(e.data.id);
    if (w) { waiting.delete(e.data.id); w.resolve(e.data.result); }
  };
  worker.onerror = e => {           // a worker that failed to start fails everything
    for (const w of waiting.values()) w.reject(new Error(e.message || 'worker failed'));
    waiting.clear();
    worker = null;
  };
  return worker;
}

function kill() {
  if (worker) worker.terminate();
  worker = null;
  waiting.clear();
}

function call(kind, data, ms) {
  const w = worker || spawn();
  const id = ++seq;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      waiting.delete(id);
      kill();
      reject(Object.assign(new Error('timeout'), {timeout: true}));
    }, ms);
    waiting.set(id, {
      resolve: v => { clearTimeout(timer); resolve(v); },
      reject: e => { clearTimeout(timer); reject(e); },
    });
    w.postMessage({id, kind, data});
  });
}

const warm = () => call('warm', null, BUILD_TIMEOUT_MS).catch(() => null);

/* Compile, run every test, and decide. Shape matches what the page renders. */
async function grade(code, concept, onStage) {
  const marks = C.checkConstructs(code, concept.requires, concept.forbids);
  const out = {requires: marks.requires, forbids: marks.forbids,
               tests: [], compiler: '', passed: false, solved: false, stage: 'run'};

  if (onStage) onStage('compiling');
  let built;
  try {
    built = await call('build',
      {source: code + (concept.harness ? '\n\n' + concept.harness : ''),
       lang: concept.lang || 'c'},
      BUILD_TIMEOUT_MS);
  } catch (e) {
    out.stage = 'compile';
    out.compiler = e.timeout ? 'The compiler took too long to answer. Try Run again.'
                             : 'The compiler could not be loaded: ' + e.message;
    return out;
  }
  out.compiler = built.diag || '';
  // The vendored libc++abi was built without exception support, so try/catch
  // cannot link. Say that instead of leaving clang's bare wording.
  if (/exceptions disabled|__cxa_(throw|begin_catch|allocate_exception)/.test(out.compiler))
    out.compiler += '\n\nNote: this in-browser toolchain has no C++ exception support, so ' +
                    'try / catch / throw cannot run here. Revise exceptions from your notes instead.';
  if (!built.ok) { out.stage = 'compile'; return out; }

  const tests = concept.tests || [];
  for (let i = 0; i < tests.length; i++) {
    const t = tests[i];
    const stdin = C.text(t.stdin);
    const expect = C.normalise(C.text(t.expect));
    const row = {name: t.name || ('test ' + (i + 1)), hidden: !!t.hidden, stdin, expect};
    if (onStage) onStage('running ' + (i + 1) + '/' + tests.length);
    let r;
    try {
      r = await call('run', stdin, TIMEOUT_MS);
    } catch (e) {
      row.ok = false;
      row.got = '';
      row.crash = e.timeout
        ? 'took longer than ' + (TIMEOUT_MS / 1000) + 's - an infinite loop?'
        : e.message;
      out.tests.push(row);
      // The worker is gone; everything after this would be a lie.
      for (let j = i + 1; j < tests.length; j++)
        out.tests.push({name: tests[j].name || ('test ' + (j + 1)), hidden: !!tests[j].hidden,
                        skipped: true, ok: false});
      return out;
    }
    row.got = C.normalise(r.stdout);
    row.ok = !r.crash && row.got === expect;
    if (r.crash) row.crash = r.crash;
    else if (r.exit !== (t.exit || 0)) row.note = 'the program exited with status ' + r.exit;
    out.tests.push(row);
  }

  out.passed = out.tests.length > 0 && out.tests.every(t => t.ok);
  out.solved = out.passed && out.requires.every(r => r.ok) && out.forbids.every(f => f.ok);
  return out;
}

root.CDrillRunner = {warm, grade, kill, TIMEOUT_MS};
})(self);
