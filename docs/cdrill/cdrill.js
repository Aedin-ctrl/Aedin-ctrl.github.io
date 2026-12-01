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


/* ---- C++ ---- */

function classNames(code) {
  const out = [];
  const re = /\bclass\s+([A-Za-z_]\w*)/g;
  let m;
  while ((m = re.exec(code))) out.push(m[1]);
  return out;
}

/* A constructor DEFINITION: Name(...) { with a body, or Name::Name(. An object
   declaration like `Student s("Ann");` has no body, so it does not count. */
function hasConstructor(code) {
  if (/\b([A-Za-z_]\w*)::\1\s*\(/.test(code)) return true;   // Name::Name(, class declared elsewhere
  return classNames(code).some(n =>
    new RegExp('(^|[^\\w~])' + n + '\\s*\\([^;)]*\\)\\s*(:[^{;]*)?\\{', 'm').test(code) ||
    new RegExp('\\b' + n + '::' + n + '\\s*\\(').test(code));
}

function baseNames(code) {
  const out = [];
  const re = /\bclass\s+\w+\s*:\s*(?:public|protected|private)\s+([A-Za-z_]\w*)/g;
  let m;
  while ((m = re.exec(code))) out.push(m[1]);
  return out;
}

/* : Base(...) in a constructor's initialization section. */
function hasBaseCtorCall(code) {
  return baseNames(code).some(b =>
    new RegExp('\\)\\s*:[^{;]*\\b' + b + '\\s*\\(').test(code));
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
  /* --- C++ --- */
  'class':          ['a class', /\bclass\s+\w+/],
  'inheritance':    ['a derived class (class D : public B)', /\bclass\s+\w+\s*:\s*(public|protected|private)\s+\w+/],
  'constructor':    ['a constructor', hasConstructor],
  'destructor':     ['a destructor (~ClassName)', /~\s*\w+\s*\(\s*\)/],
  'virtual':        ['virtual', /\bvirtual\b/],
  'virtual-destructor': ['a virtual destructor', /\bvirtual\s*~/],
  'pure-virtual':   ['a pure virtual function (= 0)', /\bvirtual\b[^;{]*=\s*0\s*;/],
  'member-init-list': ['an initialization section ( : member(value) )', /\)\s*:\s*\w+\s*[({]/],
  'base-constructor-call': ['a call to the base constructor in the initialization section', hasBaseCtorCall],
  'operator-overload': ['an overloaded operator', /\boperator\s*(\+\+|--|\+|-|\*|\/|%|==|!=|<=|>=|<<|>>|<|>|\[\s*\]|=)/],
  'operator<<':     ['operator<<', /\boperator\s*<</],
  'operator[]':     ['operator[]', /\boperator\s*\[\s*\]/],
  'operator=':      ['operator=', /\boperator\s*=\s*\(/],
  'copy-constructor': ['a copy constructor ( ClassName(const ClassName&) )', /([A-Za-z_]\w*)\s*\(\s*const\s+\1\s*&/],
  'friend':         ['a friend declaration', /\bfriend\b/],
  'const-member':   ['a const member function ( ) const', /\)\s*const\b/],
  'reference-param': ['a reference parameter (Type& name)', /[\w>\]]\s*&\s*\w+\s*[,)]/],
  'new':            ['new', /\bnew\b/],
  'new-array':      ['new Type[n]', /\bnew\s+[\w:<>]+\s*\[/],
  'delete':         ['delete', /\bdelete\b/],
  'delete-array':   ['delete [ ]', /\bdelete\s*\[\s*\]/],
  'this':           ['this', /\bthis\b/],
  'self-assignment-check': ['the self-assignment guard (this == &right)', /this\s*==\s*&/],
  'vector':         ['a vector', /\bvector\s*</],
  'push-back':      ['push_back', /\.push_back\s*\(/],
  'string-class':   ['a std::string', /\bstring\b/],
  'substr':         ['substr', /\.substr\s*\(/],
  'getline':        ['getline', /\bgetline\s*\(/],
  'protected':      ['protected', /\bprotected\s*:/],
  'static-cast':    ['static_cast', /\bstatic_cast\s*</],
  'nullptr':        ['nullptr', /\bnullptr\b/],
  'namespace':      ['a namespace', /\bnamespace\b/],
  'cout':           ['cout', /\bcout\b/],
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

root.CDrill = {stripNonCode, functions, classNames, CONSTRUCTS, describe, uses,
               checkConstructs, normalise, text};
})(typeof self !== 'undefined' ? self : this);
