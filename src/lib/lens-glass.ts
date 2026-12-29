/**
 * The glass of the lens, in plain WebGL: the photograph is refracted through a dome, with colour
 * fringes and a reflection at its rim, and racking focus is a real disc blur whose highlights open
 * into circles. It draws only when something moves. Without WebGL the photographs are simply shown.
 */
const VERT = "attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D a,b;
uniform float mixed,blur;
uniform vec2 tilt;
vec2 bend(vec2 p,float k){
  float z=sqrt(max(0.,1.-dot(p,p)*.97));
  vec2 q=p*(.84+k*(1.-z))+tilt*.055*z;
  return (1.-abs(1.-abs(q)))*sign(q)*.5+.5; // past the edge the picture folds back, as a reflection
}
vec3 photo(vec2 uv){
  if(mixed<=0.)return texture2D(a,uv).rgb;
  return mix(texture2D(a,uv).rgb,texture2D(b,uv).rgb,mixed);
}
vec3 through(vec2 p){
  return vec3(photo(bend(p,.205)).r,photo(bend(p,.225)).g,photo(bend(p,.245)).b);
}
void main(){
  float r=length(v);
  if(r>1.){gl_FragColor=vec4(0.);return;}
  vec3 c=vec3(0.);
  if(blur<.002)c=through(v);
  else{
    float total=0.;
    for(int i=0;i<32;i++){
      float f=float(i);
      vec2 d=sqrt((f+.5)/32.)*vec2(cos(f*2.39996),sin(f*2.39996));
      vec3 s=through(v+d*blur);
      float w=1.+9.*pow(dot(s,vec3(.3,.59,.11)),5.);
      c+=s*w;total+=w;
    }
    c/=total;
  }
  vec2 n=v/max(r,.001),l=normalize(vec2(-.55,.7)+tilt*.7);
  c*=1.-.5*smoothstep(.8,1.,r);
  float rim=smoothstep(.86,.95,r)*smoothstep(1.,.965,r);
  c+=rim*(pow(max(dot(n,l),0.),5.)*.75+pow(max(dot(n,-l),0.),9.)*.32);
  c+=smoothstep(.5,0.,length((v-l*.56)*vec2(1.,1.5)))*.09;
  gl_FragColor=vec4(c,1.)*smoothstep(1.,.992,r);
}`;

export type Glass = { draw(images: (HTMLImageElement | null | undefined)[], from: number, to: number, mixed: number, tilt: { x: number; y: number }): boolean; dispose(): void };

export function createGlass(canvas: HTMLCanvasElement): Glass | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { a: at("a"), b: at("b"), mixed: at("mixed"), blur: at("blur"), tilt: at("tilt") };
  gl.uniform1i(u.a, 0);
  gl.uniform1i(u.b, 1);

  const textures = new Map<number, { src: string; texture: WebGLTexture }>();
  function bind(unit: number, i: number, img: HTMLImageElement | null | undefined) {
    if (!img?.complete || !img.naturalWidth) return false;
    let t = textures.get(i);
    gl!.activeTexture(gl!.TEXTURE0 + unit);
    if (t?.src !== img.currentSrc) {
      if (t) gl!.deleteTexture(t.texture);
      t = { src: img.currentSrc, texture: gl!.createTexture()! };
      gl!.bindTexture(gl!.TEXTURE_2D, t.texture);
      try {
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, img);
      } catch {
        return false; // a picture this page may not read
      }
      for (const [k, v] of [
        [gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE],
        [gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE],
        [gl!.TEXTURE_MIN_FILTER, gl!.LINEAR],
      ])
        gl!.texParameteri(gl!.TEXTURE_2D, k, v);
      textures.set(i, t);
    } else gl!.bindTexture(gl!.TEXTURE_2D, t.texture);
    return true;
  }

  return {
    draw(images, from, to, mixed, tilt) {
      if (gl.isContextLost() || !bind(0, from, images[from])) return false;
      if (mixed > 0 && !bind(1, to, images[to])) return false;
      const size = Math.round(Math.min(1100, canvas.clientWidth * Math.min(devicePixelRatio, 2)));
      if (!size) return false;
      if (canvas.width !== size) canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
      gl.uniform1f(u.mixed, mixed);
      gl.uniform1f(u.blur, Math.sin(Math.PI * mixed) * 0.13);
      gl.uniform2f(u.tilt, tilt.x, tilt.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
