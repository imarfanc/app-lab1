/** Turns an article's Markdown into HTML: KaTeX for $math$, Shiki for code, Mermaid left as a placeholder. */
import { Marked, type Tokens } from "marked";
import katex from "katex";
import { parse } from "yaml";
import type { HighlighterGeneric } from "shiki";

export type Source = { name: string; url: string; date?: string };
export type Front = {
  title: string;
  summary: string;
  updated: string;
  sources: Source[];
  next?: string;
};

export function split(text: string): { front: Front; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) throw new Error("An article needs front matter");
  return { front: parse(m[1]) as Front, body: text.slice(m[0].length) };
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const math = (tex: string, displayMode: boolean) =>
  katex.renderToString(tex, { displayMode, throwOnError: false, output: "htmlAndMathml" });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Highlighter = HighlighterGeneric<any, any>;

export function render(body: string, shiki?: Highlighter) {
  const md = new Marked({ gfm: true });
  md.use({
    extensions: [
      {
        name: "mathBlock",
        level: "block",
        start: (src) => src.indexOf("$$"),
        tokenizer(src) {
          const m = /^\$\$\n?([\s\S]+?)\n?\$\$(?:\n|$)/.exec(src);
          if (m) return { type: "mathBlock", raw: m[0], text: m[1].trim() };
        },
        renderer: (t) => `<div class="lab-math">${math((t as Tokens.Generic).text, true)}</div>`,
      },
      {
        name: "mathInline",
        level: "inline",
        start: (src) => src.indexOf("$"),
        tokenizer(src) {
          // Not "$5" or "$ ": a dollar amount isn't math.
          const m = /^\$(?![\d\s])([^$\n]+?)\$/.exec(src);
          if (m) return { type: "mathInline", raw: m[0], text: m[1] };
        },
        renderer: (t) => math((t as Tokens.Generic).text, false),
      },
    ],
    renderer: {
      code({ text, lang }: Tokens.Code) {
        if (lang === "mermaid")
          return `<figure class="lab-mermaid" data-src="${escape(text)}" role="img" aria-label="Diagram"><span class="lab-mermaid-wait">Drawing the diagram…</span></figure>`;
        if (shiki && lang && shiki.getLoadedLanguages().includes(lang))
          return shiki.codeToHtml(text, {
            lang,
            themes: { light: "github-light", dark: "github-dark" },
          });
        return `<pre class="lab-code"><code>${escape(text)}</code></pre>`;
      },
      link({ href, text }: Tokens.Link) {
        const outside = /^https?:/.test(href);
        return `<a href="${escape(href)}"${outside ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
      },
      table(token: Tokens.Table) {
        // Wrap tables so they scroll on a phone instead of widening the page.
        const head = token.header.map((c) => `<th${c.align ? ` style="text-align:${c.align}"` : ""}>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows
          .map((r) => "<tr>" + r.map((c) => `<td${c.align ? ` style="text-align:${c.align}"` : ""}>${this.parser.parseInline(c.tokens)}</td>`).join("") + "</tr>")
          .join("");
        return `<div class="lab-table"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });
  return md.parse(body) as string;
}
