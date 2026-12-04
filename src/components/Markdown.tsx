import { Fragment, ReactNode } from 'react';
import { isLiveLink } from '../lib/links';

/** Rendu Markdown minimal et sûr : ## / ### titres, listes "-", paragraphes, **gras**, [lien](url). */
function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*)|(\[([^\]]+)\]\(([^)\s]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[2]) {
      out.push(<strong key={`${keyBase}-b${i++}`} className="font-semibold text-[#1D1D1F]">{m[2]}</strong>);
    } else if (m[4] && m[5]) {
      const href = m[5];
      const external = /^https?:\/\//.test(href);
      if (!external && !isLiveLink(href)) {
        out.push(m[4]);
        last = m.index + m[0].length;
        continue;
      }
      out.push(
        <a
          key={`${keyBase}-a${i++}`}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="text-[#1D1D1F] underline decoration-[#FF5A00] decoration-2 underline-offset-4 hover:text-[#FF5A00]"
        >
          {m[4]}
        </a>
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source, className = '' }: { source: string; className?: string }) {
  const blocks = source.replace(/\r/g, '').split(/\n{2,}/);
  return (
    <div className={`space-y-5 text-base text-[#1D1D1F]/85 leading-[1.7] ${className}`}>
      {blocks.map((raw, idx) => {
        const block = raw.trim();
        if (!block || /^-{3,}$/.test(block)) return null;
        const k = `md${idx}`;
        if (block.startsWith('### ')) {
          return <h3 key={k} className="font-heading font-bold text-lg text-[#1D1D1F] pt-2">{inline(block.slice(4), k)}</h3>;
        }
        if (block.startsWith('## ')) {
          return <h2 key={k} className="font-heading font-bold text-2xl text-[#1D1D1F] pt-6">{inline(block.slice(3), k)}</h2>;
        }
        const lines = block.split('\n');
        if (lines.every((l) => /^\s*([-*]|\d+\.)\s+/.test(l))) {
          const ordered = /^\s*\d+\./.test(lines[0]);
          const items = lines.map((l, j) => (
            <li key={`${k}-${j}`} className="pl-1">{inline(l.replace(/^\s*([-*]|\d+\.)\s+/, ''), `${k}-${j}`)}</li>
          ));
          return ordered ? (
            <ol key={k} className="list-decimal pl-6 space-y-2 marker:text-[#FF5A00]">{items}</ol>
          ) : (
            <ul key={k} className="list-disc pl-6 space-y-2 marker:text-[#FF5A00]">{items}</ul>
          );
        }
        return (
          <p key={k}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {inline(l, `${k}-${j}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
