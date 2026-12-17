import { Table } from "antd";
import pkg from "../../package.json";

const USE: Record<string, string> = {
  react: "The app and its sidebar",
  "react-dom": "Draws React into the page",
  antd: "Theme provider, the phone drawer, the card filter, tags and this table",
  marked: "Turns each article's Markdown into HTML",
  katex: "Math in the articles",
  mermaid: "Diagrams in the articles, loaded only where one appears",
  shiki: "Colors code blocks, loaded only where one appears",
  three: "The moving sky on Home",
  yaml: "Reads apps.yaml and each article's front matter",
  "@fontsource/ia-writer-quattro": "The text font",
  "@fontsource/ia-writer-mono": "The code font",
};

export default function About() {
  const rows = Object.entries(pkg.dependencies).map(([name, version]) => ({
    key: name,
    name,
    version,
    use: USE[name] ?? "",
  }));
  return (
    <div className="lab-page lab-article">
      <h1 className="lab-page-title">About</h1>
      <div className="lab-prose">
        <p>
          app-lab1 is a small static site in the style of cf6. Every page is built ahead of time
          and served from GitHub Pages, so there's no server and no sign-in. The sidebar lists
          only apps, from one file, <code>src/apps.yaml</code>. Articles are Markdown files in{" "}
          <code>src/articles/</code>, each with its sources in its front matter.
        </p>
        <p>
          Icons are plain SVG files in <code>src/svgs/</code>, one per icon, drawn for this site and
          inlined at build time so they follow the text color. There's no icon package.
        </p>
        <h2>Packages</h2>
      </div>
      <Table
        size="small"
        pagination={false}
        dataSource={rows}
        style={{ marginTop: 12 }}
        columns={[
          { title: "Package", dataIndex: "name", render: (v: string) => <code>{v}</code> },
          { title: "Version", dataIndex: "version" },
          { title: "Used for", dataIndex: "use" },
        ]}
      />
      <div className="lab-prose" style={{ marginTop: 24 }}>
        <p>
          Source: <a href="https://github.com/imarfanc/app-lab1">github.com/imarfanc/app-lab1</a>
        </p>
      </div>
    </div>
  );
}
