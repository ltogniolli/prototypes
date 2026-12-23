// Small WebGL2 engine: instanced flat-shaded meshes, one shadow map, HDR, bloom,
// billboard particles and a tilt-shift composite. Budgeted for a GPU shared with other work.

export const V = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  norm: a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
};
export function mul(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
}
export function perspective(fov, asp, n, f) {
  const t = 1 / Math.tan(fov / 2), o = new Float32Array(16);
  o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f);
  return o;
}
function ortho(r, n, f) {
  const o = new Float32Array(16);
  o[0] = o[5] = 1 / r; o[10] = -2 / (f - n); o[14] = -(f + n) / (f - n); o[15] = 1;
  return o;
}
export function lookAt(e, c) {
  const z = V.norm(V.sub(e, c)), x = V.norm(V.cross([0, 1, 0], z)), y = V.cross(z, x);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, e), -V.dot(y, e), -V.dot(z, e), 1]);
}

// Flat-shaded geometry builder. Vertex = pos3 normal3 color3 material3 (emissive, gloss, faction tint).
export class Geo {
  constructor() { this.v = []; this.ox = 0; this.oy = 0; this.oz = 0; this.c = 1; this.s = 0; }
  at(x, y, z, yaw = 0) { this.ox = x; this.oy = y; this.oz = z; this.c = Math.cos(yaw); this.s = Math.sin(yaw); return this; }
  tri(a, b, c, col, e = 0, g = 0.15, t = 0) {
    const n = V.norm(V.cross(V.sub(b, a), V.sub(c, a)));
    for (const p of [a, b, c]) {
      const ao = 0.62 + 0.38 * Math.min(1, Math.max(0, p[1] / 1.6)); // cheap contact shading near the ground
      this.v.push(p[0] * this.c + p[2] * this.s + this.ox, p[1] + this.oy, -p[0] * this.s + p[2] * this.c + this.oz,
        n[0] * this.c + n[2] * this.s, n[1], -n[0] * this.s + n[2] * this.c, col[0] * ao, col[1] * ao, col[2] * ao, e, g, t);
    }
  }
  quad(a, b, c, d, ...m) { this.tri(a, b, c, ...m); this.tri(a, c, d, ...m); }
  // Box standing on y, optionally tapered (top scale) and turned.
  box(x, y, z, w, h, d, col, { e = 0, g = 0.15, t = 0, top = 1, topZ = top, yaw = 0 } = {}) {
    const c = Math.cos(yaw), s = Math.sin(yaw), P = (sx, yy, sz, kx, kz) => {
      const px = sx * w / 2 * kx, pz = sz * d / 2 * kz;
      return [x + px * c + pz * s, yy, z - px * s + pz * c];
    };
    const b = [P(-1, y, -1, 1, 1), P(1, y, -1, 1, 1), P(1, y, 1, 1, 1), P(-1, y, 1, 1, 1)];
    const u = [P(-1, y + h, -1, top, topZ), P(1, y + h, -1, top, topZ), P(1, y + h, 1, top, topZ), P(-1, y + h, 1, top, topZ)];
    const m = [col, e, g, t];
    this.quad(u[3], u[2], u[1], u[0], ...m);
    this.quad(b[3], b[2], u[2], u[3], ...m); this.quad(b[1], b[0], u[0], u[1], ...m);
    this.quad(b[2], b[1], u[1], u[2], ...m); this.quad(b[0], b[3], u[3], u[0], ...m);
    return this;
  }
  cyl(x, y, z, r0, r1, h, col, { n = 10, e = 0, g = 0.2, t = 0, cap = true } = {}) {
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.28318, b = (i + 1) / n * 6.28318, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const p = [x + ca * r0, y, z + sa * r0], q = [x + cb * r0, y, z + sb * r0], u = [x + ca * r1, y + h, z + sa * r1], w = [x + cb * r1, y + h, z + sb * r1];
      if (r0 > 0) this.tri(p, u, q, col, e, g, t);
      if (r1 > 0) this.tri(u, w, q, col, e, g, t);
      if (cap && r1 > 0) this.tri([x, y + h, z], w, u, col, e, g, t);
    }
    return this;
  }
  dome(x, y, z, r, col, { sy = 1, n = 12, rings = 4, ...o } = {}) {
    for (let i = 0; i < rings; i++) {
      const a = i / rings * 1.5708, b = (i + 1) / rings * 1.5708;
      this.cyl(x, y + Math.sin(a) * r * sy, z, Math.cos(a) * r, i === rings - 1 ? 0 : Math.cos(b) * r, (Math.sin(b) - Math.sin(a)) * r * sy, col, { n, cap: false, ...o });
    }
    return this;
  }
  // Cylinder lying along x (axis 'x') or z.
  barrel(x, y, z, r, len, col, axis = 'z', { n = 10, e = 0, g = 0.2, t = 0, r1 = r } = {}) {
    const P = (a, k, rr) => axis === 'z' ? [x + Math.cos(a) * rr, y + Math.sin(a) * rr, z + k] : [x + k, y + Math.sin(a) * rr, z - Math.cos(a) * rr];
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.28318, b = (i + 1) / n * 6.28318, h = len / 2;
      this.quad(P(a, -h, r), P(b, -h, r), P(b, h, r1), P(a, h, r1), col, e, g, t);
      this.tri(P(0, h, 0), P(a, h, r1), P(b, h, r1), col, e, g, t);
      this.tri(P(0, -h, 0), P(b, -h, r), P(a, -h, r), col, e, g, t);
    }
    return this;
  }
}

const XFORM = `
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNrm; layout(location=2) in vec3 aCol; layout(location=3) in vec3 aMat;
layout(location=4) in vec4 iPos;  // xyz, yaw
layout(location=5) in vec4 iCol;  // faction tint, scale
layout(location=6) in vec4 iAux;  // emissive boost, spin about local z, flag wave, y scale
uniform float uTime;
vec3 rot(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c); }
void xform(out vec3 w, out vec3 n){
  vec3 p=aPos; n=aNrm;
  float c=cos(iAux.y), s=sin(iAux.y); p.xy=mat2(c,s,-s,c)*p.xy; n.xy=mat2(c,s,-s,c)*n.xy;
  if(iAux.z>0.){ float k=max(0.,p.x); float a=uTime*5.+iAux.z-k*2.2; p.z+=sin(a)*k*.22; n=normalize(n+vec3(cos(a)*.45,0,0)); }
  p.y*=iAux.w; w=rot(p*iCol.w,iPos.w)+iPos.xyz; n=rot(n,iPos.w);
}`;
const LIGHT = `
uniform vec3 uEye, uSun; uniform mat4 uShadowM; uniform highp sampler2DShadow uShadow; uniform float uTexel;
uniform vec4 uLP[10]; uniform vec3 uLC[10];
float shadow(vec3 w, vec3 n){
  vec4 s=uShadowM*vec4(w+n*.09,1.); vec3 p=s.xyz*.5+.5; if(any(greaterThan(abs(s.xy),vec2(.995)))) return 1.;
  float a=0.; p.z-=.0009;
  for(int i=0;i<4;i++) a+=texture(uShadow, vec3(p.xy+(vec2(i&1,i>>1)-.5)*uTexel*1.6, p.z));
  return a*.25;
}
vec3 shade(vec3 w, vec3 n, vec3 col, float emis, float gloss){
  vec3 v=normalize(uEye-w), h=normalize(v+uSun);
  float l=max(dot(n,uSun),0.)*shadow(w,n);
  vec3 amb=mix(vec3(.13,.09,.08),vec3(.17,.23,.40),n.y*.5+.5);
  vec3 o=col*(amb+vec3(1.75,.98,.50)*l);
  float f=pow(1.-max(dot(n,v),0.),4.);
  o+=vec3(1.7,1.1,.62)*l*pow(max(dot(n,h),0.),mix(8.,90.,gloss))*gloss*.8 + vec3(.20,.24,.38)*f*(.06+gloss*.4);
  for(int i=0;i<10;i++){ vec3 d=uLP[i].xyz-w; float r=uLP[i].w; float q=dot(d,d); if(r>0.&&q<r*r){ float k=1.-q/(r*r); o+=col*uLC[i]*k*k*(max(dot(n,normalize(d)),0.)*.8+.2); } }
  o+=col*emis;
  float dist=length(uEye-w), fog=1.-exp(-max(0.,dist-55.)*.0055);
  return mix(o, vec3(.13,.095,.115), fog*.7);
}`;
const SH = {
  mesh: [`#version 300 es
${XFORM}
uniform mat4 uVP; out vec3 vW, vN, vC; out vec2 vM;
void main(){ xform(vW,vN); vC=aMat.z>0.?mix(aCol,iCol.rgb*(.35+aCol.g),aMat.z):aCol; vM=vec2(aMat.x*iAux.x,aMat.y); gl_Position=uVP*vec4(vW,1.); }`,
  `#version 300 es
precision highp float; in vec3 vW, vN, vC; in vec2 vM; out vec4 o; ${LIGHT}
void main(){ o=vec4(shade(vW,normalize(vN),vC,vM.x,vM.y),1.); }`],

  depth: [`#version 300 es
${XFORM}
uniform mat4 uVP; void main(){ vec3 w,n; xform(w,n); gl_Position=uVP*vec4(w,1.); }`,
  `#version 300 es
precision mediump float; void main(){}`],

  ground: [`#version 300 es
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNrm; uniform mat4 uVP; out vec3 vW, vN;
void main(){ vW=aPos; vN=aNrm; gl_Position=uVP*vec4(aPos,1.); }`,
  `#version 300 es
precision highp float; in vec3 vW, vN; out vec4 o; ${LIGHT}
uniform sampler2D uMap, uId; uniform vec4 uOwn[13], uNode[13]; uniform float uTime;
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 uv=vW.xz/100.+.5; vec4 m=texture(uMap,uv); int id=int(texture(uId,uv).r*255.+.5);
  float n1=ns(vW.xz*.35), n2=ns(vW.xz*1.7), n3=ns(vW.xz*7.); vec3 n=normalize(vN);
  float road=m.r*16.+(n2-.5)*.5, mud=clamp(m.g*1.5+n1*.7-.55,0.,1.), slope=1.-n.y;
  vec3 c=mix(vec3(.105,.160,.075),vec3(.200,.215,.105),n1*.7+n2*.3);
  c=mix(c,vec3(.17,.115,.075),mud); c=mix(c,vec3(.25,.215,.185)*(.75+n2*.5),smoothstep(.10,.28,slope));
  float r=1.-smoothstep(1.15,1.75,road); c=mix(c,vec3(.30,.225,.15)*(.8+n3*.4),r);
  float rut=smoothstep(.20,.05,abs(m.r*16.-.62+(n2-.5)*.10))*r; c*=1.-rut*(.22+n3*.16); c*=.86+n3*.26;
  vec4 own=uOwn[id], nd=uNode[id]; float b=m.b*8.;
  c=mix(c,c*.55+own.rgb*.26,own.a*.55);
  float edge=(1.-smoothstep(.12,.42,b))*(1.-r)*step(m.a,.5);
  float d=length(vW.xz-nd.xy), ring=smoothstep(.32,.0,abs(d-5.4)), pulse=.5+.5*sin(uTime*6.-d*1.4);
  float puddle=smoothstep(.62,.72,n1)*mud*(1.-r)*step(slope,.03);
  float gloss=mix(.06,.95,puddle); c=mix(c,vec3(.05,.055,.07),puddle*.8);
  if(puddle>0.) n=normalize(n+vec3(ns(vW.xz*4.+uTime*.6)-.5,0,ns(vW.zx*4.-uTime*.5)-.5)*.06);
  vec3 q=shade(vW,n,c,0.,gloss);
  q+=own.rgb*own.a*(edge*.60+ring*.75)+vec3(.5,.45,.35)*edge*.05*(1.-own.a);
  q+=vec3(1.7,.32,.06)*nd.z*(ring*1.2+smoothstep(6.,0.,d)*.05)*(.35+pulse*.65);
  q+=vec3(1.0,.8,.45)*nd.w*(ring*.9+smoothstep(5.4,4.2,d)*.06);
  o=vec4(q,1.);
}`],

  part: [`#version 300 es
layout(location=0) in vec2 aQ; layout(location=4) in vec4 iPos; layout(location=5) in vec4 iCol; layout(location=6) in vec4 iAux;
uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vQ; out vec4 vC; out float vK;
void main(){ float c=cos(iAux.x), s=sin(iAux.x); vec2 q=mat2(c,s,-s,c)*aQ*iPos.w; vQ=aQ; vC=iCol; vK=iAux.x;
  gl_Position=uVP*vec4(iPos.xyz+uRight*q.x+uUp*q.y,1.); }`,
  `#version 300 es
precision highp float; in vec2 vQ; in vec4 vC; in float vK; out vec4 o;
void main(){ float d=length(vQ); if(d>1.) discard; float puff=.8+.2*sin(vQ.x*5.+vK*3.)*sin(vQ.y*4.-vK*2.); float a=(1.-d)*(1.-d)*(1.+2.*d)*puff;
  o=vec4(vC.rgb*a, max(vC.a,0.)*a); }`],

  down: [`#version 300 es
out vec2 uv; void main(){ uv=vec2(gl_VertexID<<1&2,gl_VertexID&2); gl_Position=vec4(uv*2.-1.,0.,1.); }`,
  `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
void main(){ vec3 a=texture(uTex,uv+uPx*vec2(-1,-1)).rgb+texture(uTex,uv+uPx*vec2(1,-1)).rgb+texture(uTex,uv+uPx*vec2(-1,1)).rgb+texture(uTex,uv+uPx).rgb;
  vec3 c=(a*.7+texture(uTex,uv).rgb*1.2)*.25; o=vec4(uFirst>0.?min(c,vec3(12.)):c,1.); }`],
  up: [null, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uTex; uniform vec2 uPx;
void main(){ vec3 c=texture(uTex,uv).rgb*4.; for(int i=0;i<8;i++){ float a=float(i)*.7854; vec2 d=vec2(cos(a),sin(a)); c+=texture(uTex,uv+d*uPx*1.6).rgb*1.5; } o=vec4(c/16.,1.); }`],
  comp: [null, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uTex, uBloom, uSoft; uniform float uTime, uTilt, uHurt; uniform vec2 uPx;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){
  vec3 c=texture(uTex,uv).rgb;
  float t=smoothstep(.27,.55,abs(uv.y-.47))*uTilt; c=mix(c,texture(uSoft,uv).rgb,t);   // miniature-photo focus falloff
  vec3 b=texture(uBloom,uv).rgb; c+=max(b-.55,0.)*.42+b*.05;
  c=aces(c*1.02); vec2 q=uv-.5; float vig=smoothstep(.95,.25,length(q*vec2(1.,.9)));
  c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.10); c=mix(c*vec3(.86,.94,1.10),c*vec3(1.05,1.,.93),smoothstep(.0,.55,dot(c,vec3(.333))));
  c*=mix(.52,1.,vig); c+=vec3(.55,.05,.0)*uHurt*(1.-vig);
  float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453); c+=(g-.5)*.016;
  o=vec4(pow(c,vec3(1./2.2)),1.);
}`],
};
SH.up[0] = SH.comp[0] = SH.down[0];

const TIERS = [{ scale: 1, msaa: 4, shadow: 2048 }, { scale: 0.85, msaa: 2, shadow: 2048 }, { scale: 0.7, msaa: 2, shadow: 1024 }, { scale: 0.55, msaa: 0, shadow: 1024 }];

export class Engine {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, powerPreference: 'default' });
    if (!gl) throw new Error('This game needs WebGL 2. Try a current version of Chrome, Edge or Firefox.');
    this.tier = 0; this.slow = 0; this.eye = [0, 60, 60]; this.lights = []; this.tilt = 1; this.hurt = 0;
    this.sun = V.norm([-0.52, 0.60, 0.36]);
    this.setup();
  }
  // Everything that lives on the GPU is created here, so a lost context can be rebuilt.
  setup() {
    const gl = this.gl;
    this.hdr = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
    this.prog = {};
    this.programs();
    this.meshes = {}; this.targets = this.shadowTex = null; this.shadowSize = 0;
    this.empty = gl.createVertexArray();
    const q = gl.createBuffer();
    this.pvao = gl.createVertexArray(); gl.bindVertexArray(this.pvao);
    gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.pbuf = this.instanceAttribs();
    gl.enable(gl.CULL_FACE);
  }
  // Start every compile before asking about any of them: the driver then works on them in parallel.
  programs() {
    const gl = this.gl, made = Object.entries(SH).map(([name, src]) => {
      const p = gl.createProgram(), sh = [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].map((type, i) => { const x = gl.createShader(type); gl.shaderSource(x, src[i]); gl.compileShader(x); gl.attachShader(p, x); return x; });
      gl.linkProgram(p);
      return { name, p, sh };
    });
    for (const { name, p, sh } of made) {
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(`${name}: ${sh.map(x => gl.getShaderInfoLog(x)).join('')}${gl.getProgramInfoLog(p)}`);
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm.replace('[0]', '')] = gl.getUniformLocation(p, nm); }
      this.prog[name] = { p, u };
    }
  }
  instanceAttribs() {
    const gl = this.gl, b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(4 + i); gl.vertexAttribPointer(4 + i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(4 + i, 1); }
    return b;
  }
  // stride 12 = full material vertex, 6 = position and normal only (ground)
  mesh(name, data, { dynamic = false, stride = 12, index = null } = {}) {
    const gl = this.gl, vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    for (let i = 0; i < stride / 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, stride * 4, i * 12); }
    if (index) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW); }
    this.meshes[name] = { vao, count: index ? index.length : data.length / stride, inst: dynamic ? this.instanceAttribs() : null, list: [], n: 0, dynamic };
    gl.bindVertexArray(null);
  }
  texture(w, h, internal, format, type, data, filter) {
    const gl = this.gl, t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  }
  groundMaps(map, ids, n) {
    const gl = this.gl;
    this.map = this.texture(n, n, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, map, gl.LINEAR);
    this.ids = this.texture(n, n, gl.R8, gl.RED, gl.UNSIGNED_BYTE, ids, gl.NEAREST);
  }
  // Queue one instance for this frame.
  put(name, x, y, z, yaw, tint, scale = 1, emis = 1, spin = 0, wave = 0, ys = 1) {
    this.meshes[name].list.push(x, y, z, yaw, tint[0], tint[1], tint[2], scale, emis, spin, wave, ys);
  }

  resize() {
    const gl = this.gl, T = TIERS[this.tier], dpr = Math.min(devicePixelRatio || 1, 1.5);
    const cw = Math.max(2, Math.round(this.canvas.clientWidth * dpr)), ch = Math.max(2, Math.round(this.canvas.clientHeight * dpr));
    // Hard cap near 1440p worth of pixels, whatever the window size.
    const k = T.scale * Math.min(1, Math.sqrt(3.7e6 / (cw * ch))), w = Math.max(2, Math.round(cw * k)), h = Math.max(2, Math.round(ch * k));
    if (this.targets && this.targets.w === w && this.targets.h === h && this.targets.msaa === T.msaa) return;
    this.canvas.width = w; this.canvas.height = h;
    this.freeTargets();
    const fmt = this.hdr ? [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT] : [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE];
    const make = (tw, th) => {
      const tex = this.texture(tw, th, ...fmt, null, gl.LINEAR), fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { tex, fb, w: tw, h: th };
    };
    const t = this.targets = { w, h, msaa: T.msaa, main: make(w, h), chain: [], rb: [] };
    for (let i = 1; i <= 5; i++) t.chain.push(make(Math.max(1, w >> i), Math.max(1, h >> i)));
    const rb = f => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, T.msaa, f, w, h); t.rb.push(r); return r; };
    if (T.msaa) {
      t.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, t.ms);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rb(fmt[0]));
    } else gl.bindFramebuffer(gl.FRAMEBUFFER, t.main.fb);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb(gl.DEPTH_COMPONENT24));
    if (this.shadowSize !== T.shadow) {
      if (this.shadowTex) { gl.deleteTexture(this.shadowTex); gl.deleteFramebuffer(this.shadowFb); }
      const s = this.shadowSize = T.shadow;
      this.shadowTex = this.texture(s, s, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
      this.shadowFb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shadowTex, 0);
      gl.drawBuffers([gl.NONE]);
    }
  }
  freeTargets() {
    const gl = this.gl, t = this.targets; if (!t) return;
    for (const x of [t.main, ...t.chain]) { gl.deleteTexture(x.tex); gl.deleteFramebuffer(x.fb); }
    for (const r of t.rb) gl.deleteRenderbuffer(r);
    if (t.ms) gl.deleteFramebuffer(t.ms);
    this.targets = null;
  }
  // Step quality down when frames keep missing budget. It never steps back up, which would oscillate.
  watch(ms) {
    if (ms > 250) return;
    this.slow = ms > 24 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.slow > 60 && this.tier < TIERS.length - 1) { this.tier++; this.slow = 0; }
  }
  camera(eye, at, fov = 0.72) {
    this.eye = eye;
    this.view = lookAt(eye, at);
    this.vp = mul(perspective(fov, this.canvas.clientWidth / Math.max(1, this.canvas.clientHeight), 1, 420), this.view);
    this.right = [this.view[0], this.view[4], this.view[8]]; this.up = [this.view[1], this.view[5], this.view[9]]; this.back = [this.view[2], this.view[6], this.view[10]];
    this.fov = fov;
  }
  project(x, y, z) {
    const m = this.vp, w = m[3] * x + m[7] * y + m[11] * z + m[15];
    return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5) * this.canvas.clientWidth, (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5) * this.canvas.clientHeight, w];
  }
  // Screen position to a point on the y = 0 plane.
  pick(sx, sy) {
    const h = Math.tan(this.fov / 2), a = this.canvas.clientWidth / this.canvas.clientHeight, X = (sx / this.canvas.clientWidth * 2 - 1) * h * a, Y = (1 - sy / this.canvas.clientHeight * 2) * h;
    const d = [0, 1, 2].map(i => this.right[i] * X + this.up[i] * Y - this.back[i]);
    if (d[1] > -0.01) return null;
    const t = -this.eye[1] / d[1];
    return [this.eye[0] + d[0] * t, this.eye[2] + d[2] * t];
  }

  drawAll(depthOnly) {
    const gl = this.gl;
    for (const k in this.meshes) {
      const m = this.meshes[k];
      if (k === 'ground' || (m.dynamic && !m.n)) continue;
      gl.bindVertexArray(m.vao);
      if (m.dynamic) gl.drawArraysInstanced(gl.TRIANGLES, 0, m.count, m.n);
      else { gl.vertexAttrib4f(4, 0, 0, 0, 0); gl.vertexAttrib4f(5, 1, 1, 1, 1); gl.vertexAttrib4f(6, 1, 0, 0, 1); gl.drawArrays(gl.TRIANGLES, 0, m.count); }
    }
    if (depthOnly) return;
  }
  render(time, particles, nParticles, owners, nodeFx) {
    const gl = this.gl;
    if (gl.isContextLost()) return;
    this.resize();
    const T = this.targets, P = this.prog;
    for (const k in this.meshes) {
      const m = this.meshes[k]; if (!m.dynamic) continue;
      m.n = m.list.length / 12;
      if (m.n) { gl.bindBuffer(gl.ARRAY_BUFFER, m.inst); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.list), gl.DYNAMIC_DRAW); }
      m.list.length = 0;
    }
    const L = lookAt(this.sun.map(v => v * 100), [0, 0, 0]), SM = mul(ortho(74, 10, 190), L);
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFb); gl.viewport(0, 0, this.shadowSize, this.shadowSize);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(P.depth.p); gl.uniformMatrix4fv(P.depth.u.uVP, false, SM); gl.uniform1f(P.depth.u.uTime, time);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
    this.drawAll(true);
    gl.disable(gl.POLYGON_OFFSET_FILL);

    gl.bindFramebuffer(gl.FRAMEBUFFER, T.ms || T.main.fb); gl.viewport(0, 0, T.w, T.h);
    gl.clearColor(0.05, 0.036, 0.042, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const lp = new Float32Array(40), lc = new Float32Array(30);
    this.lights.slice(0, 10).forEach((l, i) => { lp.set([l.x, l.y, l.z, l.r], i * 4); lc.set(l.c, i * 3); });
    for (const k of ['ground', 'mesh']) {
      const { p, u } = P[k];
      gl.useProgram(p);
      gl.uniformMatrix4fv(u.uVP, false, this.vp); gl.uniformMatrix4fv(u.uShadowM, false, SM);
      gl.uniform3fv(u.uEye, this.eye); gl.uniform3fv(u.uSun, this.sun); gl.uniform1f(u.uTexel, 1 / this.shadowSize); gl.uniform1f(u.uTime, time);
      gl.uniform4fv(u.uLP, lp); gl.uniform3fv(u.uLC, lc);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.shadowTex); gl.uniform1i(u.uShadow, 0);
      if (k === 'ground') {
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.map); gl.uniform1i(u.uMap, 1);
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.ids); gl.uniform1i(u.uId, 2);
        gl.uniform4fv(u.uOwn, owners); gl.uniform4fv(u.uNode, nodeFx);
        gl.bindVertexArray(this.meshes.ground.vao); gl.drawElements(gl.TRIANGLES, this.meshes.ground.count, gl.UNSIGNED_INT, 0);
      } else this.drawAll(false);
    }
    if (nParticles) {
      const { p, u } = P.part;
      gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, this.vp); gl.uniform3fv(u.uRight, this.right); gl.uniform3fv(u.uUp, this.up);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); // premultiplied: alpha 0 means additive
      gl.bindVertexArray(this.pvao); gl.bindBuffer(gl.ARRAY_BUFFER, this.pbuf); gl.bufferData(gl.ARRAY_BUFFER, particles.subarray(0, nParticles * 12), gl.DYNAMIC_DRAW);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nParticles);
      gl.depthMask(true);
    }
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    if (T.ms) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.main.fb);
      gl.blitFramebuffer(0, 0, T.w, T.h, 0, 0, T.w, T.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.ms); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    }
    gl.bindVertexArray(this.empty); gl.activeTexture(gl.TEXTURE0);
    const pass = (prog, src, dst) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? dst.fb : null); gl.viewport(0, 0, dst ? dst.w : T.w, dst ? dst.h : T.h);
      gl.useProgram(prog.p); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(prog.u.uTex, 0); gl.uniform2f(prog.u.uPx, 1 / src.w, 1 / src.h);
    };
    let src = T.main;
    T.chain.forEach((d, i) => { pass(P.down, src, d); gl.uniform1f(P.down.u.uFirst, i ? 0 : 1); gl.drawArrays(gl.TRIANGLES, 0, 3); src = d; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE); gl.blendColor(0, 0, 0, 0.8);
    for (let i = 4; i > 1; i--) { pass(P.up, T.chain[i], T.chain[i - 1]); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.disable(gl.BLEND);
    pass(P.comp, T.main, null);
    const u = P.comp.u;
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.chain[1].tex); gl.uniform1i(u.uBloom, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T.chain[0].tex); gl.uniform1i(u.uSoft, 2);
    gl.uniform1f(u.uTime, time); gl.uniform1f(u.uTilt, this.tilt); gl.uniform1f(u.uHurt, this.hurt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
