import { useEffect, useRef, useState } from "react";
import { Input } from "antd";
import { apps, hrefFor, sections } from "../lab.ts";
import { Icon } from "../components/Icon.tsx";
import "./home.css";

export default function Home({ go }: { go: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = (text: string) => words.every((w) => text.toLowerCase().includes(w));
  return (
    <div className="lab-page">
      <Sky />
      <div className="lab-home-bar">
        <h1 className="lab-page-title">
          app-lab1 <small>{apps.length} apps</small>
        </h1>
        <Input
          allowClear
          className="lab-home-filter"
          placeholder="Filter the cards"
          aria-label="Filter the cards"
          prefix={<Icon name="filter" size={14} />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {sections.map((s) => {
        const list = s.apps.filter((a) => shown(`${a.name} ${a.description} ${s.name}`));
        if (!list.length) return null;
        return (
          <section key={s.id} className="lab-home-section">
            <h2 style={{ ["--tone" as string]: `var(--tone-${s.id})` }}>
              <Icon name={s.icon} /> {s.name}
            </h2>
            <div className="lab-cards">
              {list.map((a) => (
                <a
                  key={a.id}
                  className="lab-card"
                  href={hrefFor(a.id)}
                  onClick={(e) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
                    e.preventDefault();
                    go(a.id);
                  }}
                >
                  <span className="lab-card-tile" style={{ color: `var(--tone-${s.id})` }}>
                    <Icon name={a.icon} size={20} />
                  </span>
                  <span>
                    <strong>{a.name}</strong>
                    <span>{a.description}</span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        );
      })}
      {words.length > 0 && !apps.some((a) => shown(`${a.name} ${a.description} ${a.section.name}`)) && (
        <p className="lab-empty">No app matches “{query}”.</p>
      )}
    </div>
  );
}

/** A small Three.js sky: points falling past a slowly turning ring, for the Skydive theme. */
function Sky() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;
    import("three").then((THREE) => {
      if (cancelled) return;
      // Three.js can't read oklch(), so let a 1-pixel canvas turn the theme color into RGB.
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
      const rgb = (name: string) => {
        const css = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = "#888";
        probe.fillStyle = css || "#888";
        probe.fillRect(0, 0, 1, 1);
        const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
        return `rgb(${r}, ${g}, ${b})`;
      };
      const color = (name: string) => new THREE.Color(rgb(name));
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        // No WebGL here: leave the sky out rather than show an empty box.
        el.hidden = true;
        return;
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      const ring = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.6, 0.04, 220, 12, 2, 5),
        new THREE.MeshBasicMaterial({ color: color("--primary"), transparent: true, opacity: 0.7 }),
      );
      scene.add(ring);

      const N = 260;
      const pos = new Float32Array(N * 3);
      const speed = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 18;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
        speed[i] = 0.01 + Math.random() * 0.03;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const dots = new THREE.Points(
        geo,
        new THREE.PointsMaterial({ color: color("--muted-foreground"), size: 0.06 }),
      );
      scene.add(dots);

      const resize = () => {
        const { width, height } = el.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      };
      resize();
      const watch = new ResizeObserver(resize);
      watch.observe(el);
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let frame = 0;
      const tick = () => {
        ring.rotation.x += 0.003;
        ring.rotation.y += 0.005;
        for (let i = 0; i < N; i++) {
          pos[i * 3 + 1] -= speed[i];
          if (pos[i * 3 + 1] < -4) pos[i * 3 + 1] = 4;
        }
        geo.attributes.position.needsUpdate = true;
        renderer.render(scene, camera);
        if (!still) frame = requestAnimationFrame(tick);
      };
      tick();
      // Follow the theme's colors when it changes.
      const recolor = new MutationObserver(() => {
        ring.material.color.set(rgb("--primary"));
        dots.material.color.set(rgb("--muted-foreground"));
        if (still) renderer.render(scene, camera);
      });
      recolor.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      stop = () => {
        cancelAnimationFrame(frame);
        watch.disconnect();
        recolor.disconnect();
        renderer.dispose();
        geo.dispose();
        el.replaceChildren();
      };
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);
  return <div ref={host} className="lab-sky" aria-hidden="true" />;
}
