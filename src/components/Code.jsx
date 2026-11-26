// Tiny JS highlighter: comments, strings, keywords, numbers. Enough for short snippets.
const TOKEN =
  /(\/\/.*$)|('(?:[^'\\\n]|\\.)*'|`[\s\S]*?`)|\b(const|let|await|async|function|return|if|throw|new|null)\b|\b(\d+)\b/gm;

function highlight(src) {
  const out = [];
  let last = 0;
  let m;
  let key = 0;
  while ((m = TOKEN.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    const cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-k' : 'tk-n';
    out.push(
      <span className={cls} key={key++}>
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  out.push(src.slice(last));
  return out;
}

export default function Code({ code, label }) {
  return (
    <figure className="code">
      {label && <figcaption className="code__label">{label}</figcaption>}
      <pre>
        <code>{highlight(code)}</code>
      </pre>
    </figure>
  );
}
