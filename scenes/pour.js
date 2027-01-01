import * as T from "./three.module.min.js";
function addWeightedColor(out, c, f) {
  out.r += c.r * f;
  out.g += c.g * f;
  out.b += c.b * f;
}

const PI = Math.PI;
const smooth = T.MathUtils.smoothstep;
const sat = (x) => T.MathUtils.clamp(x, 0, 1);

// The surface samples the espresso quadrant separately from the three foam designs.
// Coordinates are local to the cup. Milk unfurls in successive bands from back to front.
const surfaceFragment = `
uniform sampler2D atlas;
uniform vec3 blend;
uniform float clock,flow,art,milk,fill;
uniform vec2 impact;
varying vec2 coord;
void main(){
 vec2 xy=coord-.5;
 float edge=length(xy)*2.;
 float d=distance(coord,impact);
 float wave=sin(86.*d-clock*12.)*exp(-8.*d)*flow;
 vec2 drift=vec2(sin(xy.y*25.+clock*1.2),cos(xy.x*22.-clock))*.009*flow;
 float a=flow*(.55*sin(clock*.78+edge*5.)+1.8*exp(-edge*3.));
 vec2 swirl=mat2(cos(a),-sin(a),sin(a),cos(a))*xy;
 vec2 source=clamp(.5+swirl*.91+drift+.025*wave,0.,1.);
 vec3 crema=texture2D(atlas,vec2(.508,.007)+source*.485).rgb;
 float value=dot(crema,vec3(.32,.58,.1));
 vec3 base=crema*vec3(.79,.58,.40)*blend.x+
    vec3(.84,.39,.109)*(.14+value)*blend.y+
    vec3(.52,.142,.036)*(.06+value)*blend.z;
 vec2 q=clamp(coord+drift*.4+.011*wave,0.,1.)*.485;
 vec3 foam=texture2D(atlas,q+vec2(.007,.508)).rgb*blend.x+
 texture2D(atlas,q+vec2(.007,.508)).rgb*vec3(1.,.89,.69)*blend.y+
 texture2D(atlas,q+vec2(.007,.007)).rgb*blend.z;
 // A moving wake spreads out from the tip of the milk stream.
 float reach=1.-coord.y+.48*abs(xy.x)+.025*sin(55.*xy.y+abs(xy.x)*17.)+.055*(value-.3);
 float mask=1.-smoothstep(-.115,.105,reach-(art*1.46-.14));
 vec3 col=mix(base,foam,mask);
 float ring=exp(-pow(abs(d-.042)*82.,2.));
 col*=1.-.54*flow*exp(-d*38.);
 col+=vec3(.34,.22,.10)*flow*ring+vec3(.095,.08,.05)*wave;
 col=mix(col,vec3(1.,.88,.67),milk*exp(-d*d*340.));
 col*=mix(.44,1.,fill)*(1.-.39*smoothstep(.91,1.,edge));
 col+=vec3(.17,.105,.042)*smoothstep(.987,.998,edge);
 gl_FragColor=vec4(max(col,vec3(0.)),1.);
 #include <colorspace_fragment>
}`;

// A tapered column follows a ballistic arc. Narrowing and travelling ridges
// suggest acceleration and small disturbances from the lip of the pour.
// The lower edge of the tilted jug narrows into a folded V-shaped pouring lip.
function pitcher(parent, cream) {
  const group = new T.Group();
  parent.add(group);
  const steel = new T.MeshStandardMaterial({
    color: 0xcad0cd,
    metalness: 0.92,
    roughness: 0.19,
    envMapIntensity: 1.35,
    side: T.DoubleSide,
  });
  const geometry = new T.BufferGeometry(),
    points = [],
    indices = [];
  const sections = 40,
    sides = 48;
  for (let j = 0; j <= sections; j++) {
    const u = j / sections;
    for (let i = 0; i < sides; i++) {
      const a = (i * 2 * PI) / sides;
      const r = 0.79 - 0.09 * u;
      const lip =
        Math.exp(-Math.pow(Math.min(i, sides - i) / 4, 2)) * Math.exp(-u * 17);
      points.push(
        0.31 + u * 2.9 - 0.31 * lip,
        0.79 - r * Math.cos(a) + 0.45 * u,
        r * Math.sin(a) * (1 - 0.4 * lip),
      );
      const k = j * sides + i,
        b = j * sides + ((i + 1) % sides);
      if (j < sections) indices.push(k, k + sides, b, b, k + sides, b + sides);
    }
  }
  geometry.setIndex(indices);
  geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  geometry.computeVertexNormals();
  group.add(new T.Mesh(geometry, steel));
  const outline = [];
  for (let i = 0; i < sides; i++)
    outline.push(new T.Vector3().fromArray(points, i * 3));
  group.add(
    new T.Mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(outline, true),
        96,
        0.022,
        8,
        true,
      ),
      steel,
    ),
  );
  const face = new T.Mesh(
    new T.CircleGeometry(0.777, 64),
    new T.MeshStandardMaterial({
      color: 0x4e5556,
      metalness: 0.67,
      roughness: 0.4,
      side: T.DoubleSide,
    }),
  );
  face.position.set(0.33, 0.79, 0);
  face.rotation.y = -PI / 2;
  group.add(face);
  const puddle = new T.Mesh(
    new T.CircleGeometry(0.705, 64, PI, PI),
    new T.MeshBasicMaterial({ color: 0xffedce, side: T.DoubleSide }),
  );
  puddle.rotation.y = -PI / 2;
  puddle.position.set(0.302, 0.72, 0);
  group.add(puddle);
  const lip = new T.Mesh(
    new T.TubeGeometry(
      new T.CatmullRomCurve3([
        new T.Vector3(0.31, 0.18, 0),
        new T.Vector3(0.19, 0.075, 0),
        new T.Vector3(0, 0, 0),
      ]),
      12,
      0.079,
      12,
      false,
    ),
    cream,
  );
  group.add(lip);
  group.rotation.y = 0.36;
  return group;
}
function nozzle(parent) {
  const group = new T.Group();
  parent.add(group);
  const metal = new T.MeshStandardMaterial({
    color: 0xe1b572,
    metalness: 0.92,
    roughness: 0.2,
    envMapIntensity: 1.4,
  });
  const dark = new T.MeshStandardMaterial({
    color: 0x172823,
    metalness: 0.48,
    roughness: 0.22,
  });
  for (const [y, r, h, mat] of [
    [0.14, 0.15, 0.28, metal],
    [0.3, 0.22, 0.09, dark],
    [0.38, 0.23, 0.07, metal],
    [0.53, 0.35, 0.24, metal],
    [0.7, 0.42, 0.11, dark],
    [1.22, 0.59, 1, metal],
  ]) {
    const m = new T.Mesh(new T.CylinderGeometry(r, r, h, 48), mat);
    m.position.y = y;
    group.add(m);
  }
  return group;
}

function jet(parent, material, source) {
  const rows = 42,
    sides = 16;
  const geometry = new T.BufferGeometry();
  const pos = new T.BufferAttribute(
    new Float32Array((rows + 1) * sides * 3),
    3,
  ).setUsage(T.DynamicDrawUsage);
  const indices = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < sides; i++) {
      const n = j * sides + i,
        b = j * sides + ((i + 1) % sides);
      indices.push(n, b, n + sides, b, b + sides, n + sides);
    }
  geometry.setAttribute("position", pos);
  geometry.setIndex(indices);
  const tube = new T.Mesh(geometry, material);
  tube.frustumCulled = false;
  parent.add(tube);
  return (x, z, y, width, time, cream) => {
    source.visible = tube.visible = width > 0.001;
    if (!tube.visible) return;
    const strength = sat(width / (cream ? 0.054 : 0.077));
    const reach =
      (cream ? 0.225 : 0.26) +
      Math.pow(1 - strength, 1.7) * (cream ? 0.51 : 0.39);
    for (let j = 0; j <= rows; j++) {
      const t = (j / rows) * reach;
      const r =
        width *
        (1 + 0.64 * t * t + 0.16 * Math.exp(-50 * t)) *
        (1 +
          0.047 * Math.sin(32 * t + time * 19) +
          0.033 * Math.sin(57 * t + time * 31));
      const cx =
        x + (cream ? 2.6 : -0.76) * t + 0.033 * Math.sin(time * 4 + t * 30) * t;
      const cz = z - (cream ? 2.65 : 1.45) * t;
      const cy = y - 0.045 + (5.25 - y) * (1.62 * t - 0.62 * t * t);
      if (j === rows) source.position.set(cx, cy - 0.015, cz);
      for (let i = 0; i < sides; i++) {
        const theta = (i * 2 * Math.PI) / sides;
        pos.setXYZ(
          j * sides + i,
          cx + r * Math.cos(theta),
          cy,
          cz - r * Math.sin(theta),
        );
      }
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  };
}

export function createPour(parent, inside, index, onReady) {
  const blend = new T.Vector3().setComponent(index, 1);
  const target = blend.clone();
  const atlas = new T.TextureLoader().load("/assets/foam.png", onReady);
  atlas.colorSpace = T.SRGBColorSpace;
  const uniforms = {
    atlas: { value: atlas },
    blend: { value: blend },
    impact: { value: new T.Vector2() },
  };
  for (const name of ["clock", "flow", "milk", "art", "fill"])
    uniforms[name] = { value: 0 };
  const surface = new T.Mesh(
    new T.CircleGeometry(1, 128),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 coord;
 void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: surfaceFragment,
    }),
  );
  surface.rotation.x = -Math.PI / 2;
  parent.add(surface);
  const syrup = new T.MeshStandardMaterial({
    roughness: 0.19,
    metalness: 0.04,
    envMapIntensity: 0.38,
  });
  const cream = new T.MeshStandardMaterial({
    color: 0xfff1d1,
    roughness: 0.32,
  });
  const espresso = jet(parent, syrup, nozzle(parent)),
    milk = jet(parent, cream, pitcher(parent, cream));
  const tones = [0x833609, 0x995520, 0x4d1c0d].map((c) => new T.Color(c));
  const ripple = new T.Mesh(new T.TorusGeometry(1, 0.009, 8, 64), syrup);
  ripple.rotation.x = Math.PI / 2;
  parent.add(ripple);
  const drops = Array.from({ length: 14 }, () => {
    const drop = new T.Mesh(new T.SphereGeometry(1, 9, 7), syrup);
    parent.add(drop);
    return drop;
  });
  // Use the inner contour of the pottery to avoid gaps as the drink rises.
  const wall = inside.geometry.parameters.points;
  function radius(y) {
    const i = wall.findIndex((p) => p.y < y);
    const hi = wall[i - 1],
      lo = wall[i];
    return T.MathUtils.lerp(hi.x, lo.x, (hi.y - y) / (hi.y - lo.y));
  }
  return {
    select(i) {
      target.set(0, 0, 0).setComponent(i, 1);
    },
    update(p, time, mix) {
      blend.lerp(target, mix);
      syrup.color.setRGB(0, 0, 0);
      tones.forEach((c, i) =>
        addWeightedColor(syrup.color, c, blend.getComponent(i)),
      );
      const coffee = smooth(p, 0.105, 0.17) * (1 - smooth(p, 0.457, 0.53));
      const white = smooth(p, 0.53, 0.58) * (1 - smooth(p, 0.88, 0.97));
      const art = sat((p - 0.55) / 0.385);
      const fill = 0.68 * smooth(p, 0.13, 0.55) + 0.32 * smooth(p, 0.52, 0.94);
      const y = -0.51 + 1.266 * fill,
        r = radius(y);
      surface.visible = fill > 0.0001;
      surface.scale.setScalar(r + 0.004);
      surface.position.y = y;
      const x =
        white > 0 ? 0.21 * Math.sin(art * 40) * Math.sin(art * Math.PI) : -0.07;
      const z = white > 0 ? -0.68 + 1.37 * art : -0.13;
      uniforms.impact.value.set(0.5 + x / (2 * r), 0.5 - z / (2 * r));
      uniforms.clock.value = time;
      uniforms.flow.value = coffee + white * 0.62;
      uniforms.art.value = art;
      uniforms.milk.value = white;
      uniforms.fill.value = fill;
      espresso(-0.07, -0.13, y, 0.077 * coffee, time, false);
      milk(x, z, y, 0.054 * white, time, true);
      ripple.position.set(x, y + 0.006, z);
      ripple.scale.setScalar(0.078 + 0.014 * Math.sin(time * 15));
      ripple.material = white > 0.15 ? cream : syrup;
      ripple.visible = coffee + white > 0.22;
      drops.forEach((drop, i) => {
        const u = (time * 2.25 + i * 0.618) % 1;
        const a = i * 2.4;
        const dist = 0.075 + u * (0.17 + 0.11 * Math.sin(i * 61));
        const intensity = coffee + 0.38 * white;
        drop.visible = intensity > 0.04;
        drop.material = ripple.material;
        drop.scale.setScalar(0.017 * (1 + 0.43 * Math.sin(i * 9)) * intensity);
        drop.position.set(
          x + dist * Math.cos(a),
          y + u * (1 - u) * (0.44 + 0.21 * Math.sin(i * 4)) * intensity,
          z + dist * Math.sin(a),
        );
      });
    },
  };
}
