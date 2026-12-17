// Each icon is its own file in ../svgs, inlined at build time so it follows the text color.
const files = import.meta.glob<string>("../svgs/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const artwork = (name: string) =>
  files[`../svgs/${name}.svg`] ?? files["../svgs/article.svg"];

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="lab-icon"
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: artwork(name) }}
    />
  );
}

/** A tab icon in a given color, for the browser tab. */
export const tabIcon = (name: string, color: string) =>
  "data:image/svg+xml," + encodeURIComponent(artwork(name).replaceAll("currentColor", color));
