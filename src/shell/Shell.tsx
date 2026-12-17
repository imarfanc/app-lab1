import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ConfigProvider, Drawer, theme as antTheme } from "antd";
import { appById, hrefFor, routeFor } from "../lab.ts";
import { Icon, tabIcon } from "../components/Icon.tsx";
import { Sidebar } from "./Sidebar.tsx";
import { useMedia, useTheme } from "./theme.ts";

const Home = lazy(() => import("../apps/Home.tsx"));
const About = lazy(() => import("../apps/About.tsx"));
const Article = lazy(() => import("../components/Article.tsx"));
const NotFound = () => (
  <div className="lab-page">
    <h1 className="lab-page-title">Not found</h1>
    <p>That address isn't one of the apps in the lab.</p>
  </div>
);

export function Shell() {
  const [route, setRoute] = useState(() => routeFor(location.pathname));
  const [hidden, setHidden] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const { choice, setChoice, dark } = useTheme();
  const mobile = useMedia("(max-width: 780px)");
  const work = useRef<HTMLElement>(null);
  const app = appById(route);

  const go = useCallback((id: string) => {
    const href = hrefFor(id);
    if (href !== location.pathname) history.pushState(null, "", href);
    setRoute(id);
    setDrawer(false);
  }, []);
  const toggle = useCallback(() => {
    if (mobile) setDrawer((v) => !v);
    else setHidden((v) => !v);
  }, [mobile]);

  useEffect(() => {
    const pop = () => setRoute(routeFor(location.pathname));
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggle();
      }
    };
    addEventListener("popstate", pop);
    addEventListener("keydown", key);
    return () => {
      removeEventListener("popstate", pop);
      removeEventListener("keydown", key);
    };
  }, [toggle]);
  useLayoutEffect(() => {
    document.title = (app?.name ?? "Not found") + " · app-lab1";
    const color = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
    const link = document.querySelector<HTMLLinkElement>("link[rel=icon]");
    if (link) link.href = tabIcon(app?.icon ?? "logo", color || "#4c6a92");
    work.current?.scrollTo(0, 0);
  }, [app, dark]);

  const sidebar = (
    <Sidebar app={app} go={go} theme={choice} setTheme={setChoice} onHide={toggle} />
  );
  const page = !app ? (
    <NotFound />
  ) : app.id === "home" ? (
    <Home go={go} />
  ) : app.id === "about" ? (
    <About />
  ) : (
    <Article id={app.id} go={go} />
  );
  return (
    <ConfigProvider
      theme={{
        algorithm: dark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        token: { fontFamily: "var(--quattro)", colorPrimary: dark ? "#8fb3e0" : "#4c6a92" },
      }}
    >
      <div className="lab-shell">
        <a href="#content" className="lab-skip">
          Skip to content
        </a>
        {mobile ? (
          <Drawer
            open={drawer}
            onClose={() => setDrawer(false)}
            placement="left"
            size="min(85vw, 300px)"
            closable={false}
            styles={{ body: { padding: 0 }, header: { display: "none" } }}
            title="Apps"
          >
            {sidebar}
          </Drawer>
        ) : (
          <aside className="lab-rail" hidden={hidden} aria-label="Apps">
            {sidebar}
          </aside>
        )}
        <main id="content" tabIndex={-1} ref={work} className="lab-work">
          <Suspense fallback={<div className="lab-page" aria-busy="true" />}>{page}</Suspense>
        </main>
        {(mobile ? !drawer : hidden) && (
          <button
            type="button"
            className="lab-round"
            onClick={toggle}
            aria-label="Show the sidebar"
            title="Sidebar (⌘B)"
          >
            <Icon name={mobile ? "menu" : "sidebar"} size={20} />
          </button>
        )}
      </div>
    </ConfigProvider>
  );
}
