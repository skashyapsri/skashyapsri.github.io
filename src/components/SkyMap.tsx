import { useEffect, useRef, useState } from "react";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
// Inverse Mollweide projection onto a sphere, band-limited noise with a dominant scale, Planck-style palette.
const FRAG = `precision highp float;
uniform vec2 R;uniform float T,C;uniform vec3 M;
float h(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z)-.5;}
vec3 pal(float v){vec3 a=vec3(.03,.10,.42),b=vec3(.07,.40,.86),c=vec3(.52,.80,.96),d=vec3(1.,.93,.85),e=vec3(1.,.66,.30),f=vec3(.90,.28,.05),g=vec3(.45,.06,.02);
v=clamp(v,0.,1.)*6.;if(v<1.)return mix(a,b,v);if(v<2.)return mix(b,c,v-1.);if(v<3.)return mix(c,d,v-2.);if(v<4.)return mix(d,e,v-3.);if(v<5.)return mix(e,f,v-4.);return mix(f,g,v-5.);}
void main(){vec2 u=gl_FragCoord.xy/R*2.-1.;float r=length(u);float aa=2.5/R.y;float A=1.-smoothstep(1.-aa*1.6,1.,r);if(A<=0.){gl_FragColor=vec4(0.);return;}
float th=asin(clamp(u.y,-1.,1.));float lon=3.14159265*u.x/max(cos(th),.001);float lat=asin(clamp((2.*th+sin(2.*th))/3.14159265,-1.,1.));
lon+=T*.022;vec3 p=vec3(cos(lat)*cos(lon),sin(lat),cos(lat)*sin(lon));
float s=n(p*2.6+7.)*.62+n(p*6.5+3.)*.85+n(p*14.+1.)*1.05+n(p*29.+5.)*.62+n(p*58.)*.26;
vec2 cell=floor(gl_FragCoord.xy/2.);float w=fract(sin(dot(cell,vec2(12.9898,78.233))+floor(T*14.)*.37*(1.-C))*43758.5453)-.5;
vec2 q=(u-M.xy)*vec2(1.,.5);float lens=M.z*(1.-smoothstep(.13,.17,length(q)));
float k=clamp(C*.86+lens,0.,1.);
float v=.5+mix(w*1.25,s*.62,k);
vec3 col=pal(v);float ring=M.z*smoothstep(.012,.0,abs(length(q)-.16));col=mix(col,vec3(.04,.10,.19),ring*.85);
gl_FragColor=vec4(col*A,A);}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

/** A simulated microwave sky: static resolves into structure, then holds still. It drifts, and clears, only under the pointer. */
export default function SkyMap() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const cv = ref.current!;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
    if (!gl) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const [uR, uT, uC, uM] = [u("R"), u("T"), u("C"), u("M")];

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lens = { x: 0, y: 0, z: 0, target: 0 };
    let raf = 0, last = 0, elapsed = 0, visible = true;

    const draw = (time: number, clear: number) => {
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, time);
      gl.uniform1f(uC, clear);
      gl.uniform3f(uM, lens.x, lens.y, lens.z);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 32) return;
      const step = Math.min(now - last, 60) / 1000;
      last = now;
      if (elapsed > 3.4 && !lens.target && lens.z < 0.004) return;
      elapsed += step;
      lens.z += (lens.target - lens.z) * 0.18;
      const k = Math.min(Math.max((elapsed - 0.35) / 2.8, 0), 1);
      draw(elapsed, k * k * (3 - 2 * k));
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (still) draw(20, 1);
      else if (visible) raf = requestAnimationFrame(frame);
    };
    const size = new ResizeObserver(() => {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = Math.round(cv.clientWidth * d);
      cv.height = Math.round(cv.clientHeight * d);
      if (elapsed > 3.4) draw(elapsed, 1);
      run();
    });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    const move = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      lens.x = ((e.clientX - b.left) / b.width) * 2 - 1;
      lens.y = 1 - ((e.clientY - b.top) / b.height) * 2;
      lens.target = Math.hypot(lens.x, lens.y) < 1 ? 1 : 0;
      if (still) { lens.z = lens.target; draw(20, 1); }
    };
    const leave = () => { lens.target = 0; if (still) { lens.z = 0; draw(20, 1); } };
    size.observe(cv);
    seen.observe(cv);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerdown", move);
    cv.addEventListener("pointerleave", leave);
    setLive(true);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      seen.disconnect();
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerdown", move);
      cv.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="sky-stage" role="img" aria-label="Oval map of a simulated microwave sky, mottled in blue, cream and orange.">
      {/* Shown without WebGL or JavaScript */}
      {!live && <img src="/sky.webp" alt="" width="1200" height="600" />}
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
