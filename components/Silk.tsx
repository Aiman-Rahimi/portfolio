"use client";
import { useEffect, useRef } from "react";

const vert = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/* Cloth as a height field: long folds bent by slower folds, lit from the upper left.
   The pointer presses a soft dent into it. */
const frag = `
precision highp float;
uniform vec2 res, ptr; uniform float t, press;
float cloth(vec2 p){
  p += .34*vec2(sin(p.y*1.25+t*.13), cos(p.x*1.05-t*.1));
  p += .17*vec2(sin(p.y*2.5-t*.17+p.x), cos(p.x*2.1+t*.12));
  float a = p.x*.86+p.y*.52;
  float h = .50*sin(a*2.5+1.15*sin(p.y*.95-p.x*.35+t*.09));
  h += .21*sin(a*5.1-p.y*1.3+1.5*sin(p.x*1.1+t*.07));
  h += .07*sin(a*10.5+p.y*2.4+2.*sin(p.y*1.9));
  vec2 d = p-ptr;
  return h - press*.34*exp(-dot(d,d)*3.2);
}
void main(){
  vec2 p = (gl_FragCoord.xy*2.-res)/min(res.x,res.y)*1.12;
  float e = .006, h = cloth(p);
  vec3 n = normalize(vec3(h-cloth(p+vec2(e,0.)), h-cloth(p+vec2(0.,e)), e*3.1));
  vec3 l = normalize(vec3(-.55,.7,.62));
  float d = max(dot(n,l),0.);
  vec3 r = reflect(-l,n);
  float s = pow(max(r.z,0.),9.), g = pow(max(r.z,0.),38.);
  float rim = pow(1.-n.z,2.2);
  vec3 c = mix(vec3(.115,.014,.034), vec3(.47,.066,.128), d*d);
  c += vec3(.36,.085,.13)*s*.50 + vec3(.95,.62,.62)*g*.26;
  c += vec3(.17,.02,.05)*rim*d;
  c *= .80+.28*h;
  vec2 u = gl_FragCoord.xy/res-.5;
  c *= 1.-.55*dot(u,u);
  float grain = fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  gl_FragColor = vec4(c+(grain-.5)*.012,1.);
}`;

/** A sheet of claret silk, moving slowly. Falls back to flat claret where WebGL is missing. */
export default function Silk({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const gl = el.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prog = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vert],
      [gl.FRAGMENT_SHADER, frag],
    ] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const [uRes, uPtr, uT, uPress] = [u("res"), u("ptr"), u("t"), u("press")];

    let raf = 0;
    let seen = false;
    const to = { x: 0, y: 0, press: 0 };
    const at = { x: 0, y: 0, press: 0 };

    const draw = (ms: number) => {
      at.x += (to.x - at.x) * 0.045;
      at.y += (to.y - at.y) * 0.045;
      at.press += (to.press - at.press) * 0.03;
      gl.uniform2f(uRes, el.width, el.height);
      gl.uniform2f(uPtr, at.x, at.y);
      gl.uniform1f(uPress, at.press);
      gl.uniform1f(uT, still ? 8 : 8 + ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (seen && !still) raf = requestAnimationFrame(draw);
    };
    const size = () => {
      // Cloth is soft, so it is drawn small and stretched
      const k = Math.min(1, 1100 / Math.max(el.clientWidth, el.clientHeight, 1));
      el.width = Math.max(1, Math.round(el.clientWidth * k));
      el.height = Math.max(1, Math.round(el.clientHeight * k));
      gl.viewport(0, 0, el.width, el.height);
      if (still) draw(0);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const m = Math.min(r.width, r.height) / 1.12;
      to.x = ((e.clientX - r.left) * 2 - r.width) / m;
      to.y = -((e.clientY - r.top) * 2 - r.height) / m;
      to.press = 1;
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      seen = e.isIntersecting;
      if (seen) raf = requestAnimationFrame(draw);
    });
    const ro = new ResizeObserver(size);
    ro.observe(el);
    io.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`absolute inset-0 h-full w-full bg-claret ${className}`} />;
}
