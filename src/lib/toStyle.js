// Turns a CSS declaration string ("color: red; padding: 4px") into a React style object.
export function toStyle(value) {
  if (!value || typeof value !== 'string') return value || undefined;
  const out = {};
  for (const decl of value.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const key = decl.slice(0, i).trim();
    if (!key) continue;
    out[key.startsWith('--') ? key : key.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = decl.slice(i + 1).trim();
  }
  return out;
}
