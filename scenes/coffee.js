import * as T from "./three.module.min.js";

import { createPour } from "./pour.js";
const PI = Math.PI;
const smooth = (v, a, b) => T.MathUtils.smoothstep(v, a, b);
function paint(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"));
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

// A warm studio with tall window reflections and a strip light on the rim.
function studioLight() {
  const env = paint(1024, 512, (c) => {
    const gradient = c.createLinearGradient(0, 0, 0, 512);
    for (const [pos, tone] of [
      [0, "#ffefd7"],
      [0.31, "#bd947e"],
      [0.5, "#533d33"],
      [0.65, "#774c3a"],
      [1, "#e9aa78"],
    ])
      gradient.addColorStop(pos, tone);
    c.fillStyle = gradient;
    c.fillRect(0, 0, 1024, 512);
    c.fillStyle = "#fff9ef";
    for (const x of [55, 109, 163, 610, 664, 718]) c.fillRect(x, 60, 47, 215);
    c.fillRect(430, 40, 17, 240);
    c.fillRect(850, 130, 124, 36);
  });
  env.mapping = T.EquirectangularReflectionMapping;
  return env;
}
function transfer() {
  const badge = paint(1024, 512, () => {});
  const img = new Image();
  img.onload = () => {
    const c = badge.image.getContext("2d");
    c.beginPath();
    c.arc(512, 256, 249, 0, PI * 2);
    c.fillStyle = "#d3a657";
    c.fill();
    c.beginPath();
    c.arc(512, 256, 241, 0, PI * 2);
    c.fillStyle = "#fff";
    c.fill();
    c.clip();
    c.drawImage(img, 321, 65, 382, 382);
    badge.needsUpdate = true;
  };
  img.src = "/assets/teera.jpg";
  return badge;
}
function ceramicGrain() {
  const texture = paint(512, 512, (c) => {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 3700; i++) {
      c.fillStyle = "rgba(32,12,4," + Math.random() * 0.33 + ")";
      c.beginPath();
      c.arc(
        Math.random() * 512,
        Math.random() * 512,
        Math.random() * 1.3,
        0,
        2 * PI,
      );
      c.fill();
    }
  });
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(3, 1);
  return texture;
}
function beanShape() {
  // Two uneven lobes with a curved crease across the roasted seed.
  const g = new T.SphereGeometry(1, 32, 20),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const crease = Math.exp(
      -Math.pow((x + 0.115 * Math.sin(y * 3.6)) / 0.098, 2),
    );
    p.setXYZ(
      i,
      0.69 * x * (1 - 0.12 * y),
      y,
      z * 0.53 -
        (z > 0 ? 0.36 : 0.03) * crease * (1 - y * y) +
        0.025 * Math.sin(8 * x + 3 * y),
    );
  }
  g.computeVertexNormals();
  return g;
}
export function createStudio(host, blends, initial, reduced) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const canvas = renderer.domElement;
  canvas.setAttribute(
    "aria-label",
    "3D cup. Drag horizontally or use left and right arrows to turn.",
  );
  canvas.tabIndex = 0;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.1, 60);
  scene.environment = studioLight();
  const lamp = (x, y, z, power, color) => {
    const light = new T.DirectionalLight(color, power);
    light.position.set(x, y, z);
    scene.add(light);
  };
  lamp(-4, 6, 3, 2.18, 0xffeddb);
  lamp(4, 3, -4, 2.5, 0xffdfae);
  lamp(1, 1, 5, 0.94, 0xfff8ee);
  scene.add(new T.HemisphereLight(0xfff6e5, 0xffbc91, 0.63));
  const group = (parent) => {
    const g = new T.Group();
    parent.add(g);
    return g;
  };
  const rig = group(scene),
    mug = group(rig),
    saucer = group(rig);
  function mesh(parent, geo, mat) {
    const m = new T.Mesh(geo, mat);
    parent.add(m);
    return m;
  }
  function lathe(parent, profile, mat) {
    const line = new T.SplineCurve(
      profile.map(([r, h]) => new T.Vector2(r, h)),
    );
    return mesh(
      parent,
      new T.LatheGeometry(line.getPoints(profile.length * 4), 112),
      mat,
    );
  }
  const grain = ceramicGrain();
  const glaze = new T.MeshStandardMaterial({
    color: blends[initial].tone,
    map: grain,
    bumpMap: grain,
    bumpScale: 0.002,
    roughness: 0.16,
    metalness: 0.21,
    envMapIntensity: 1.19,
  });
  const ivory = new T.MeshStandardMaterial({
    color: 0xffebc8,
    roughness: 0.26,
    envMapIntensity: 0.55,
  });
  const brass = new T.MeshStandardMaterial({
    color: 0xffbd55,
    metalness: 0.88,
    roughness: 0.19,
    envMapIntensity: 1.75,
  });
  const band = (parent, r, y, thickness, material = brass) => {
    const m = mesh(
      parent,
      new T.TorusGeometry(r, thickness, 10, 112),
      material,
    );
    m.rotation.x = PI / 2;
    m.position.y = y;
    return m;
  };
  const bowl = lathe(
    mug,
    [
      [0.001, -0.86],
      [0.57, -0.86],
      [0.64, -0.83],
      [0.66, -0.72],
      [0.88, -0.56],
      [1.08, -0.3],
      [1.22, 0.03],
      [1.29, 0.42],
      [1.31, 0.79],
      [1.3, 0.845],
    ],
    glaze,
  );
  const inside = lathe(
    mug,
    [
      [1.3, 0.845],
      [1.27, 0.87],
      [1.224, 0.845],
      [1.21, 0.76],
      [1.16, 0.2],
      [0.92, -0.35],
      [0.001, -0.65],
    ],
    ivory,
  );
  band(mug, 1.306, 0.81, 0.018);
  band(mug, 1.306, 0.747, 0.007);
  band(mug, 0.65, -0.766, 0.016);
  const path = new T.CatmullRomCurve3(
    [
      [1.24, 0.54],
      [1.65, 0.65],
      [1.92, 0.48],
      [1.9, 0.13],
      [1.68, -0.15],
      [1.34, -0.31],
      [1.05, -0.32],
    ].map((v) => new T.Vector3(...v, 0)),
  );
  mesh(mug, new T.TubeGeometry(path, 64, 0.119, 20, false), glaze);
  const stripe = path
    .getPoints(64)
    .map((v) => v.add(new T.Vector3(0, 0, 0.117)));
  mesh(
    mug,
    new T.TubeGeometry(new T.CatmullRomCurve3(stripe), 64, 0.012, 8, false),
    brass,
  );
  // Conform the foil lettering to the changing radius of the bowl.
  const labelGeo = bowl.geometry.clone();
  const { position: pos, uv } = labelGeo.attributes;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      h = pos.getY(i),
      z = pos.getZ(i);
    uv.setXY(i, 0.5 + Math.atan2(x, z) / 1.75, 0.5 + (h - 0.26) / 1.05);
  }
  // Reuse the actual curved ceramic mesh, with a depth bias for the printed foil.
  mesh(
    mug,
    labelGeo,
    new T.MeshBasicMaterial({
      map: transfer(),
      transparent: true,
      depthWrite: false,
      alphaTest: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }),
  );
  const liquid = group(scene);
  const pour = createPour(liquid, inside, initial, () => {
    host.classList.add("ready");
    wake();
  });
  lathe(
    saucer,
    [
      [0.001, -1.04],
      [0.78, -1.04],
      [1.25, -0.997],
      [1.86, -0.86],
      [2.13, -0.695],
      [2.14, -0.655],
      [2.09, -0.632],
      [1.87, -0.7],
      [1.26, -0.842],
      [0.86, -0.908],
      [0.001, -0.922],
    ],
    glaze,
  );
  band(saucer, 2.121, -0.65, 0.021);
  band(saucer, 1.98, -0.658, 0.009);
  band(saucer, 0.83, -0.898, 0.011);
  const shade = paint(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#1e0d05");
    g.addColorStop(0.47, "#291003a8");
    g.addColorStop(1, "#35150200");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  function shadow(parent, w, y) {
    const sh = mesh(
      parent,
      new T.PlaneGeometry(w, w),
      new T.MeshBasicMaterial({
        map: shade,
        transparent: true,
        depthWrite: false,
      }),
    );
    sh.rotation.x = -PI / 2;
    sh.position.y = y;
    return sh;
  }
  const contact = shadow(saucer, 2.98, -0.81),
    floor = shadow(scene, 5.9, -1.32);
  floor.scale.y = 0.67;
  const bean = beanShape(),
    roast = new T.MeshStandardMaterial({
      color: 0x552513,
      map: grain,
      bumpMap: grain,
      bumpScale: 0.014,
      roughness: 0.42,
    });
  const beans = Array.from({ length: 24 }, (_, i) => {
    const b = mesh(scene, bean, roast);
    b.scale.setScalar(0.115 + 0.085 * (0.5 + 0.5 * Math.sin(i * 72)));
    return b;
  });
  // Translucent steam plumes use moving sine curves, with a soft fade at each end.
  const vapor = Array.from({ length: 3 }, (_, i) => {
    const mat = new T.ShaderMaterial({
      uniforms: { clock: { value: 0 }, alpha: { value: 1 } },
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;uniform float clock,alpha;
 void main(){float y=v.y;float x=v.x-.5+.14*sin(y*7.-clock)+.1*sin(y*12.-clock*1.43);
 float a=exp(-x*x/(.001+.032*y))*sin(3.14159*pow(y,.63))*(1.-y);
 gl_FragColor=vec4(1.,.98,.88,alpha*a*.44);}`,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    });
    const w = mesh(scene, new T.PlaneGeometry(0.91, 1.67), mat);
    w.position.set((i - 1) * 0.33, 1.55, (i - 1) * 0.08);
    return w;
  });
  let goal = initial,
    spin = 0,
    drag = null,
    angle = 0,
    visible = false,
    request = 0,
    prev = 0,
    elapsed = 0,
    progress = 0;
  const section = host.closest("section"),
    targetColor = new T.Color(blends[initial].tone);
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.75, Math.sqrt(1300000 / (w * h))),
    );
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wake();
  }
  function wake() {
    if (visible && !request) request = requestAnimationFrame(draw);
  }
  function draw(t) {
    request = 0;
    if (!visible) return;
    const dt = Math.min(0.08, (t - prev) / 1000);
    prev = t;
    if (!reduced.matches) elapsed += dt;
    const mix = reduced.matches ? 1 : 1 - Math.exp(-dt * 10);
    const rect = section.getBoundingClientRect();
    const target = reduced.matches
      ? 1
      : T.MathUtils.clamp(
          -rect.top /
            Math.max(1, rect.height - section.firstElementChild.clientHeight),
          0,
          1,
        );
    progress += (target - progress) * mix;
    const p = progress;
    const lift = smooth(p, 0.08, 0.56),
      finish = smooth(p, 0.78, 1);
    angle += (spin - angle) * mix;
    glaze.color.lerp(targetColor, reduced.matches ? 1 : 1 - Math.exp(-dt * 4));
    rig.rotation.y =
      angle -
      0.13 +
      0.28 * Math.sin(p * PI * 2) +
      0.045 * Math.sin(elapsed * 0.75);
    rig.position.y = 0.025 * Math.sin(elapsed * 1.45) + 0.1 * lift;
    liquid.position.y = rig.position.y;
    liquid.rotation.y = angle * smooth(p, 0.94, 1);
    pour.update(p, elapsed, reduced.matches ? 1 : 1 - Math.exp(-dt * 4));
    saucer.position.y = -0.65 * lift;
    contact.material.opacity = 0.82 - 0.59 * lift;
    floor.material.opacity = 0.46 * (1 - lift);
    const elevation = 0.445 + 0.42 * lift + 0.43 * smooth(p, 0.48, 0.98);
    const radius =
      (8.1 - 0.65 * lift - 0.96 * finish) * Math.max(1, 1.09 / camera.aspect);
    camera.position.set(
      0,
      Math.sin(elevation) * radius,
      Math.cos(elevation) * radius,
    );
    camera.lookAt(0, 0.02 + 0.53 * lift + 0.06 * finish, 0);
    // Staggered ballistic paths move the beans past the cup at varying depths.
    beans.forEach((bean, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      const seed = (i * 0.61803399) % 1;
      const fall = smooth(p, 0, 0.54);
      const u = fall * 1.75 - 0.7 * seed + (i < 12 ? 0.63 : 0);
      const depth = 0.95 * Math.sin(i * 2.4);
      const scale = (radius - depth) * Math.tan((19 * PI) / 180);
      const x =
        side * (0.58 + 0.33 * ((i * 0.329) % 1) + 0.045 * Math.sin(5 * u + i));
      const y =
        1.28 - 2.95 * u * Math.abs(u) + 0.02 * Math.cos(elapsed * 1.6 + i);
      bean.visible = Math.abs(y) < 1.18;
      bean.position
        .set(
          x * scale * Math.min(camera.aspect * 0.965, 1.27),
          scale * y,
          depth - radius,
        )
        .applyQuaternion(camera.quaternion)
        .add(camera.position);
      bean.rotation.set(
        i + u * 7,
        i * 0.21 + elapsed * 0.18 + u * 9,
        i * 2.2 + u * 3,
      );
      bean.scale.setScalar(
        (0.057 + 0.023 * Math.cos(i * 8)) * scale * Math.min(1, camera.aspect),
      );
    });
    vapor.forEach((m, i) => {
      m.position.y = 1.55 + rig.position.y;
      m.material.uniforms.clock.value = elapsed * 1.6 + i * 3.2;
      m.material.uniforms.alpha.value =
        smooth(p, 0.22, 0.54) * (1 - smooth(p, 0.54, 0.83));
    });
    renderer.render(scene, camera);
    if (!reduced.matches) wake();
  }
  const turn = (delta) => {
    spin += delta;
    wake();
  };
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary) return;
    drag = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag == null || !e.isPrimary) return;
    turn(((e.clientX - drag) * 7) / host.clientWidth);
    drag = e.clientX;
  };
  canvas.onpointerup = canvas.onpointercancel = () => (drag = null);
  canvas.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      turn(e.key === "ArrowLeft" ? -0.65 : 0.65);
    }
  };
  section
    .querySelectorAll(".studio-nav button")
    .forEach((button, i) => (button.onclick = () => turn(i ? 1.04 : -1.04)));
  host.append(canvas);
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(host);
  reduced.addEventListener("change", wake);
  resize();
  return {
    select(i) {
      if (goal !== i) {
        goal = i;
        pour.select(i);
        targetColor.set(blends[i].tone);
        wake();
      }
    },
  };
}
