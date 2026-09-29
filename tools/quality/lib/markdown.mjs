/**
 * Minimal Markdown helpers, without dependencies: front matter and prose
 * (text outside code blocks and inline code).
 */

// Front matter as a flat object. Handles `key: value`, quoted values and
// folded (`>`) or literal (`|`) blocks; nested keys are ignored.
export function parseFrontMatter(source) {
  const match = source.replace(/^﻿/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) {
    return { data: {}, body: source, bodyLine: 1 };
  }
  const data = {};
  const lines = match[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (!line) continue;
    let [, key, value] = line;
    if (/^[>|][-+]?$/.test(value)) {
      const block = [];
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) {
        block.push(lines[++i].trim());
      }
      value = block.join(value.startsWith('>') ? ' ' : '\n');
    } else {
      value = value.trim().replace(/^(['"])([\s\S]*)\1$/, '$2');
    }
    data[key] = value;
  }
  const bodyLine = match[0].split('\n').length;
  return { data, body: source.slice(match[0].length), bodyLine };
}

// Body lines with code blocks blanked out (line numbers are preserved) and
// inline code removed, so that prose checks ignore code.
export function proseLines(body) {
  const lines = body.split('\n');
  let fence = null;
  return lines.map((line) => {
    const opening = line.match(/^\s*(```+|~~~+)/);
    if (fence) {
      if (opening && opening[1][0] === fence[0] && opening[1].length >= fence.length) {
        fence = null;
      }
      return '';
    }
    if (opening) {
      fence = opening[1];
      return '';
    }
    return line.replace(/`[^`]*`/g, '');
  });
}
