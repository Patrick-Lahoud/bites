// Rich question text for lessons, challenges and placement.
//
// Content can use explicit markup:
//   {{v:name}}        a variable
//   {{n:42}}          a number
//   {{fn:print}}      a function name
//   {{s:"text"}}      a string
//   {{out:line}}      an exact required output line
//                     (use \n for more than one line; each line gets its own pill)
//
// Plain strings still work. The auto-detection pass colours quoted strings,
// numbers, calls like print(, and code-style names (snake_case, camelCase,
// or a name followed by =). Every plain character is HTML-escaped, so a
// question can never inject markup.

const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const QUESTION_MARKUP = {
  variable: "{{v:name}}",
  number: "{{n:42}}",
  function: "{{fn:print}}",
  string: '{{s:"text"}}',
  output: "{{out:exact line}}"
};

const MARKUP_RE = /\{\{(v|n|fn|s|out):([\s\S]*?)\}\}/g;

const span = (kind, text) => `<span class="q-${kind}">${esc(text)}</span>`;

function renderOutput(raw) {
  const lines = String(raw).replace(/\\n/g, "\n").split("\n");
  const pills = lines.map((line) => `<span class="q-out">${esc(line || " ")}</span>`).join("");
  return lines.length > 1 ? `<span class="q-out-stack">${pills}</span>` : pills;
}

const KIND_CLASS = { v: "var", n: "num", fn: "fn", s: "str" };

function explicitMarkup(kind, raw) {
  if (kind === "out") return renderOutput(raw);
  return span(KIND_CLASS[kind] || kind, raw);
}

const WORD_RE = /^[A-Za-z_][A-Za-z0-9_]*/;
const DOTTED_CALL_RE = /^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*\(/;
const CALL_AFTER_RE = /^\(/;
const ASSIGN_AFTER_RE = /^\s*=(?!=)/;
const NUMBER_RE = /^\d+(?:\.\d+)?(?![\w.])/;
const SNAKE_RE = /^[A-Za-z][A-Za-z0-9]*_[A-Za-z0-9_]+$/;
const CAMEL_RE = /^[a-z][a-z0-9]*[A-Z][A-Za-z0-9]*$/;
const WORD_CHAR_RE = /[A-Za-z0-9_]/;

// Auto-detection only: no {{...}} markup is interpreted. Plain text is safe.
export function autoStyleQuestion(text) {
  const src = String(text ?? "");
  let out = "";
  let i = 0;

  while (i < src.length) {
    const ch = src[i];
    const prev = i > 0 ? src[i - 1] : "";
    const rest = src.slice(i);

    // Quoted strings. Skip apostrophes inside words, like don't.
    if ((ch === '"' || ch === "'") && !WORD_CHAR_RE.test(prev)) {
      const lineEnd = src.indexOf("\n", i + 1);
      const stop = lineEnd === -1 ? src.length : lineEnd;
      const end = src.indexOf(ch, i + 1);
      if (end !== -1 && end < stop) {
        out += span("str", src.slice(i, end + 1));
        i = end + 1;
        continue;
      }
    }

    // Backtick spans are treated as code names.
    if (ch === "`") {
      const end = src.indexOf("`", i + 1);
      if (end > i + 1) {
        const inner = src.slice(i + 1, end);
        out += span(CALL_AFTER_RE.test(src.slice(end + 1)) ? "fn" : "var", inner);
        i = end + 1;
        continue;
      }
    }

    // Identifier: call, assignment target, snake_case or camelCase.
    if (/[A-Za-z_]/.test(ch) && !WORD_CHAR_RE.test(prev)) {
      const dotted = rest.match(DOTTED_CALL_RE);
      if (dotted) {
        const name = dotted[0].slice(0, -1);
        out += span("fn", name);
        i += name.length;
        continue;
      }
      const word = (rest.match(WORD_RE) || [""])[0];
      const after = rest.slice(word.length);
      if (CALL_AFTER_RE.test(after)) {
        out += span("fn", word);
      } else if (ASSIGN_AFTER_RE.test(after) || SNAKE_RE.test(word) || CAMEL_RE.test(word)) {
        out += span("var", word);
      } else {
        out += esc(word);
      }
      i += word.length;
      continue;
    }

    // Numbers, but not the 3 in Python3 or 1.2.3.
    if (/\d/.test(ch) && !WORD_CHAR_RE.test(prev) && prev !== ".") {
      const num = rest.match(NUMBER_RE);
      if (num) {
        out += span("num", num[0]);
        i += num[0].length;
        continue;
      }
    }

    out += esc(ch);
    i += 1;
  }

  return out;
}

// Explicit markup first, then auto-detection on every plain segment.
export function renderQuestion(text) {
  const src = String(text ?? "");
  let out = "";
  let last = 0;
  let match;
  MARKUP_RE.lastIndex = 0;
  while ((match = MARKUP_RE.exec(src))) {
    out += autoStyleQuestion(src.slice(last, match.index));
    out += explicitMarkup(match[1], match[2]);
    last = MARKUP_RE.lastIndex;
  }
  out += autoStyleQuestion(src.slice(last));
  return out;
}

export function hasQuestionMarkup(text) {
  MARKUP_RE.lastIndex = 0;
  return MARKUP_RE.test(String(text ?? ""));
}

// Plain text for attributes or logs: strips our markup markers only.
export function questionPlainText(text) {
  return String(text ?? "")
    .replace(MARKUP_RE, (_, kind, raw) => (kind === "out" ? String(raw).replace(/\\n/g, "\n") : raw))
    .replace(/`([^`]+)`/g, "$1");
}
