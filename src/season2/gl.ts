// A small renderer for pop-up scenes: flat pieces standing at real depths, with relief, thickness, shadow and fog.
export type V3 = [number, number, number];
export interface Piece {
  tex: string; relief?: boolean; w: number; h: number; x: number; y: number; z: number;       // world size and place. z grows away from the viewer
  rz?: number; rx?: number; ry?: number; px?: number; py?: number;                              // turn, tilt, and a hinge measured from the centre
  thick?: number; shade?: number; alpha?: number; tint?: V3; glow?: boolean; eat?: number; gloss?: number; dof?: number; fog?: number; amb?: number; hatch?: number; crop?: [number, number, number, number]; alive?: number; misp?: boolean; ord?: number; lid?: boolean; B?: [V3, V3];
}
export interface Light { x: number; y: number; r: number; k: number; c: V3 }
export interface View { cx: number; cy: number; S: number; x: number; y: number; z: number; focus: number; key: Light; fill: Light; fog: V3; fogAt: number; fogLen: number }
const F = 1000;
const VS = `#version 300 es
layout(location=0) in vec2 p; uniform vec3 o,ux,uy; uniform vec4 uvr; uniform vec4 cam; uniform vec4 vw; out vec2 uv;
void main(){ vec3 w=o+ux*(p.x-.5)+uy*(p.y-.5); float d=max(w.z-cam.z,20.); vec2 s=vw.xy*d+(w.xy-cam.xy)*${F}.*cam.w; uv=uvr.xy+p*uvr.zw; gl_Position=vec4(s.x/vw.z*2.-d,d-s.y/vw.w*2.,0.,d); }`;
const FS = `#version 300 es
precision highp float; in vec2 uv; out vec4 O; uniform sampler2D t,nrm,noise; uniform vec4 tint,fog,la,lb,vw; uniform vec3 lc,ld,ux,uy; uniform vec4 par; uniform int mode; uniform vec2 org; uniform float dpr,mis,alive;
float cut(float x,float a,float s){ float w=max(fwidth(x)*.75,s); return smoothstep(a-w,a+w,x); }
float lamp(vec4 l,vec3 N,vec2 sp){ vec2 d=l.xy-sp; float q=dot(d,d)/(l.z*l.z); return l.w*max(dot(N,normalize(vec3(d,l.z*.55))),0.)/(1.+2.4*q); }
void main(){ vec2 sp=vec2(gl_FragCoord.x/dpr,vw.w-gl_FragCoord.y/dpr); vec4 c=texture(t,uv,par.x);
 if(mode==1){ O=vec4(tint.rgb,1.)*c.a*tint.a; return; }
 if(mode==2){ O=vec4(c.rgb*tint.rgb*tint.a,0.); return; }
 if(mode==3){ float m=dot(c.rgb,vec3(.4))/max(c.a,.01); float k=c.a*smoothstep(par.y,par.y+.14,m); vec2 d=(sp-la.xy)/la.z; O=vec4(c.rgb/max(c.a,.01)*tint.rgb*(vec3(.6,.68,.72)+lc*.55/(1.+dot(d,d)*2.)),1.)*k*tint.a; return; }
 if(c.a<.004) discard;
 vec3 k=c.rgb;
 if(mode==0){
  vec4 m=texture(nrm,uv,par.x*.6); vec2 n=(m.xy*2.-1.)*par.w; vec3 X=normalize(ux),Y=normalize(uy),Z=normalize(cross(X,Y)); if(Z.z<0.) Z=-Z;
  vec3 N=normalize(X*n.x+Y*n.y+Z*sqrt(max(.02,1.-dot(n,n))));
  float z=texture(noise,uv*vec2(2.1,5.3)).r-.5; float a=lamp(la,N,sp),b=lamp(lb,N,sp),L=a+b+z*.13+par.z;
  vec3 key=(lc*a+ld*b)/(a+b+.001); float sf=par.w>0.?0.:.17; float h=cut(L,.25,.055+sf);
  vec3 r=mix(vec3(.30,.35,.44),vec3(.70,.62,.55),h); r=mix(r,key*1.16,cut(L,.55,.03+sf)); r=mix(r,key*1.34,cut(L,.95,.03+sf));
  float dark=1.-smoothstep(.02,.27,L); float v=dot(sp-org,vec2(.5,.866))/5.+z*.5,aa=fwidth(v)*2.,dd=abs(fract(v)-.5)*2.,w=mix(-aa,.42,dark); r*=1.-par.y*dark*(1.-smoothstep(w-aa,w+aa,dd));
  k=c.rgb*r; k=mix(k,vec3(.13,.24,.30)*dot(c.rgb,vec3(.36)),.5*(1.-h));
  vec3 H=normalize(normalize(vec3(la.xy-sp,la.z*.55))+vec3(0.,0.,1.)); float bv=smoothstep(.08,.42,length(n)); float g=pow(max(dot(N,H),0.),26.)*min(a*1.6,1.)*(.4+.9*dot(c.rgb,vec3(.33)))*bv; k+=lc*cut(g+z*.12,.42,.012)*.5*c.a*step(.02,par.w);
  vec3 H2=normalize(normalize(vec3(lb.xy-sp,lb.z*.4))+vec3(0.,0.,.7)); k+=ld*cut(pow(max(dot(N,H2),0.),20.)*min(b*2.4,1.)*bv+z*.1,.45,.012)*.34*c.a;
  k+=vec3(.56,.91,.83)*alive*smoothstep(.3,.9,1.-N.z)*c.a*.5;
 }
 k*=tint.rgb;
 if(mis>0.){ vec2 q=vec2(mis,0.)*fwidth(uv); float A=texture(t,uv-q,par.x).a,B=texture(t,uv+q,par.x).a*(1.-A); vec4 e=(1.-c.a)*.5*vec4(vec3(.42,.16,.16)*A+vec3(.16,.40,.44)*B,A+B); k+=e.rgb; c.a+=e.a; }
 k=mix(k,fog.rgb*c.a,fog.a); O=vec4(k,c.a)*tint.a; }`;
const NS = `#version 300 es
precision highp float; in vec2 uv; out vec4 O; uniform sampler2D t; uniform vec2 px;
float h(vec2 d){ return texture(t,uv+d*px).r; }
void main(){ vec2 g=vec2(0.); for(int i=-2;i<=2;i++){ float w=i==0?3.:(abs(i)==1?2.:1.); g.x+=w*(h(vec2(-1.5,i))-h(vec2(1.5,i))); g.y+=w*(h(vec2(i,-1.5))-h(vec2(i,1.5))); } g*=2.1; vec3 n=normalize(vec3(g,1.)); O=vec4(n.xy*.5+.5,h(vec2(0.)),1.); }`;
const NV = `#version 300 es
layout(location=0) in vec2 p; out vec2 uv; void main(){ uv=p; gl_Position=vec4(p*2.-1.,0.,1.); }`;

export class Stage {
  gl!: WebGL2RenderingContext; ok = false; W = 1; H = 1; dpr = 1; rich = 1; small = 1; private u: Record<string, WebGLUniformLocation | null> = {}; private pr!: WebGLProgram; private np!: WebGLProgram; private noise!: WebGLTexture;
  /** once the page is moving, new pictures wait here and go to the graphics card one per frame */
  turn?: () => Promise<void>;
  tex: Record<string, { t: WebGLTexture; n?: WebGLTexture; w: number; h: number }> = {};
  constructor(public cv: HTMLCanvasElement, keep = false) { const gl = cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: keep, powerPreference: 'high-performance' }); if (!gl) return; this.gl = gl; this.ok = true; this.setup(); }
  private prog(v: string, f: string) { const g = this.gl, p = g.createProgram()!; for (const [k, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]] as [number, string][]) { const sh = g.createShader(k)!; g.shaderSource(sh, s); g.compileShader(sh); if (!g.getShaderParameter(sh, g.COMPILE_STATUS) && !g.isContextLost()) console.error(g.getShaderInfoLog(sh)); g.attachShader(p, sh); } g.linkProgram(p); return p; }
  setup() {
    const g = this.gl; this.tex = {}; this.pr = this.prog(VS, FS); this.np = this.prog(NV, NS); for (const n of ['o', 'ux', 'uy', 'uvr', 'cam', 'vw', 't', 'nrm', 'noise', 'tint', 'fog', 'la', 'lb', 'lc', 'ld', 'par', 'mode', 'org', 'dpr', 'mis', 'alive']) this.u[n] = g.getUniformLocation(this.pr, n);
    const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    const N = 128, d = new Uint8Array(N * N); let k = 77; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647), q = Array.from({ length: 256 }, r), s = (t: number) => t * t * (3 - 2 * t); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const fx = x / 8, fy = y / 8, i = fx | 0, j = fy | 0, u = s(fx - i), v = s(fy - j), a = (m: number, n: number) => q[(n % 16) * 16 + m % 16]; d[y * N + x] = 255 * ((a(i, j) * (1 - u) + a(i + 1, j) * u) * (1 - v) + (a(i, j + 1) * (1 - u) + a(i + 1, j + 1) * u) * v) * .8 + r() * 50; }
    this.noise = g.createTexture()!; g.bindTexture(g.TEXTURE_2D, this.noise); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, g.R8, N, N, 0, g.RED, g.UNSIGNED_BYTE, d); g.generateMipmap(g.TEXTURE_2D);
  }
  private up(im: TexImageSource, w: number, h: number) { const g = this.gl, t = g.createTexture()!; g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); this.filt(); void w; void h; return t; }
  private filt() { const g = this.gl; g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); }
  async load(name: string, url: string, relief?: string) {
    const get = async (u: string) => { const im = new Image(); im.decoding = 'async'; im.crossOrigin = 'anonymous'; im.src = u; await im.decode(); const w0 = Math.round(im.naturalWidth * this.small), h0 = Math.round(im.naturalHeight * this.small); try { const b = await createImageBitmap(im, { premultiplyAlpha: 'premultiply', ...(this.small < 1 ? { resizeWidth: w0, resizeHeight: h0, resizeQuality: 'high' as const } : {}) }); return Object.assign(b, { naturalWidth: b.width, naturalHeight: b.height }); } catch { /* older browsers take the slower road */ } if (this.small < 1) { const w = Math.round(im.naturalWidth * this.small), h = Math.round(im.naturalHeight * this.small), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!; x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h); return Object.assign(c, { naturalWidth: w, naturalHeight: h }); } return im; }; const [a, b] = await Promise.all([get(url), relief ? get(relief) : null]); const g = this.gl; if (this.turn) await this.turn(); if (!this.ok) return;
    g.activeTexture(g.TEXTURE0); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); const e: { t: WebGLTexture; n?: WebGLTexture; w: number; h: number } = { t: this.up(a, a.naturalWidth, a.naturalHeight), w: a.naturalWidth, h: a.naturalHeight };
    if (b) { // carve the relief once, on the graphics card
      const w = Math.ceil(b.naturalWidth), h = Math.ceil(b.naturalHeight), src = this.up(b, w, h), n = g.createTexture()!, fb = g.createFramebuffer(); g.bindTexture(g.TEXTURE_2D, n); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, n, 0); g.viewport(0, 0, w, h); g.disable(g.BLEND); g.useProgram(this.np); g.bindTexture(g.TEXTURE_2D, src); g.uniform2f(g.getUniformLocation(this.np, 'px'), 1 / w, 1 / h); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.enable(g.BLEND); g.bindFramebuffer(g.FRAMEBUFFER, null); g.deleteFramebuffer(fb); g.deleteTexture(src); g.bindTexture(g.TEXTURE_2D, n); this.filt(); e.n = n;
    }
    this.tex[name] = e;
  }
  resize(dpr: number) { const c = this.cv; this.dpr = dpr; this.W = Math.max(2, c.clientWidth); this.H = Math.max(2, c.clientHeight); c.width = Math.round(this.W * dpr); c.height = Math.round(this.H * dpr); this.dpr = c.width / this.W; }
  /** where a world point lands on the page, in css pixels, and how large one unit is there */
  at(v: View, x: number, y: number, z: number): [number, number, number] { const k = F / Math.max(20, z - v.z) * v.S; return [v.cx + (x - v.x) * k, v.cy + (y - v.y) * k, k]; }
  draw(v: View, list: Piece[], bg: V3) {
    const g = this.gl, u = this.u, W = this.W, H = this.H; if (!this.ok) return; g.viewport(0, 0, this.cv.width, this.cv.height); g.clearColor(...bg, 1); g.clear(g.COLOR_BUFFER_BIT); g.useProgram(this.pr);
    g.uniform1i(u.t, 0); g.uniform1i(u.nrm, 1); g.uniform1i(u.noise, 2); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, this.noise); g.uniform1f(u.dpr, this.dpr); g.uniform4f(u.vw, v.cx, v.cy, W, H); g.uniform4f(u.cam, v.x, v.y, v.z, v.S);
    g.uniform4f(u.la, v.key.x, v.key.y, v.key.r, v.key.k); g.uniform3f(u.lc, ...v.key.c); g.uniform4f(u.lb, v.fill.x, v.fill.y, v.fill.r, v.fill.k); g.uniform3f(u.ld, ...v.fill.c);
    list.sort((a, b) => b.z + (b.ord ?? 0) - a.z - (a.ord ?? 0));
    // nothing behind a sheet of full darkness can be seen, so it is not drawn
    let from = 0; for (let i = list.length - 1; i > 0; i--) if (list[i].lid && (list[i].alpha ?? 1) > .994) { from = i; break; }
    for (let i0 = from; i0 < list.length; i0++) { const p = list[i0];
      const T = this.tex[p.tex]; if (!T) continue; let al = p.alpha ?? 1; const d = p.z - v.z; if (d < 60) continue; if (!p.lid) al *= Math.min(1, (d - 60) / 160); if (al <= .004) continue;
      const s = F / d * v.S, cz = Math.cos(p.rz ?? 0), sz = Math.sin(p.rz ?? 0), cx = Math.cos(p.rx ?? 0), sx = Math.sin(p.rx ?? 0), cy = Math.cos(p.ry ?? 0), sy = Math.sin(p.ry ?? 0);
      const rot = (x: number, y: number): V3 => { const X = x * cz - y * sz, Y = x * sz + y * cz, Y1 = Y * cx, Z1 = Y * sx; return [X * cy + Z1 * sy, Y1, -X * sy + Z1 * cy]; };
      const X = p.B ? p.B[0] : rot(1, 0), Y = p.B ? p.B[1] : rot(0, 1), h: V3 = p.B ? [0, 0, 0] : rot(p.px ?? 0, p.py ?? 0), o: V3 = [p.x + (p.px ?? 0) - h[0], p.y + (p.py ?? 0) - h[1], p.z - h[2]], N: V3 = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]]; if (N[2] < 0) { N[0] *= -1; N[1] *= -1; N[2] *= -1; }
      const [ax, ay] = this.at(v, ...o), rad = Math.hypot(p.w, p.h) / 2 * s * 1.15; if (ax + rad < 0 || ax - rad > W || ay + rad < 0 || ay - rad > H) continue;
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, T.t); const c = p.crop ?? [0, 0, 1, 1]; g.uniform4f(u.uvr, c[0], c[1], c[2], c[3]); g.uniform1f(u.mis, 0); g.uniform1f(u.alive, p.alive ?? 0);
      const put = (dx: number, dy: number, dz: number, q = 1) => { g.uniform3f(u.o, o[0] + dx, o[1] + dy, o[2] + dz); g.uniform3f(u.ux, X[0] * p.w * q, X[1] * p.w * q, X[2] * p.w * q); g.uniform3f(u.uy, Y[0] * p.h * q, Y[1] * p.h * q, Y[2] * p.h * q); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); };
      const off = Math.abs(p.z - v.focus) / Math.max(260, d), blur = p.dof ?? Math.min(2.4, Math.max(0, off * 1.5 - .28));
      if (p.glow) { g.uniform1i(u.mode, 2); g.uniform4f(u.par, blur * .6, 0, 0, 0); g.uniform4f(u.tint, ...(p.tint ?? [1, 1, 1]), al); put(0, 0, 0); continue; }
      const fa = Math.min(.86, Math.max(0, 1 - Math.exp(-Math.max(0, p.z - v.fogAt) / v.fogLen))) * (p.fog ?? 1);
      if (p.eat != null) { g.uniform1i(u.mode, 3); g.uniform4f(u.par, blur * .4, p.eat, 0, 0); g.uniform4f(u.tint, ...(p.tint ?? [1, 1, 1]), al); put(0, 0, 0); continue; }
      const sh = p.shade ?? 0; if (sh) { g.uniform1i(u.mode, 1); for (const [q, b, a] of this.rich > .6 ? [[1, 1, .42], [.42, .35, .5]] : [[.8, .8, .6]]) { g.uniform4f(u.par, Math.min(5, 1 + b * (1.2 + sh / 16)), 0, 0, 0); g.uniform4f(u.tint, .012, .022, .03, al * a); put(sh * .22 * q, sh * .62 * q, sh * .5 * q); } }
      const th = p.thick ?? 0; if (th) { const n = Math.max(2, Math.min(this.rich > .6 ? 6 : 3, Math.ceil(th * s / (this.rich > .6 ? 2.3 : 4)))); g.uniform1i(u.mode, 4); g.uniform4f(u.par, blur, 0, 0, 0); g.uniform4f(u.fog, v.fog[0], v.fog[1], v.fog[2], fa); for (let i = n; i >= 1; i--) { const e = i / n, l = i === n ? .1 : .2 + .16 * (1 - e); g.uniform4f(u.tint, l * 1.12, l, l * .92, al); put(N[0] * th * e, N[1] * th * e, N[2] * th * e); } }
      const t = p.tint ?? [1, 1, 1]; g.uniform1i(u.mode, p.relief || p.amb != null ? 0 : 5); if (T.n) { g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, T.n); g.activeTexture(g.TEXTURE0); }
      g.uniform4f(u.par, blur * (p.misp ? .5 : 1) - .3, p.hatch ?? (d < 1300 ? .42 : 0), p.amb ?? 0, T.n && p.relief ? p.gloss ?? 1 : 0); g.uniform4f(u.tint, t[0], t[1], t[2], al); g.uniform4f(u.fog, v.fog[0], v.fog[1], v.fog[2], fa); g.uniform2f(u.org, ax, ay); if (p.misp && this.rich > .6) g.uniform1f(u.mis, Math.min(1.6, blur * 1.3) * this.dpr); put(0, 0, 0);
    }
  }
}
