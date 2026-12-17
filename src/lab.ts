import { parse } from "yaml";
import raw from "./apps.yaml?raw";

export type App = { id: string; name: string; icon: string; description: string };
export type Section = { id: string; name: string; icon: string; apps: App[] };
export type AppInfo = App & { section: Section };

const data = parse(raw) as { name: string; sections: Section[] };

export const sections = data.sections;
export const apps: AppInfo[] = sections.flatMap((section) =>
  section.apps.map((app) => ({ ...app, section })),
);
export const appById = (id: string) => apps.find((a) => a.id === id);

const BASE = import.meta.env.BASE_URL; // "/app-lab1/"

/** The app an address shows: the base is Home, /app/<id> is that app. */
export function routeFor(pathname: string) {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, "");
  const match = /^app\/([\w-]+)\/?$/.exec(rest);
  return match ? match[1] : rest === "" || rest === "index.html" ? "home" : "";
}
export const hrefFor = (id: string) => (id === "home" ? BASE : `${BASE}app/${id}/`);
