import{t as K}from"./rolldown-runtime-7wO0g93q.js";import{r as ie,t as $}from"./places-Bhh5RJYu.js";import{a as re,c as oe,i as se,l as ne,n as ue,o as le,r as Y}from"./places-B9bQ03ka.js";function ce(){let e=new OffscreenCanvas(1,1).getContext("webgl2",{alpha:!1,antialias:!1,depth:!1});if(!e)throw Error("no WebGL in a worker");let s=t=>{let a=e.createProgram();for(let[u,l]of[[e.VERTEX_SHADER,V],[e.FRAGMENT_SHADER,t]]){let o=e.createShader(u);e.shaderSource(o,l),e.compileShader(o),e.attachShader(a,o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error("the packer: "+e.getAttachedShaders(a).map(u=>e.getShaderInfoLog(u)).join(" ")+e.getProgramInfoLog(a));return e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"src"),0),e.uniform1i(e.getUniformLocation(a,"table"),1),{p:a,part:e.getUniformLocation(a,"part"),light:e.getUniformLocation(a,"light"),at:e.getUniformLocation(a,"at")}},d=()=>{let t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);for(let a of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,a,e.NEAREST);return t};for(let t of[e.UNPACK_ALIGNMENT,e.PACK_ALIGNMENT])e.pixelStorei(t,1);e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),e.activeTexture(e.TEXTURE1),d();let m=t=>[...t,...Array(256-t.length).fill(0)];e.texImage2D(e.TEXTURE_2D,0,e.R8UI,256,10,0,e.RED_INTEGER,e.UNSIGNED_BYTE,new Uint8Array([...Y.flatMap(le),...Y.flatMap(m),...m(ne()),...m(se())])),e.activeTexture(e.TEXTURE0);let h=d(),D=d(),ae=e.createFramebuffer(),P=new Map,L=t=>{let a=P.get(t);return a||P.set(t,a=s(W(t))),a},_=new Map,g=null,v=0,U=0;e.bindFramebuffer(e.FRAMEBUFFER,ae);let k=t=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),y=0,w=0,E=0,T=[];function I(){if(!T.length)return;let t=w+E,a=new Uint8Array(v*t*16);k(D),e.readPixels(0,0,v,t,e.RGBA_INTEGER,e.UNSIGNED_INT,new Uint32Array(a.buffer));let{x:u,y:l}=T[0],o=(l*v+u)*16;if(e.isContextLost()||!a.subarray(o,o+8).some(i=>i>0))throw Error("the card packs no pictures");for(let i of T)for(let n=0;n<i.rows;n++)i.to.set(a.subarray(((i.y+n)*v+i.x)*16,((i.y+n)*v+i.x+i.cols)*16),n*i.cols*16);T=[],y=w=E=0,$(a)}function j(t,a,u,l,o,i,n){let r=R(l,i),p=R(o,i),f=L(i);for(let c=0;c<p;){let x=Math.min(F,p-c);y+r>v&&(y=0,w+=E,E=0),(r>v||w+x>U)&&(I(),(r>v||x>U)&&(v=Math.max(H,v,r),U=F,e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32UI,v,U,0,e.RGBA_INTEGER,e.UNSIGNED_INT,null))),k(D),e.bindTexture(e.TEXTURE_2D,t),e.useProgram(f.p),e.uniform4i(f.part,a,u,l,o),e.uniform2i(f.at,y,w-c);for(let b=0;b<x;b+=B)e.viewport(y,w+b,r,Math.min(B,x-b)),e.drawArrays(e.TRIANGLES,0,3);T.push({x:y,y:w,cols:r,rows:x,to:n.subarray(c*r*16,(c+x)*r*16)}),y+=r,E=Math.max(E,x),c+=x}}return{ready(){for(let t of[6,4])L(t);g??=s(M)},squares(t){let a=[],u=t.map(({levels:l,size:o,side:i,light:n})=>{let r=C(o,o,1,i).map(p=>p.data);return l.forEach((p,f)=>{let c=Math.max(1,o>>f);e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,c,c,0,e.RGBA,e.UNSIGNED_BYTE,p),a.push(p),l.length>1?j(h,0,0,c,c,i,r[f]):O(0,o,o,i,n,r)}),r});return I(),z(),$(...a),u},picture(t,a,u,l){let o=t.width,i=t.height/a,n=C(o,i,a,u);e.bindTexture(e.TEXTURE_2D,h),t instanceof ImageBitmap?e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,t):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,t.height,0,e.RGBA,e.UNSIGNED_BYTE,t.data);for(let r=0;r<a;r++)O(r*i,o,i,u,l,n.map(({data:p})=>{let f=p.length/a;return p.subarray(r*f,(r+1)*f)}));return I(),z(),n}};function C(t,a,u,l){return Array.from({length:Math.floor(Math.log2(Math.max(t,a)))+1},(o,i)=>{let n=Math.max(1,t>>i),r=Math.max(1,a>>i);return{width:n,height:r,data:new Uint8Array(R(n,l)*R(r,l)*16*u)}})}function O(t,a,u,l,o,i){let n=h,r=t;i.forEach((p,f)=>{let c=Math.max(1,a>>f),x=Math.max(1,u>>f);if(j(n,0,r,c,x,l,p),f===i.length-1)return;let b=Math.max(1,c>>1),S=Math.max(1,x>>1),q=b+"x"+S,A=_.get(q);A||(_.set(q,A=d()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,b,S,0,e.RGBA,e.UNSIGNED_BYTE,null)),g??=s(M),e.useProgram(g.p),e.uniform4i(g.part,0,r,c,x),e.uniform1i(g.light,+!!o),e.bindTexture(e.TEXTURE_2D,n),k(A),e.viewport(0,0,b,S),e.drawArrays(e.TRIANGLES,0,3),n=A,r=0})}function z(){for(let t of _.values())e.deleteTexture(t);_.clear(),e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null)}}function G(e){for(let s=0;;s++)try{return e(X??=ce())}catch(d){if(X=null,s===2)throw d}}var W,V,M,B,H,F,R,X,J,Q,Z;function ee(){return(ee=K(()=>{ie(),oe(),re(),W=e=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp usampler2D;
const int S = ${e}, N = S * S;
uniform sampler2D src; uniform usampler2D table;
/** The picture's part and its size. */
uniform ivec4 part;
/** Where in the target its blocks begin. */
uniform ivec2 at;
out uvec4 made;
const float FOUR[4] = float[4](0.0, 21.0, 43.0, 64.0);
const float SIX[6] = float[6](0.0, 12.0, 25.0, 39.0, 52.0, 64.0);
${e===6?"const float BACK[54] = float[54]("+ue.flatMap(s=>s.back.flat()).map(s=>s.toFixed(5)).join(", ")+");":""}
vec4 px[N];
uint word[4];
uint pen;
int scale, side, steps;
bool split;
uvec2 point[36];
vec2 share[N];
struct Ends { vec4 a; vec4 b; };
Ends best; float least; int won; uvec2 bestPoint[36];

uint code(uint v) { return texelFetch(table, ivec2(int(v), scale), 0).r; }
float value(uint c) { return float(texelFetch(table, ivec2(int(c), 4 + scale), 0).r); }
vec4 snap(vec4 v) { uvec4 u = uvec4(clamp(floor(v + 0.5), 0.0, 255.0)); return vec4(value(code(u.x)), value(code(u.y)), value(code(u.z)), value(code(u.w))); }
void put(uint v, uint n) {
  uint at = pen >> 5, by = pen & 31u;
  word[at] |= v << by;
  if (by + n > 32u) word[at + 1u] |= v >> (32u - by);
  pen += n;
}
void putThrees(uint c[5], int n, uint bits) {
  uint low = (1u << bits) - 1u, all = 0u, k = 1u;
  for (int j = 0; j < n; j++) { all += (c[j] >> bits) * k; k *= 3u; }
  uint t = texelFetch(table, ivec2(int(all), 8), 0).r;
  for (int j = 0; j < n; j++) { uint most = j == 2 || j == 4 ? 1u : 2u; put(c[j] & low, bits); put(t & ((1u << most) - 1u), most); t >>= most; }
}
void putEnds(vec4 a, vec4 b, bool bare) {
  uvec4 u = uvec4(a + 0.5), v = uvec4(b + 0.5);
  uint c[8] = uint[8](code(u.x), code(v.x), code(u.y), code(v.y), code(u.z), code(v.z), code(u.w), code(v.w));
  if (scale == 3) {
    for (int i = 0; i < 6; i += 3) {
      uint q = texelFetch(table, ivec2(int((c[i] >> 4) + 5u * (c[i + 1] >> 4) + 25u * (c[i + 2] >> 4)), 9), 0).r;
      put(c[i] & 15u, 4u); put(q & 7u, 3u); put(c[i + 1] & 15u, 4u); put((q >> 3) & 3u, 2u); put(c[i + 2] & 15u, 4u); put(q >> 5, 2u);
    }
    return;
  }
  uint bits = scale == 0 ? 3u : scale == 1 ? 4u : 6u;
  putThrees(uint[5](c[0], c[1], c[2], c[3], c[4]), 5, bits);
  putThrees(uint[5](c[5], c[6], c[7], 0u, 0u), bare ? 1 : 3, bits);
}
Ends spread(vec4 mask) {
  vec4 mean = vec4(0.0), low = vec4(255.0), high = vec4(0.0);
  for (int i = 0; i < N; i++) { vec4 c = px[i] * mask; mean += c / float(N); low = min(low, c); high = max(high, c); }
  mat4 m = mat4(0.0);
  for (int i = 0; i < N; i++) { vec4 d = px[i] * mask - mean; m += outerProduct(d, d); }
  vec4 spans = high - low, way = m[0];
  if (spans.y >= max(spans.x, max(spans.z, spans.w))) way = m[1]; else if (spans.z >= max(spans.x, spans.w)) way = m[2]; else if (spans.w > spans.x) way = m[3];
  for (int i = 0; i < 6; i++) { vec4 w = m * way; float l = max(max(abs(w.x), abs(w.y)), max(abs(w.z), abs(w.w))); if (l < 1e-3) break; way = w / l; }
  way /= max(length(way), 1e-6);
  float near = 1e6, far = -1e6;
  for (int i = 0; i < N; i++) { float t = dot(px[i] * mask - mean, way); near = min(near, t); far = max(far, t); }
  return Ends(mean + way * near, mean + way * far);
}
float one(uint s) { if (steps == 8) return float(s) * 9.0 + (s > 3u ? 1.0 : 0.0); return steps == 6 ? SIX[s] : FOUR[s]; }
vec2 worth(uvec2 p) { return vec2(one(p.x), one(p.y)); }
uvec2 nearest(vec2 v) { float most = float(steps - 1); return uvec2(clamp(floor(v * most + 0.5), 0.0, most)); }
void choose(Ends e) {
  vec4 d = e.b - e.a; vec2 k = split ? vec2(dot(d.rgb, d.rgb), d.a * d.a) : vec2(dot(d, d));
  k = 1.0 / max(k, vec2(1e-6));
  vec2 ideal[N];
  for (int i = 0; i < N; i++) { vec4 c = (px[i] - e.a) * d; float s = c.r + c.g + c.b; ideal[i] = clamp((split ? vec2(s, c.a) : vec2(s + c.a)) * k, 0.0, 1.0); }
  if (side == S) { for (int i = 0; i < N; i++) { point[i] = nearest(ideal[i]); share[i] = worth(point[i]) / 64.0; } return; }
${e===6?`  int o = side == 4 ? 0 : 4; vec2 rows[30];
  for (int y = 0; y < 6; y++) for (int x = 0; x < side; x++) { vec2 s = vec2(0.0); for (int i = 0; i < 6; i++) s += ideal[y * 6 + i] * BACK[(o + x) * 6 + i]; rows[y * side + x] = s; }
  for (int y = 0; y < side; y++) for (int x = 0; x < side; x++) { vec2 s = vec2(0.0); for (int i = 0; i < 6; i++) s += rows[i * side + x] * BACK[(o + y) * 6 + i]; point[y * side + x] = nearest(s); }
  for (int y = 0; y < 6; y++) for (int x = 0; x < 6; x++) {
    int gx = (205 * x * (side - 1) + 32) >> 6, gy = (205 * y * (side - 1) + 32) >> 6, fx = gx & 15, fy = gy & 15, p = (gy >> 4) * side + (gx >> 4), both = (fx * fy + 8) >> 4;
    vec2 s = vec2(8.0) + worth(point[p]) * float(16 + both - fx - fy);
    if (fx > both) s += worth(point[p + 1]) * float(fx - both);
    if (fy > both) s += worth(point[p + side]) * float(fy - both);
    if (both > 0) s += worth(point[p + side + 1]) * float(both);
    share[y * 6 + x] = floor(s / 16.0) / 64.0;
  }`:""}
}
float miss(Ends e) {
  vec4 d = e.b - e.a; float sum = 0.0;
  for (int i = 0; i < N; i++) { vec2 s = share[i]; vec4 c = px[i] - e.a - d * (split ? s.xxxy : s.xxxx); sum += dot(c, c); }
  return sum;
}
Ends suited(Ends old) {
  vec2 aa = vec2(0.0), ab = vec2(0.0), bb = vec2(0.0); vec4 ta = vec4(0.0), tb = vec4(0.0);
  for (int i = 0; i < N; i++) { vec2 s = split ? share[i] : share[i].xx, r = 1.0 - s; aa += r * r; ab += r * s; bb += s * s; ta += px[i] * r.xxxy; tb += px[i] * s.xxxy; }
  vec2 det = aa * bb - ab * ab; bvec2 known = greaterThan(abs(det), vec2(1e-2)); vec2 by = mix(vec2(1.0), det, known);
  return Ends(mix(old.a, (ta * bb.xxxy - tb * ab.xxxy) / by.xxxy, known.xxxy), mix(old.b, (tb * aa.xxxy - ta * ab.xxxy) / by.xxxy, known.xxxy));
}
void take(int way, bool bare) {
${e===6?`  side = 6 - way; steps = way == 1 ? 6 : 4; split = way == 2;
  scale = bare ? (way == 0 ? 3 : way == 1 ? 2 : 1) : (way == 0 ? 0 : 1);`:"  side = 4; split = way == 2; steps = split ? 4 : 8; scale = split ? 1 : 2;"}
}
void main() {
  ivec2 block = (ivec2(gl_FragCoord.xy) - at) * S;
  float low = 255.0, high = 0.0;
  for (int i = 0; i < N; i++) {
    px[i] = floor(texelFetch(src, part.xy + min(block + ivec2(i % S, i / S), part.zw - 1), 0) * 255.0 + 0.5); low = min(low, px[i].a); high = max(high, px[i].a);
  }
  bool bare = ${e===6?"low > 254.5":"false"}, cut = high - low > 4.0;
  // The line of all four values, and that of colour alone.
  Ends line[2];
  for (int k = 0; k < 2; k++) if (k == 0 || cut) line[k] = spread(k == 0 ? vec4(1.0) : vec4(1.0, 1.0, 1.0, 0.0));
  line[1] = Ends(vec4(line[1].a.rgb, low), vec4(line[1].b.rgb, high));
  least = 1e12;
  // All in one loop, three rounds for each way: said once, or browsers take seconds to make a shader of it.
  Ends e; bool over = false;
  for (int t = 0; t < 9; t++) {
    int way = t / 3;
    if (t == way * 3) { over = ${e===6?"way == 2 && !cut":"way == 1 || (way == 2 && !cut)"}; take(way, bare); e = line[way == 2 ? 1 : 0]; }
    if (over) continue;
    choose(e);
    e = suited(e);
    Ends s = Ends(snap(e.a), snap(e.b)); float m = miss(s);
    if (m < least) { best = s; least = m; won = way; bestPoint = point; } else if (t > way * 3) over = true;
  }
  int way = won; take(way, bare);
  vec4 a = best.a, b = best.b; bool turned = dot(b.rgb, vec3(1.0)) < dot(a.rgb, vec3(1.0));
  if (turned) { a = best.b; b = best.a; }
  word = uint[4](0u, 0u, 0u, 0u); pen = 0u;
  put(way == 2 ? 0x442u : ${e===6?"way == 1 ? 0xe3u : 0x108u":"0x53u"}, 11u); put(0u, 2u); put(bare ? 8u : 12u, 4u);
  putEnds(a, b, bare);
  if (split) word[1] |= 3u << 30;
  uint first[4] = word; uint last = uint(steps - 1);
  word = uint[4](0u, 0u, 0u, 0u); pen = 0u;
  if (way == 1) {
    for (int i = 0; i < 25; i += 5) {
      uint c[5];
      for (int j = 0; j < 5; j++) { uint s = bestPoint[i + j].x; c[j] = (0x135420u >> ((turned ? last - s : s) * 4u)) & 15u; }
      putThrees(c, 5, 1u);
    }
  } else for (int i = 0; i < side * side; i++) { uvec2 s = bestPoint[i]; if (turned) s = uvec2(last) - s; put(s.x, steps == 8 ? 3u : 2u); if (split) put(s.y, 2u); }
  // The steps lie in the block from its other end, the last bit first.
  uvec4 all;
  for (int i = 0; i < 4; i++) {
    uint v = word[3 - i];
    v = ((v >> 1) & 0x55555555u) | ((v & 0x55555555u) << 1); v = ((v >> 2) & 0x33333333u) | ((v & 0x33333333u) << 2); v = ((v >> 4) & 0x0f0f0f0fu) | ((v & 0x0f0f0f0fu) << 4); v = ((v >> 8) & 0x00ff00ffu) | ((v & 0x00ff00ffu) << 8);
    all[i] = first[i] | (v >> 16) | (v << 16);
  }
  made = all;
}`,V=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`,M=`#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D src; uniform ivec4 part; uniform bool light; out vec4 made;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) * 2, last = part.zw - 1;
  vec4 a = texelFetch(src, part.xy + min(p, last), 0), b = texelFetch(src, part.xy + min(p + ivec2(1, 0), last), 0), c = texelFetch(src, part.xy + min(p + ivec2(0, 1), last), 0), d = texelFetch(src, part.xy + min(p + ivec2(1, 1), last), 0);
  made = (a + b + c + d) * 0.25;
  if (light) made.rgb = sqrt((a.rgb * a.rgb + b.rgb * b.rgb + c.rgb * c.rgb + d.rgb * d.rgb) * 0.25);
}`,B=64,H=256,F=1024,R=(e,s)=>Math.ceil(e/s),X=null,J=e=>G(s=>s.squares(e)),Q=()=>G(e=>e.ready()),Z=(...e)=>G(s=>s.picture(...e))}))()}var N;function te(){return(te=K(()=>{ee(),N=self.postMessage,self.onmessage=({data:e})=>{let{id:s}=e;try{if("ready"in e){Q(),N({id:s});return}if("squares"in e){let m=J(e.squares);N({id:s,blocks:m},m.flat().map(h=>h.buffer));return}let d=Z(e.picture,e.layers,e.side,e.light);e.picture instanceof ImageBitmap&&e.picture.close(),N({id:s,levels:d},d.map(m=>m.data.buffer))}catch(d){N({id:s,error:String(d)})}},typeof WorkerGlobalScope<"u"&&self.name.startsWith("~")&&self.postMessage("\0here")}))()}te();
