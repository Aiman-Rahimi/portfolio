import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clamp, mix, smooth } from "./scroll";

/** Real phones and a real laptop, showing the project screenshots. */

export type StageItem = { screens: string[] };

const small = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=80`;

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const [x, y] = [-w / 2, -h / 2];
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}
/** Flat rounded plate whose texture runs edge to edge. */
function plate(w: number, h: number, r: number) {
  const g = new THREE.ShapeGeometry(roundedRect(w, h, r), 16);
  const p = g.attributes.position;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = p.getX(i) / w + 0.5;
    uv[i * 2 + 1] = p.getY(i) / h + 0.5;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}
function slab(w: number, h: number, d: number, r: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: d - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 18,
  });
  g.center();
  return g;
}

/** Display that wipes from one picture to the next. Colours go straight to the screen, so text stays crisp. */
function display(blank: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: { a: { value: blank }, b: { value: blank }, k: { value: 0 }, on: { value: 1 } },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `
      varying vec2 v; uniform sampler2D a,b; uniform float k,on;
      void main(){
        float edge = k*1.16-.08;
        float m = 1.-smoothstep(edge-.08,edge+.08,v.x);
        vec3 c = mix(texture2D(a,v).rgb, texture2D(b,.5+(v-.5)*(.9+.1*k)).rgb, m);
        gl_FragColor = vec4(c*on,1.);
      }`,
  });
}

export function createStage(canvas: HTMLCanvasElement, phones: string[], laptops: StageItem[], calm: boolean) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.z = 10;
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-4, 6, 6);
  scene.add(key);

  const aniso = renderer.capabilities.getMaxAnisotropy();
  const blank = new THREE.DataTexture(new Uint8Array([24, 24, 26, 255]), 1, 1);
  blank.needsUpdate = true;
  let dead = false;

  const prep = (t: THREE.Texture) => {
    t.colorSpace = THREE.NoColorSpace;
    t.anisotropy = aniso;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    renderer.initTexture(t);
    return t;
  };
  const load = (src: string) =>
    new Promise<HTMLImageElement>((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = no;
      i.src = src;
    });

  /* ---------- phones ---------- */
  const PW = 1.06;
  const PH = 2.26;
  const steel = new THREE.MeshStandardMaterial({ color: 0x55565a, metalness: 1, roughness: 0.28 });
  const black = new THREE.MeshStandardMaterial({ color: 0x050506, metalness: 0.2, roughness: 0.25 });
  const body = slab(PW, PH, 0.12, 0.17, 0.028);
  const glass = plate(PW - 0.035, PH - 0.035, 0.155);
  const screen = plate(PW - 0.085, PH - 0.085, 0.13);
  const side = new RoundedBoxGeometry(0.02, 0.26, 0.04, 2, 0.008);
  const phoneSet = new THREE.Group();
  scene.add(phoneSet);
  const phoneList = phones.map((src) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(body, steel));
    const gl = new THREE.Mesh(glass, black);
    gl.position.z = 0.0605;
    const m = display(blank);
    const sc = new THREE.Mesh(screen, m);
    sc.position.z = 0.062;
    const btn = new THREE.Mesh(side, steel);
    btn.position.set(PW / 2 + 0.004, 0.36, 0);
    g.add(gl, sc, btn);
    phoneSet.add(g);
    load(small(src, 750)).then((img) => {
      if (dead) return;
      const t = prep(new THREE.Texture(img));
      m.uniforms.a.value = m.uniforms.b.value = t;
    });
    return g;
  });

  /* ---------- laptop ---------- */
  const LW = 3.5;
  const LD = 2.36;
  const LH = 2.2;
  const alu = new THREE.MeshStandardMaterial({ color: 0x8d8e92, metalness: 1, roughness: 0.36 });
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, metalness: 0.1, roughness: 0.6 });
  const laptop = new THREE.Group();
  scene.add(laptop);
  const base = new THREE.Mesh(slab(LW, LD, 0.1, 0.13, 0.03), alu);
  base.rotation.x = -Math.PI / 2;
  const well = new THREE.Mesh(
    plate(LW - 0.42, 1.12, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x3a3b3e, metalness: 0.9, roughness: 0.5 }),
  );
  well.rotation.x = -Math.PI / 2;
  well.position.set(0, 0.0505, -0.36);
  const pad = new THREE.Mesh(
    plate(1.24, 0.76, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x7d7e82, metalness: 0.9, roughness: 0.3 }),
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(0, 0.0508, 0.68);
  laptop.add(base, well, pad);
  const rows = [14, 14, 13, 12, 9];
  const keys = new THREE.InstancedMesh(
    new RoundedBoxGeometry(1, 1, 1, 2, 0.14),
    keyMat,
    rows.reduce((a, b) => a + b, 0),
  );
  const m4 = new THREE.Matrix4();
  let n = 0;
  rows.forEach((count, r) => {
    const span = LW - 0.5;
    const wide = r === 4 ? 4.2 : 1; // the space bar
    const unit = span / (count - 1 + wide);
    let x = -span / 2;
    for (let i = 0; i < count; i++) {
      const w = r === 4 && i === 4 ? unit * wide : unit;
      m4.makeScale(w - 0.035, 0.03, 0.178);
      m4.setPosition(x + w / 2, 0.06, -0.79 + r * 0.215);
      keys.setMatrixAt(n++, m4);
      x += w;
    }
  });
  laptop.add(keys);
  const lid = new THREE.Group();
  lid.position.set(0, 0.045, -LD / 2 + 0.03);
  const shell = new THREE.Mesh(slab(LW, LH, 0.06, 0.13, 0.022), alu);
  shell.position.set(0, LH / 2, -0.005);
  const bezel = new THREE.Mesh(plate(LW - 0.03, LH - 0.03, 0.115), black);
  bezel.position.set(0, LH / 2, 0.026);
  const face = display(blank);
  const SW = LW - 0.15;
  const SH = (SW * 10) / 16;
  const panel = new THREE.Mesh(plate(SW, SH, 0.04), face);
  panel.position.set(0, LH / 2 + 0.012, 0.0275);
  lid.add(shell, bezel, panel);
  laptop.add(lid);

  /** Screenshot under a plain browser bar, all at one size. */
  const page = (img: HTMLImageElement) => {
    const c = document.createElement("canvas");
    c.width = 1920;
    c.height = 1200;
    const x = c.getContext("2d")!;
    const bar = 74;
    const k = Math.max(c.width / img.width, (c.height - bar) / img.height);
    x.drawImage(img, (c.width - img.width * k) / 2, bar, img.width * k, img.height * k);
    x.fillStyle = "#ecebe8";
    x.fillRect(0, 0, c.width, bar);
    x.fillStyle = "#c9c7c2";
    [40, 72, 104].forEach((cx) => {
      x.beginPath();
      x.arc(cx, bar / 2, 9, 0, 7);
      x.fill();
    });
    x.fillStyle = "#ffffff";
    x.beginPath();
    x.roundRect(560, 16, 800, bar - 32, 21);
    x.fill();
    return prep(new THREE.CanvasTexture(c));
  };
  const pages: THREE.Texture[][] = laptops.map(() => []);
  // First screen of every project first, then the rest
  (async () => {
    const jobs = [0, 1, 2, 3].flatMap((i) => laptops.map((l, p) => ({ p, i, src: l.screens[i] }))).filter((j) => j.src);
    for (const j of jobs) {
      try {
        const img = await load(small(j.src, 1920));
        if (dead) return;
        pages[j.p][j.i] = page(img);
      } catch {
        /* that screen is skipped */
      }
    }
  })();

  /* ---------- soft shadow under each device ---------- */
  const sh = document.createElement("canvas");
  sh.width = sh.height = 256;
  const sx = sh.getContext("2d")!;
  const gr = sx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(0,0,0,.62)");
  gr.addColorStop(0.45, "rgba(0,0,0,.26)");
  gr.addColorStop(1, "rgba(0,0,0,0)");
  sx.fillStyle = gr;
  sx.fillRect(0, 0, 256, 256);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(sh),
    transparent: true,
    depthWrite: false,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(LW * 1.45, LD * 1.7), shadowMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.16;
  ground.renderOrder = -1;
  laptop.add(ground);

  /* ---------- running it ---------- */
  let w = 1;
  let h = 1;
  let tall = false;
  let half = 2.5; // half the visible width at the devices
  const size = () => {
    w = canvas.clientWidth || 1;
    h = canvas.clientHeight || 1;
    tall = window.innerWidth < 1024; // the layout stacks below this width
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    half = Math.tan((14 * Math.PI) / 180) * 10 * camera.aspect;
  };
  size();

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const state = { s: -1, shown: -1, from: 0, to: 0, t0: 0 };

  /** s: -1 is the bare title, 0 the phones, 1 and up the laptop projects. */
  const frame = (s: number, ms: number) => {
    const time = calm ? 0 : ms / 1000;
    ptr.x += (ptr.tx - ptr.x) * 0.06;
    ptr.y += (ptr.ty - ptr.y) * 0.06;
    const tilt = calm ? 0 : 1;

    /* phones */
    const rise = smooth(-1, -0.45, s); // up from below, stacked
    const open = smooth(-0.62, -0.05, s); // and fanned out to their side
    const leave = smooth(0.3, 0.68, s);
    phoneSet.visible = rise > 0.001 && leave < 0.999;
    const size1 = tall ? Math.min(1.45, (half * 2) / 2.95) : Math.min(1.5, half / 2.75);
    phoneSet.scale.setScalar(size1);
    phoneSet.position.set(mix(0, tall ? 0 : half * 0.44, open), mix(-6, tall ? -0.3 : 0.02, rise) + leave * 6.2, 0);
    phoneSet.rotation.set(ptr.y * 0.1 * tilt, ptr.x * 0.16 * tilt - leave * 0.9, leave * -0.16);
    phoneList.forEach((g, i) => {
      const side = i - 1; // left, middle, right
      const bob = Math.sin(time * 0.7 + i * 1.9) * 0.035 * tilt;
      g.position.set(
        side * mix(0.05, tall ? 0.86 : 1.02, open),
        bob - Math.abs(side) * 0.1 * open + side * leave * 0.7,
        side === 0 ? 0.42 * open + 0.2 : -0.1 - Math.abs(side) * 0.1,
      );
      g.rotation.set(
        mix(-0.5, -0.02, rise),
        mix((1 - rise) * 3.4 + side * 0.04, -side * 0.42 + (side === 0 ? -0.1 : 0), open),
        -side * 0.05 * open,
      );
    });

    /* laptop: closes and opens again between projects, swapping sides as it goes */
    const come = smooth(0.42, 0.95, s);
    laptop.visible = come > 0.001;
    if (laptop.visible) {
      const last = laptops.length;
      const q = clamp(s, 1, last);
      const i = Math.floor(q);
      const turn = smooth(0.2, 0.8, q - i);
      const sideOf = (k: number) => (k % 2 ? 1 : -1);
      const sidePos = mix(sideOf(i), sideOf(Math.min(last, i + 1)), turn);
      const mid = Math.sin(turn * Math.PI);
      const openLid = smooth(0.55, 1, s) * (1 - 0.86 * mid);
      const size2 = tall ? Math.min(1.25, (half * 2) / 3.8) : Math.min(1.24, half / 3.1);
      laptop.scale.setScalar(size2 * (1 - 0.08 * mid));
      laptop.position.set(
        tall ? 0 : sidePos * half * 0.36,
        mix(-5.5, tall ? -1.15 : -0.96, come) - mid * 0.12 + Math.sin(time * 0.6) * 0.018 * tilt,
        -mid * 1.1,
      );
      laptop.rotation.set(
        mix(0.95, 0.2, come) + mid * 0.28 + ptr.y * 0.07 * tilt,
        -sidePos * (tall ? 0.16 : 0.3) + ptr.x * 0.16 * tilt + (1 - come) * 1.5,
        0,
      );
      lid.rotation.x = mix(Math.PI / 2, -0.2, openLid);

      const proj = clamp(Math.round(q), 1, last) - 1;
      const set = pages[proj].filter(Boolean);
      if (proj !== state.shown) {
        Object.assign(state, { shown: proj, from: 0, to: 0, t0: ms });
      }
      // Each project plays through its own screens
      const since = ms - state.t0;
      if (set.length > 1 && !calm && mid < 0.02 && since > 3400) {
        state.from = state.to;
        state.to = (state.to + 1) % set.length;
        state.t0 = ms;
      }
      face.uniforms.a.value = set[state.from] ?? blank;
      face.uniforms.b.value = set[state.to] ?? blank;
      const k = state.from === state.to ? 1 : smooth(0, 1100, ms - state.t0);
      face.uniforms.k.value = k;
      face.uniforms.on.value = smooth(0.12, 0.45, openLid);
    }

    renderer.render(scene, camera);
  };

  return {
    frame,
    size,
    point: (x: number, y: number) => Object.assign(ptr, { tx: x, ty: y }),
    dispose: () => {
      dead = true;
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
      });
      pages.flat().forEach((t) => t?.dispose());
      pm.dispose();
      renderer.dispose();
    },
  };
}
