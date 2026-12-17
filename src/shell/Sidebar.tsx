/**
 * The sidebar, drawn like cf6's: the name with Home and "open or close every folder" at the top,
 * one quiet label, the folders of apps with their counts, and a footer. It is static: the list
 * comes from apps.yaml at build time, and only the open folders change.
 */
import { useState, type MouseEvent } from "react";
import { sections, hrefFor, type AppInfo } from "../lab.ts";
import { Icon } from "../components/Icon.tsx";
import type { ThemeChoice } from "./theme.ts";
import "./sidebar.css";

const THEME_ICON: Record<ThemeChoice, string> = { auto: "monitor", light: "sun", dark: "moon" };
const NEXT: Record<ThemeChoice, ThemeChoice> = { auto: "light", light: "dark", dark: "auto" };

export function Sidebar({
  app,
  go,
  theme,
  setTheme,
  onHide,
}: {
  app?: AppInfo;
  go: (id: string) => void;
  theme: ThemeChoice;
  setTheme: (t: ThemeChoice) => void;
  onHide: () => void;
}) {
  const [open, setOpen] = useState<string[]>(() => sections.map((s) => s.id));
  const allOpen = open.length === sections.length;
  const total = sections.reduce((n, s) => n + s.apps.length, 0);
  const link = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(id);
  };
  const toggle = (id: string) =>
    setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  return (
    <div className="lab-side">
      <div className="lab-side-head">
        <a className="lab-brand" href={hrefFor("home")} onClick={link("home")}>
          <Icon name="logo" size={28} />
          <span>app-lab1</span>
        </a>
        <a
          className="lab-ghost"
          href={hrefFor("home")}
          onClick={link("home")}
          aria-label="Home"
          title="Home"
        >
          <Icon name="home" />
        </a>
        <button
          type="button"
          className="lab-ghost"
          onClick={() => setOpen(allOpen ? [] : sections.map((s) => s.id))}
          aria-label="Open or close every folder"
          title="Open or close every folder"
        >
          <Icon name="chevrons-up-down" />
        </button>
      </div>
      <div className="lab-side-label">
        <Icon name="folder" size={15} /> Apps <span>{total}</span>
      </div>
      <nav className="lab-side-list" aria-label="Apps">
        <ul>
          {sections.map((s) => {
            const isOpen = open.includes(s.id);
            return (
              <li key={s.id} className="lab-folder" data-open={isOpen}>
                <button
                  type="button"
                  className="lab-folder-row"
                  aria-expanded={isOpen}
                  onClick={() => toggle(s.id)}
                >
                  <span className="lab-tile" style={{ color: `var(--tone-${s.id})` }}>
                    <Icon name={s.icon} size={16} />
                  </span>
                  <span className="lab-folder-name">{s.name}</span>
                  <span className="lab-count">{s.apps.length}</span>
                  <span className="lab-chevron">
                    <Icon name="chevron-down" size={16} />
                  </span>
                </button>
                {isOpen && (
                  <ul className="lab-folder-apps">
                    {s.apps.map((a) => (
                      <li key={a.id}>
                        <a
                          className="lab-app-row"
                          href={hrefFor(a.id)}
                          onClick={link(a.id)}
                          aria-current={app?.id === a.id ? "page" : undefined}
                          title={a.description}
                        >
                          <Icon name={a.icon} />
                          <span>{a.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="lab-side-foot">
        <button
          type="button"
          className="lab-ghost"
          onClick={onHide}
          aria-label="Hide the sidebar"
          title="Hide the sidebar (⌘B)"
        >
          <Icon name="sidebar" />
        </button>
        <button
          type="button"
          className="lab-ghost"
          onClick={() => setTheme(NEXT[theme])}
          aria-label={`Theme: ${theme}. Switch to ${NEXT[theme]}`}
          title={`Theme: ${theme}`}
        >
          <Icon name={THEME_ICON[theme]} />
        </button>
        <span className="lab-grow" />
        <span className="lab-version">v{__VERSION__}</span>
      </div>
    </div>
  );
}
