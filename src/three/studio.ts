import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/** Soft studio light all around, so metal, stone and glass have something to reflect. */
export function studio(renderer: THREE.WebGLRenderer, scene: THREE.Scene, strength: number) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const target = pmrem.fromScene(room, 0.03);
  scene.environment = target.texture;
  scene.environmentIntensity = strength;
  room.dispose(); pmrem.dispose();
  return target;
}

const NOISE = `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
${typeof window !== "undefined" && window.innerWidth < 1024 ? "float fbm(vec3 p){return n3(p)*.62+n3(p*2.7)*.38;}" : "float fbm(vec3 p){return n3(p)*.5+n3(p*2.1)*.27+n3(p*4.3)*.15+n3(p*8.7)*.08;}"}`;

/** Gives a plain colour the small differences of a real surface. "wood" has grain along the longest side of each part. */
export function surface<M extends THREE.MeshStandardMaterial>(m: M, kind: "wood" | "stone", amount = kind === "wood" ? 0.34 : 0.13, scale = 1): M {
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vP;varying vec3 vAxis;varying float vSeed;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vec3 s_=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vec3 o_=modelMatrix[3].xyz;
        #ifdef USE_INSTANCING
        s_*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));o_=vec3(float(gl_InstanceID)*3.7);
        #endif
        vP=position*s_;float m_=max(s_.x,max(s_.y,s_.z));vAxis=step(vec3(m_-.001),s_);vSeed=fract(float(gl_InstanceID)*.618);`);
    const code = kind === "wood"
      ? `vec3 q_=vP*mix(vec3(9.),vec3(.7),vAxis)*${scale.toFixed(2)}+vSeed*40.;float t_=fbm(q_);float r_=fbm(q_*vec3(2.4)+t_*3.);float d_=mix(t_,smoothstep(.25,.75,r_),.55);`
      : `float d_=fbm(vP*${(2.2 * scale).toFixed(2)}+vSeed*20.)*.6+n3(vP*${(26 * scale).toFixed(2)})*.4;`;
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vP;varying vec3 vAxis;varying float vSeed;${NOISE}`)
      .replace("#include <color_fragment>", `#include <color_fragment>\n${code}\ndiffuseColor.rgb*=1.+(d_-.5)*${(amount * 2).toFixed(3)}+(vSeed-.5)*${(amount * 0.5).toFixed(3)};`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(1.18-d_*.42),.05,1.);`);
  };
  m.customProgramCacheKey = () => `${kind}-${amount}-${scale}`;
  return m;
}

/** Lowers the sharpness step by step when a device cannot keep up, so the movement stays smooth. */
export function pace(renderer: THREE.WebGLRenderer) {
  let [slow, count] = [0, 0];
  return (dt: number) => {
    slow += dt; count++;
    if (count < 24) return;
    const ratio = renderer.getPixelRatio();
    if (slow / count > 0.024 && ratio > 0.8) renderer.setPixelRatio(Math.max(0.8, ratio - 0.25));
    slow = count = 0;
  };
}
