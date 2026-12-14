"use client";

import { useEffect, useRef } from "react";

const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+17.;a*=.5;}return v;}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
 vec2 light=vec2(.34*r.x/r.y,.02)+m*.08;
 vec2 d=uv-light; float dist=length(d);
 vec2 q=vec2(fbm(uv*1.6+t*.045),fbm(uv*1.6-t*.035+4.));
 float smoke=fbm(uv*2.2+q*1.9+vec2(t*.03,-t*.05));
 vec2 dir=d/max(dist,.001);
 float rays=pow(n(dir*7.+t*.09)*.6+n(dir*17.-t*.07)*.4,3.);
 float glow=exp(-dist*2.1);
 vec3 ember=vec3(1.,.36,.08), gold=vec3(1.,.72,.38);
 vec3 col=vec3(.022,.02,.03);
 col+=ember*glow*smoke*1.55;
 col+=ember*rays*exp(-dist*1.5)*.55*smoke;
 col+=gold*exp(-dist*9.)*.85;
 col+=vec3(.05,.15,.22)*pow(smoke,3.)*smoothstep(.2,1.3,dist);
 for(int i=0;i<3;i++){float s=14.+float(i)*11.;
  vec2 p=uv*s+vec2(sin(t*.2+float(i))*.6,-t*(.35+float(i)*.2));
  vec2 c=floor(p); float k=h(c+float(i)*7.);
  if(k>.955){vec2 o=fract(p)-.5-.3*vec2(h(c+1.)-.5,h(c+2.)-.5);
   col+=gold*smoothstep(.09,0.,length(o))*(.4+.6*sin(t*2.+k*40.))*exp(-dist*.9)*.8;}}
 col*=smoothstep(1.6,.25,length(uv*vec2(.7,1.)));
 col+=(h(gl_FragCoord.xy+fract(t))-.5)*.02;
 gl_FragColor=vec4(col,1.);
}`;

/** Hero light: one fragment shader, rendered below screen resolution and paused off screen. */
export function LightField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return; // the CSS gradient behind the canvas stays

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}"));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    const uM = gl.getUniformLocation(prog, "m");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let raf = 0;
    let visible = true;
    // the titles cover the hero: one still frame is enough until they open
    let playing = still || document.documentElement.classList.contains("seen-intro");

    const draw = (ms: number) => {
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, ms / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add("is-lit");
      if (playing && !still && visible) raf = requestAnimationFrame(draw);
    };
    const start = () => {
      if (playing) return;
      playing = true;
      raf = requestAnimationFrame(draw);
    };
    const resize = () => {
      const scale = window.innerWidth < 800 ? 0.5 : 0.65;
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (still || !playing) draw(9000);
    };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = 0.5 - e.clientY / window.innerHeight;
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && playing && !still) raf = requestAnimationFrame(draw);
    });

    resize();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    if (playing && !still) raf = requestAnimationFrame(draw);
    window.addEventListener("intro:done", start);
    const fallback = window.setTimeout(start, 4500);
    return () => {
      window.removeEventListener("intro:done", start);
      window.clearTimeout(fallback);
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="light-field" aria-hidden="true" />;
}
