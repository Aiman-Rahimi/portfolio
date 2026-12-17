import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clamp, mix, smooth } from "./scroll";

/** One silver medal. Every award is struck on one of its faces. */

export type Face = { big: string; under?: string; rim: string };

const S = 1024;

function strike(f: Face, font: string) {
  const draw = (ground: string, metal: string, blur: number) => {
    const c = document.createElement("canvas");
    c.width = c.height = S;
    const x = c.getContext("2d")!;
    x.fillStyle = ground;
    x.fillRect(0, 0, S, S);
    if (blur) x.filter = `blur(${blur}px)`;
    x.fillStyle = x.strokeStyle = metal;
    x.translate(S / 2, S / 2);
    x.lineWidth = 5;
    [486, 352].forEach((r) => {
      x.beginPath();
      x.arc(0, 0, r, 0, 7);
      x.stroke();
    });
    x.textAlign = "center";
    x.textBaseline = "middle";
    // The inscription runs all the way round, evenly spaced
    const text = f.rim.toUpperCase() + "   ";
    x.font = `500 ${Math.min(68, 3300 / text.length)}px ${font}`;
    const widths = [...text].map((ch) => x.measureText(ch).width + 7);
    const all = widths.reduce((a, b) => a + b, 0);
    let a = -Math.PI * 0.5 - ((widths.slice(0, f.rim.length).reduce((p, q) => p + q, 0) / all) * Math.PI * 2) / 2;
    [...text].forEach((ch, i) => {
      const step = (widths[i] / all) * Math.PI * 2;
      a += step / 2;
      x.save();
      x.rotate(a + Math.PI / 2);
      x.fillText(ch, 0, -418);
      x.restore();
      a += step / 2;
    });
    let size = 330;
    x.font = `500 ${size}px ${font}`;
    size = Math.min(size, (size * 560) / x.measureText(f.big).width);
    x.font = `500 ${size}px ${font}`;
    x.fillText(f.big, 0, f.under ? -34 : 8);
    if (f.under) {
      x.font = `500 66px ${font}`;
      x.fillText(f.under, 0, 168);
    }
    return c;
  };
  const colour = new THREE.CanvasTexture(draw("#a5a3a6", "#ffffff", 0));
  colour.colorSpace = THREE.SRGBColorSpace;
  const height = new THREE.CanvasTexture(draw("#000000", "#ffffff", 2));
  colour.anisotropy = height.anisotropy = 8;
  return { colour, height };
}

export function createCoin(canvas: HTMLCanvasElement, faces: Face[], font: string, calm: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.02).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.z = 9;
  const key = new THREE.DirectionalLight(0xfff1ec, 3);
  key.position.set(-3, 4, 5);
  const red = new THREE.DirectionalLight(0xb3263f, 5);
  red.position.set(5, -2, 2);
  scene.add(key, red);

  const struck = faces.map((f) => strike(f, font));
  const silver = new THREE.MeshStandardMaterial({ color: 0xd9d7d8, metalness: 1, roughness: 0.2 });
  const sideOf = () => new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.27, bumpScale: 5 });
  const front = sideOf();
  const back = sideOf();
  const coin = new THREE.Group();
  scene.add(coin);

  const R = 1.4;
  const ring = new THREE.LatheGeometry(
    (
      [
        [1.27, 0.06],
        [1.285, 0.085],
        [1.3, 0.095],
        [1.36, 0.095],
        [1.385, 0.085],
        [R, 0.062],
        [R, -0.062],
        [1.385, -0.085],
        [1.36, -0.095],
        [1.3, -0.095],
        [1.285, -0.085],
        [1.27, -0.06],
      ] as const
    ).map(([x, y]) => new THREE.Vector2(x, y)),
    160,
  );
  ring.rotateX(Math.PI / 2);
  coin.add(new THREE.Mesh(ring, silver));
  const disc = new THREE.CircleGeometry(1.285, 120);
  const a = new THREE.Mesh(disc, front);
  a.position.z = 0.062;
  const b = new THREE.Mesh(disc, back);
  b.position.z = -0.062;
  b.rotation.y = Math.PI;
  coin.add(a, b);
  // Milled edge
  const teeth = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.034, 0.118), silver, 150);
  const o = new THREE.Object3D();
  for (let i = 0; i < 150; i++) {
    const t = (i / 150) * Math.PI * 2;
    o.position.set(Math.cos(t) * (R + 0.004), Math.sin(t) * (R + 0.004), 0);
    o.rotation.z = t;
    o.updateMatrix();
    teeth.setMatrixAt(i, o.matrix);
  }
  coin.add(teeth);

  const wear = (m: THREE.MeshStandardMaterial, i: number) => {
    const s = struck[clamp(i, 0, faces.length - 1)];
    if (m.map === s.colour) return;
    m.map = s.colour;
    m.bumpMap = s.height;
    m.needsUpdate = true;
  };
  wear(front, 0);
  wear(back, 1);

  let half = 2;
  let tall = false;
  const size = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    tall = window.innerWidth < 1024;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    half = Math.tan((14 * Math.PI) / 180) * 9 * camera.aspect;
  };
  size();
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };

  return {
    size,
    point: (x: number, y: number) => Object.assign(ptr, { tx: x, ty: y }),
    /** s counts awards, come is 0 while the stage is below the screen and 1 once it is pinned. */
    frame: (s: number, come: number, ms: number) => {
      const t = calm ? 0 : ms / 1000;
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;
      const i = Math.min(Math.floor(s), faces.length - 1);
      const f = i >= faces.length - 1 ? 0 : s - i;
      const turn = smooth(0.18, 0.82, f);
      const toss = Math.sin(turn * Math.PI);
      const next = Math.min(i + 1, faces.length - 1);
      wear(i % 2 ? back : front, i);
      if (f > 0.02) wear(i % 2 ? front : back, next);
      const inn = smooth(0.25, 1, come);
      const k = tall ? Math.min(1, (half * 2) / 3.5) : Math.min(1.16, half / 2.5);
      coin.scale.setScalar(k);
      coin.position.set(
        tall ? 0 : half * 0.42,
        mix(-4.4, tall ? -0.18 : 0, inn) + toss * 0.42 + Math.sin(t * 0.8) * 0.03,
        toss * 0.5,
      );
      coin.rotation.set(
        (1 - inn) * -1.6 + toss * 0.45 + ptr.y * 0.22 + Math.sin(t * 0.6) * 0.04,
        (i + turn) * Math.PI + (1 - inn) * -4.5 - 0.3 + ptr.x * 0.34 + Math.sin(t * 0.5) * 0.13,
        (1 - inn) * 0.5,
      );
      renderer.render(scene, camera);
    },
    dispose: () => {
      struck.forEach((x) => {
        x.colour.dispose();
        x.height.dispose();
      });
      pm.dispose();
      renderer.dispose();
    },
  };
}
