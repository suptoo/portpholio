/**
 * Hero 3D: a ball of yarn that winds itself up, follows the pointer and takes its colours from the active yarn theme.
 * Bundled with Three.js by esbuild (see `npm run build`) into assets/hero3d.js — no CDN, no runtime dependency.
 */
import {
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  RepeatWrapping,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  CatmullRomCurve3,
  WebGLRenderer,
} from "three";

const R = 1; // ball radius in scene units
const TURNS = 13; // how many times the yarn wraps the ball
const TUBULAR = 3400;
const RADIAL = 6;
const WIND_SECONDS = 3.4;

/** A single strand that wanders over a sphere, then leaves it as a loose tail. */
function yarnCurve() {
  const pts = [];
  const N = 1100;
  const span = Math.PI * 2 * TURNS;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * span;
    const p = new Vector3(
      Math.sin(t) + 0.55 * Math.sin(t * 2.31 + 1.2),
      Math.sin(t * 1.37 + 2.0) + 0.55 * Math.cos(t * 1.83),
      Math.cos(t * 0.91 + 0.5) + 0.55 * Math.sin(t * 2.77 + 3.1),
    );
    p.normalize().multiplyScalar(R * (1 + 0.03 * Math.sin(t * 7.3)));
    pts.push(p);
  }
  const last = pts[pts.length - 1].clone();
  const out = last.clone().normalize();
  const TAIL = 40;
  for (let k = 1; k <= TAIL; k++) {
    const s = k / TAIL;
    const p = last
      .clone()
      .addScaledVector(out, R * 0.55 * s)
      .add(new Vector3(-0.9 * s * s, -1.5 * s * s + 0.12 * Math.sin(s * 9) * s, 0.25 * Math.sin(s * 5)).multiplyScalar(R * 1.25));
    pts.push(p);
  }
  return new CatmullRomCurve3(pts, false, "centripetal");
}

/** Diagonal stripes → the twisted plies of the yarn, used as a bump map. */
function plyTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 64, 64);
  g.lineWidth = 14;
  for (let k = -64; k <= 128; k += 32) {
    g.strokeStyle = "#f2f2f2";
    g.beginPath();
    g.moveTo(k, 64);
    g.lineTo(k + 64, 0);
    g.stroke();
    g.strokeStyle = "#1a1a1a";
    g.beginPath();
    g.moveTo(k + 16, 64);
    g.lineTo(k + 80, 0);
    g.stroke();
  }
  const tex = new CanvasTexture(c);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(560, 1);
  return tex;
}

const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

export function initYarn(canvas, { reducedMotion = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.set(0, 0, 7.4);

  scene.add(new AmbientLight(0xcfd8ff, 1.15));
  const key = new DirectionalLight(0xfff1d6, 2.7);
  key.position.set(-3.2, 4.2, 5.5);
  scene.add(key);
  const rim = new DirectionalLight(0xffffff, 0.6);
  rim.position.set(4, -2, -3);
  scene.add(rim);

  const yarnMat = new MeshStandardMaterial({ color: 0xc63f2c, roughness: 0.96, metalness: 0, bumpMap: plyTexture(), bumpScale: 2.2 });
  const coreMat = new MeshStandardMaterial({ color: 0x4a1710, roughness: 1 });

  const geometry = new TubeGeometry(yarnCurve(), TUBULAR, 0.052 * R, RADIAL, false);
  const total = geometry.index.count;
  const strand = new Mesh(geometry, yarnMat);
  const core = new Mesh(new SphereGeometry(R * 0.93, 40, 28), coreMat);

  const ball = new Group();
  ball.add(core, strand);
  ball.position.set(0.55, 0.45, 0);
  scene.add(ball);

  /* Theme: read the page's yarn colours and ease towards them. */
  const target = { yarn: new Color(), core: new Color() };
  function readTheme() {
    const css = getComputedStyle(document.documentElement);
    target.yarn.set(css.getPropertyValue("--accent").trim() || "#c63f2c");
    target.core.copy(target.yarn).multiplyScalar(0.3);
  }
  readTheme();
  yarnMat.color.copy(target.yarn);
  coreMat.color.copy(target.core);
  const themeObserver = new MutationObserver(() => {
    readTheme();
    dirty = true;
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-yarn"] });

  /* Size */
  function resize() {
    const w = canvas.clientWidth || 300;
    const h = canvas.clientHeight || 300;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dirty = true;
  }

  /* Pointer + scroll */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  function onPointer(e) {
    const r = canvas.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    pointer.tx = Math.max(-1, Math.min(1, (e.clientX - cx) / 600));
    pointer.ty = Math.max(-1, Math.min(1, (e.clientY - cy) / 600));
  }
  window.addEventListener("pointermove", onPointer, { passive: true });

  /* Loop */
  let dirty = true;
  let visible = true;
  let raf = 0;
  let start = performance.now();
  let last = start;
  let t = 0;
  let wound = reducedMotion ? 1 : 0;

  function frame(now) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;

    if (wound < 1) {
      wound = Math.min(1, (now - start) / 1000 / WIND_SECONDS);
      dirty = true;
    }
    const p = easeOutCubic(wound);
    geometry.setDrawRange(0, Math.floor((p * total) / 6) * 6);
    const pop = 0.92 + 0.08 * p;
    ball.scale.setScalar(pop);

    if (!reducedMotion) {
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      const scroll = Math.min(window.scrollY, 1400);
      ball.rotation.y = Math.sin(t * 0.5) * 0.5 + pointer.x * 0.9 + wound * 0 + (1 - p) * 5.2;
      ball.rotation.x = Math.sin(t * 0.37) * 0.16 + pointer.y * 0.6;
      ball.rotation.z = scroll * 0.0016;
      ball.position.y = 0.45 + Math.sin(t * 0.9) * 0.05;
      dirty = true;
    }

    yarnMat.color.lerp(target.yarn, 0.12);
    coreMat.color.lerp(target.core, 0.12);

    if (dirty) {
      renderer.render(scene, camera);
      dirty = false;
    }
    schedule();
  }

  function schedule() {
    if (raf || !visible || document.hidden) return;
    if (!reducedMotion || dirty || wound < 1 || yarnMat.color.distanceTo === undefined) raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) {
        last = performance.now();
        schedule();
      }
    },
    { threshold: 0 },
  );
  io.observe(canvas);
  document.addEventListener("visibilitychange", () => {
    last = performance.now();
    schedule();
  });

  new ResizeObserver(resize).observe(canvas);
  resize();
  schedule();

  return {
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      renderer.dispose();
    },
  };
}
