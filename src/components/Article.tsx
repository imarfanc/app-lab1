import { useEffect, useMemo, useRef, useState } from "react";
import { Tag } from "antd";
import { appById, hrefFor } from "../lab.ts";
import { Icon } from "./Icon.tsx";
import { render, split } from "./markdown.ts";
import "katex/dist/katex.min.css";
import "./article.css";

const files = import.meta.glob<string>("../articles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

// Shiki and Mermaid are big, so each loads only when an article needs it.
let shikiPromise: ReturnType<typeof loadShiki> | undefined;
async function loadShiki() {
  // Only the four languages and two themes the articles use, with Shiki's JavaScript engine.
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
    import("shiki/core"),
    import("shiki/engine/javascript"),
  ]);
  return createHighlighterCore({
    engine: createJavaScriptRegexEngine(),
    themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
    langs: [
      import("shiki/langs/bash.mjs"),
      import("shiki/langs/json.mjs"),
      import("shiki/langs/typescript.mjs"),
      import("shiki/langs/python.mjs"),
    ],
  });
}
let count = 0;

export default function Article({ id, go }: { id: string; go: (id: string) => void }) {
  const text = files[`../articles/${id}.md`];
  const { front, body } = useMemo(() => split(text), [text]);
  const [shiki, setShiki] = useState<Awaited<ReturnType<typeof loadShiki>>>();
  const ref = useRef<HTMLDivElement>(null);
  const needsCode = /```(bash|json|typescript|python)/.test(body);
  const html = useMemo(() => render(body, shiki), [body, shiki]);
  const app = appById(id)!;
  const next = front.next ? appById(front.next) : undefined;

  useEffect(() => {
    if (!needsCode) return;
    shikiPromise ??= loadShiki();
    let live = true;
    shikiPromise.then((h) => live && setShiki(h));
    return () => {
      live = false;
    };
  }, [needsCode]);

  // Draw each Mermaid figure, and again when the theme changes.
  useEffect(() => {
    const root = ref.current;
    const figures = root ? [...root.querySelectorAll<HTMLElement>(".lab-mermaid")] : [];
    if (!figures.length) return;
    let live = true;
    const draw = async () => {
      const mermaid = (await import("mermaid")).default;
      const dark = document.documentElement.dataset.theme === "dark";
      mermaid.initialize({
        startOnLoad: false,
        theme: dark ? "dark" : "neutral",
        fontFamily: "iA Writer Quattro, system-ui, sans-serif",
        securityLevel: "strict",
      });
      for (const f of figures) {
        const { svg } = await mermaid.render(`lab-mermaid-${++count}`, f.dataset.src ?? "");
        if (live) f.innerHTML = svg;
      }
    };
    draw();
    const watch = new MutationObserver(draw);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      live = false;
      watch.disconnect();
    };
  }, [html]);

  // Links inside the lab open in place.
  const onClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href") ?? "";
    const m = /\/app\/([\w-]+)\/?$/.exec(href);
    if (a && m && !a.target && appById(m[1]) && e.button === 0 && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      go(m[1]);
    }
  };

  return (
    <article className="lab-page lab-article">
      <header className="lab-article-head">
        <div className="lab-article-kicker">
          <span className="lab-tile" style={{ color: `var(--tone-${app.section.id})` }}>
            <Icon name={app.icon} size={16} />
          </span>
          {app.section.name}
          <Tag bordered={false}>Updated {front.updated}</Tag>
        </div>
        <h1>{front.title}</h1>
        <p className="lab-article-summary">{front.summary}</p>
      </header>
      <div
        ref={ref}
        className="lab-prose"
        onClick={onClick}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <section className="lab-sources" aria-label="Sources">
        <h2>Sources</h2>
        <ol>
          {front.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.name}
                <Icon name="external" size={13} />
              </a>
              {s.date && <span> · {s.date}</span>}
            </li>
          ))}
        </ol>
      </section>
      {next && (
        <a
          className="lab-next"
          href={hrefFor(next.id)}
          onClick={(e) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            go(next.id);
          }}
        >
          <span>Next</span>
          <strong>
            <Icon name={next.icon} /> {next.name}
          </strong>
        </a>
      )}
    </article>
  );
}
