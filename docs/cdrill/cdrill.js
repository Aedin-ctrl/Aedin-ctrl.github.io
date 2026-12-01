/* CDrill: what the grader can see in a piece of C. No DOM, no compiler -
   loaded by the page, the worker-free tests and the self-check alike. */
(function (root) {
'use strict';

/* Blank out comments and string/char literals so a printf("for(;;)") can't
   look like a loop. Keeps length and newlines so offsets stay usable. */
function stripNonCode(src) {
  let out = '', i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') {
      while (i < n && src[i] !== '\n') { out += ' '; i++; }
    } else if (c === '/' && src[i + 1] === '*') {
      while (i < n && !(src[i] === '*' && src[i + 1] === '/')) {
        out += src[i] === '\n' ? '\n' : ' '; i++;
      }
      out += '  '; i += 2;
    } else if (c === '"' || c === "'") {
      out += ' '; i++;
      while (i < n && src[i] !== c) {
        if (src[i] === '\\') { out += ' '; i++; }
        if (i < n) { out += src[i] === '\n' ? '\n' : ' '; i++; }
      }
      out += ' '; i++;
    } else { out += c; i++; }
  }
  return out;
}

/* s[i] is open. Index just past the matching close, or s.length. */
function matchDelim(s, i, open, close) {
  let depth = 0;
  for (; i < s.length; i++) {
    if (s[i] === open) depth++;
    else if (s[i] === close && --depth === 0) return i + 1;
  }
  return s.length;
}

const KEYWORDS = ['if', 'while', 'for', 'switch', 'return', 'sizeof', 'do', 'else'];
const DEF_RE = /^[ \t]*[A-Za-z_][\w \t*]*?\b([A-Za-z_]\w*)[ \t]*\([^;{]*\)\s*\{/gm;

function functions(code) {
  const out = [];
  DEF_RE.lastIndex = 0;
  let m;
  while ((m = DEF_RE.exec(code))) {
    if (KEYWORDS.indexOf(m[1]) >= 0) continue;
    const brace = code.indexOf('{', m.index + m[0].length - 1);
    out.push([m[1], code.slice(brace, matchDelim(code, brace, '{', '}'))]);
  }
  return out;
}

function hasRecursion(code) {
  return functions(code).some(([name, body]) =>
    new RegExp('\\b' + name + '\\s*\\(').test(body));
}

const LOOP_RE = /\b(for|while)\s*\(/g;

function hasNestedLoop(code) {
  LOOP_RE.lastIndex = 0;
  let m;
  while ((m = LOOP_RE.exec(code))) {
    const headEnd = matchDelim(code, code.indexOf('(', m.index), '(', ')');
    const rest = code.slice(headEnd);
    const off = headEnd + (rest.length - rest.replace(/^\s+/, '').length);
    const body = code[off] === '{'
      ? code.slice(off, matchDelim(code, off, '{', '}'))
      : code.slice(off, code.indexOf(';', off) + 1);
    if (/\b(for|while)\s*\(/.test(body)) return true;
  }
  return false;
}

function hasOwnFunction(code) {
  return functions(code).some(([name]) => name !== 'main');
}

/* key -> [human description, regex or predicate] */
const CONSTRUCTS = {
  'loop':        ['a loop (for / while / do)', /\b(for|while|do)\s*[({]/],
  'for-loop':    ['a for loop', /\bfor\s*\(/],
  'while-loop':  ['a while loop', /\bwhile\s*\(/],
  'nested-loop': ['a loop inside another loop', hasNestedLoop],
  'recursion':   ['recursion (a function that calls itself)', hasRecursion],
  'function':    ['a function of your own, besides main', hasOwnFunction],
  'if':          ['an if statement', /\bif\s*\(/],
  'else':        ['an else branch', /\belse\b/],
  'switch':      ['a switch statement', /\bswitch\s*\(/],
  'ternary':     ['the ternary operator ?:', /\?[^;]*:/],
  'pointer':     ['a pointer', /(\b(char|int|long|short|float|double|void|unsigned|signed|size_t|FILE|struct\s+\w+)\s*\*)|((^|[^\w)\]])\*[A-Za-z_(])/m],
  'address-of':  ['the address-of operator &', /(^|[^&\w])&[A-Za-z_]/m],
  'array':       ['an array', /[A-Za-z_]\w*\s*\[/],
  'malloc':      ['dynamic allocation (malloc / calloc)', /\b(malloc|calloc|realloc)\s*\(/],
  'free':        ['free() for everything you allocated', /\bfree\s*\(/],
  'struct':      ['a struct', /\bstruct\b/],
  'typedef':     ['a typedef', /\btypedef\b/],
  'printf':      ['printf', /\bprintf\s*\(/],
  'scanf':       ['scanf', /\bscanf\s*\(/],
  'string-lib':  ['a <string.h> function (strlen, strcpy, strcmp, ...)', /\b(strlen|strcpy|strncpy|strcmp|strncmp|strcat|strchr|strstr)\s*\(/],
  'bitwise':     ['a bitwise operator (<< >> & | ^ ~)', /<<|>>|\^|~|&\s|(^|[^|])\|([^|]|$)/m],
  'file-io':     ['file I/O (fopen / fclose)', /\bfopen\s*\(/],
  'sizeof':      ['sizeof', /\bsizeof\b/],
  'const':       ['const', /\bconst\b/],
  'global':      ['a global variable', /^[ \t]*(static\s+)?(unsigned\s+|signed\s+)?(char|int|long|short|float|double)\b[^(\n]*;[ \t]*$/m],
};

function describe(key) {
  return CONSTRUCTS[key] ? CONSTRUCTS[key][0] : key;
}

/* Unknown keys read as "used", so a typo in a concept file can never block a
   correct answer. build.mjs is what catches the typo. */
function uses(clean, key) {
  const c = CONSTRUCTS[key];
  if (!c) return true;
  return typeof c[1] === 'function' ? c[1](clean) : c[1].test(clean);
}

function checkConstructs(code, requires, forbids) {
  const clean = stripNonCode(code);
  return {
    requires: (requires || []).map(k => ({key: k, text: describe(k), ok: uses(clean, k)})),
    forbids: (forbids || []).map(k => ({key: k, text: describe(k), ok: !uses(clean, k)})),
  };
}

/* Trailing whitespace and blank lines at the end never decide a test. */
function normalise(s) {
  return String(s == null ? '' : s).replace(/\r\n/g, '\n')
    .split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n').replace(/^\n+|\n+$/g, '');
}

function text(v) { return Array.isArray(v) ? v.join('\n') : (v == null ? '' : String(v)); }

root.CDrill = {stripNonCode, functions, CONSTRUCTS, describe, uses,
               checkConstructs, normalise, text};
})(typeof self !== 'undefined' ? self : this);
