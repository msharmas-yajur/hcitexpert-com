import * as THREE from 'three';

const NOISE = /* glsl */`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.03+7.)*.28+vn(p*4.1+3.)*.17;}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
vec2 vor(vec3 p){vec3 b=floor(p),f=fract(p);float a=9.,c=9.;
 for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=vec3(i,j,k);vec3 r=g+h33(b+g)-f;float d=dot(r,r);if(d<a){c=a;a=d;}else if(d<c)c=d;}
 return vec2(sqrt(a),sqrt(c));}
float veins(vec3 p){float n=abs(fbm(p)-.5);float m=abs(fbm(p*2.3+11.)-.5);return max(1.-smoothstep(.0,.022,n),.6*(1.-smoothstep(.0,.03,m)));}
`;
// Each pattern sets: float hgt (relief) and edits vec3 base (colour). p is in centimetres around the organ centre.
const PATTERNS = {
  muscle: `vec3 q=vec3(dot(p,vec3(.62,.70,-.35)),dot(p,vec3(-.72,.68,.10)),dot(p,vec3(.30,.18,.94)));
    float wob=fbm(p*.7)*2.2; float f=vn(vec3(q.x*.8+wob,q.y*8.+wob*2.5,q.z*3.)); float f2=vn(vec3(q.x*1.4,q.y*19.,q.z*7.));
    hgt=f*.7+f2*.3; base=mix(base*.62,base*1.22,hgt);
    float fat=smoothstep(.60,.74,fbm(p*.55+4.))*smoothstep(-1.5,3.5,p.y); base=mix(base,vec3(.86,.62,.34),fat*.55); hgt=mix(hgt,fbm(p*3.),fat*.5);
    base=mix(base,vec3(.36,.02,.05),veins(p*.55+2.)*.35); rough=.36;`,
  liver: `float m=fbm(p*.45); hgt=vn(p*9.)*.10+m*.15; base=mix(base*.82,base*1.12,m); base=mix(base,base*.72,veins(p*.32)*.35); rough=.2;`,
  lobule: `vec2 v=vor(p*2.6+vn(p*2.)*.6); vec2 w=vor(p*6.5); float e=v.y-v.x; hgt=smoothstep(0.,.42,e)*.8+smoothstep(0.,.35,w.y-w.x)*.28;
    base=mix(base*.52,base*1.12,smoothstep(0.,.36,e)); base=mix(base,base*1.12,w.x*.4); base=mix(base,vec3(.62,.13,.10),veins(p*.6)*.4); rough=.42;`,
  lung: `vec2 v=vor(p*1.25+fbm(p)*.7); float e=smoothstep(0.,.13,v.y-v.x); vec2 w=vor(p*5.); hgt=e*.3+w.x*.35; base=mix(base*.68,base,e); base=mix(base,base*.84,w.x*.5); base=mix(base,vec3(.55,.12,.16),veins(p*.4)*.4); rough=.5;`,
  kidney: `float m=fbm(p*1.1); hgt=vn(p*11.)*.16+m*.2; base=mix(base*.8,base*1.15,m); base=mix(base,vec3(.42,.03,.04),veins(p*.75)*.55); rough=.26;`,
  spleen: `float m=fbm(p*1.6); hgt=vn(p*10.)*.25+m*.3; base=mix(base*.7,base*1.2,m); base=mix(base,base*.6,veins(p*.6)*.4); rough=.3;`,
  gut: `float m=fbm(p*1.3); hgt=m*.5+vn(p*7.)*.2; base=mix(base*.8,base*1.1,m); base=mix(base,vec3(.68,.14,.14),veins(p*.7)*.6); rough=.34;`,
  brain: `float m=fbm(p*1.2); hgt=vn(p*8.)*.2; base=mix(base*.8,base*1.08,m); base=mix(base,vec3(.6,.12,.14),veins(p*.6)*.5); rough=.45;`,
  bone: `float m=fbm(p*1.4); hgt=vn(p*14.)*.3+m*.4; base=mix(base*.8,base*1.08,m); rough=.62;`,
  marrow: `vec2 v=vor(p*3.4); hgt=(v.y-v.x)*.6; float m=fbm(p*1.1); base=mix(vec3(.93,.80,.66),vec3(.86,.22,.17),smoothstep(.34,.62,m+.18*(1.-v.x))); base*=.72+.4*smoothstep(0.,.3,v.y-v.x); rough=.5;`,
  thyroid: `vec2 v=vor(p*5.); hgt=smoothstep(0.,.5,v.y-v.x)*.3; base=mix(base*.84,base*1.08,smoothstep(0.,.35,v.y-v.x)); base=mix(base,vec3(.5,.03,.05),veins(p*1.4)*.6); rough=.33;`,
  plain: `hgt=0.; rough=.4;`,
};

// Adds light. The canvas is opaque (see backdrop), because some browsers drop light that is added over an empty, see-through canvas.
export const ADD = { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };

// The dark blue page background, drawn inside the canvas. Matches .ba-stage in app.css.
export function backdrop() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { uMid: { value: new THREE.Vector2(.5, .52) } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader: `varying vec2 u; uniform vec2 uMid; void main(){ float r=length((u-uMid)/vec2(.7,.75)); vec3 a=vec3(16.,48.,99.)/255., b=vec3(10.,28.,66.)/255., c=vec3(5.,11.,31.)/255.;
      vec3 k=r<.45?mix(a,b,r/.45):mix(b,c,min(1.,(r-.45)/.55)); k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.; gl_FragColor=vec4(k,1.); }`,
  }));
  m.frustumCulled = false; m.renderOrder = -100; return m;
}

export const shared = { uTime: { value: 0 }, uScan: { value: 1 }, uScanOn: { value: 1 }, uHeart: { value: new THREE.Vector3() } };

export function organMaterial(color, pattern, { relief = 1, coat = .35 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: .4, clearcoat: coat, clearcoatRoughness: .28, transparent: true, opacity: 1, side: THREE.FrontSide });
  m.userData.glow = { value: 0 }; m.userData.warn = { value: 0 };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uGlow: m.userData.glow, uWarn: m.userData.warn, uRelief: { value: relief } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position*100.;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vP; vec3 vFlatN; uniform float uGlow; uniform float uWarn; uniform float uRelief;' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat hgt=0.; float rough=.4; {vec3 p=vP; vec3 base=diffuseColor.rgb; ${PATTERNS[pattern]} diffuseColor.rgb=base;}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rough;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1);
          float px=length(fwidth(vP)); float k=.0011*uRelief*(1.-smoothstep(.03,.16,px)); vec3 smoothN=normal; float hx=clamp(dFdx(hgt),-.35,.35)*k, hy=clamp(dFdy(hgt),-.35,.35)*k;
          normal=normalize(abs(det)*normal-sign(det)*(hx*r1+hy*r2)); float edge=abs(dot(normalize(vViewPosition),smoothN)); normal=normalize(mix(smoothN,normal,smoothstep(.05,.45,edge))); vFlatN=smoothN; }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { float fr=pow(1.-clamp(abs(dot(normalize(vViewPosition),vFlatN)),0.,1.),3.); totalEmissiveRadiance+=vec3(.16,.62,.78)*fr*(.22+.5*uGlow)*(1.-min(1.,uWarn))+vec3(1.,.42,.06)*uWarn*(.30+1.5*fr); }`);
  };
  m.customProgramCacheKey = () => 'organ-' + pattern;
  return m;
}

// Vessels: glowing pulses travel out from the heart in arteries and back in veins.
export function vesselMaterial(color, glow, dir) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: .35, transparent: true, opacity: 1 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uFlow: { value: new THREE.Color(glow) }, uDir: { value: dir } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform vec3 uFlow; uniform vec3 uHeart; uniform float uTime; uniform float uDir;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { float d=distance(vW,uHeart); float w=.5+.5*sin(d*34.-uTime*5.2*uDir); totalEmissiveRadiance+=uFlow*(.22+1.5*pow(w,9.)); }`);
  };
  m.customProgramCacheKey = () => 'vessel';
  return m;
}

// ghost: the second set of limbs, which fades out towards the trunk
export function skinMaterial(ghost) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide, ...ADD,
    uniforms: { ...shared, uOpacity: { value: 1 } }, defines: ghost ? { GHOST: 1 } : {},
    vertexShader: `varying vec3 vN,vV,vW; varying float vF;
#ifdef GHOST
attribute float fade;
#endif
void main(){vF=1.;
#ifdef GHOST
vF=fade;
#endif
vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 v=viewMatrix*w;vV=-v.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `varying vec3 vN,vV,vW; varying float vF; uniform float uOpacity,uScan,uScanOn,uTime;
      void main(){ float nv=clamp(dot(normalize(vN),normalize(vV)),0.,1.); float f=pow(1.-nv,2.1);
        float band=exp(-pow((vW.y-uScan)*26.,2.))*uScanOn; float line=.5+.5*sin(vW.y*520.);
        vec3 c=mix(vec3(.10,.36,.62),vec3(.42,.90,1.),f); float a=.10+f*.66+band*(.25+.18*line);
        gl_FragColor=vec4(c*a*uOpacity*vF,1.); }`,
  });
}
