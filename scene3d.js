// תל אביב בתלת ממד. קישוט בלבד: אם הקובץ הזה לא נטען, נשאר הציור הרגיל.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, Points, Sprite, Object3D, BufferGeometry, Float32BufferAttribute,
  PlaneGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, CircleGeometry, RingGeometry, BoxGeometry, TubeGeometry, ExtrudeGeometry, CapsuleGeometry,
  Shape, CatmullRomCurve3, Vector2, Vector3, Color, Fog, MeshStandardMaterial, MeshBasicMaterial, PointsMaterial, SpriteMaterial, ShaderMaterial, CanvasTexture,
  DirectionalLight, HemisphereLight, PMREMGenerator, AdditiveBlending, BackSide, DoubleSide, PCFShadowMap, SRGBColorSpace, NeutralToneMapping
} from './lib/three.min.js';

// צבעים לכל שעה. horizon זהה לתחתית השמיים ב-style.css, כדי שהים יתמזג בהם
const LOOKS = {
  day: { top: '#69c6e6', horizon: '#d9f1ee', deep: '#0b7f9c', shallow: '#45cfc9', wall: '#ffffff', glass: '#5fb4d8', sand: '#ffe2ab', land: '#e6e3d2', road: '#cfd6d6', leaf: '#2f9e68', sun: '#fff3d6', sunPower: 3, fill: 1.3, sunAt: [-16, 26, 14], disc: [-36, 19, -90], discColor: '#ffd84d', route: '#ff5a36' },
  dawn: { top: '#8fc7e8', horizon: '#ffe0c2', deep: '#2f7fa6', shallow: '#8fd3d0', wall: '#fff4ec', glass: '#f3b79a', sand: '#ffdcae', land: '#e9d9c8', road: '#d5c8c0', leaf: '#3a9168', sun: '#ffd0a0', sunPower: 2.6, fill: 1.2, sunAt: [22, 14, 8], disc: [-36, 15, -90], discColor: '#ffd98a', route: '#ff5a36' },
  sunset: { top: '#f58a6c', horizon: '#ffd98a', deep: '#6d4a86', shallow: '#f0937f', wall: '#fff6ef', glass: '#6f86b8', sand: '#f7d3a8', land: '#cdb3b4', road: '#a893a6', leaf: '#3f9a78', sun: '#ffd2a6', sunPower: 2.3, fill: 1.25, air: '#e9d6ff', sunAt: [-22, 15, 14], disc: [-36, 13, -90], discColor: '#ff7a4a', route: '#ffffff' },
  night: { top: '#0d1f47', horizon: '#2f4f8a', deep: '#0b1c4a', shallow: '#1f6f9c', wall: '#b9c6f2', glass: '#ffd27a', sand: '#c9b8c8', land: '#5d6796', road: '#454f80', leaf: '#35c79a', sun: '#c3d0ff', sunPower: 1.7, fill: 1.5, sunAt: [-18, 24, 16], disc: [-38, 32, -90], discColor: '#fff2cc', route: '#5ff2e6' }
};
const PIN_COLORS = ['#0ea5ad', '#e2452f', '#3f73e0'];

// מספרים קבועים במקום אקראיים, כדי שהעיר תיראה תמיד אותו דבר
let state = 7;
const random = () => ((state = (state * 16807) % 2147483647) / 2147483647);
const between = (a, b) => a + random() * (b - a);
const coast = (z) => -1.5 + 1.8 * Math.sin(z * .085 + .6) - z * .06;

export function startScene(poster, canvas, sky) {
  const look = LOOKS[sky];
  const night = sky === 'night';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = night ? 1.35 : 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  scene.fog = new Fog(look.horizon, 62, 150);
  const camera = new PerspectiveCamera(30, 1, 1, 900);
  const solid = (color, more) => new MeshStandardMaterial({ color, roughness: .75, ...more });
  const plain = (color, more) => new MeshBasicMaterial({ color, toneMapped: false, ...more });
  const place = (object, x, y, z) => { object.position.set(x, y, z); return object; };
  const shade = (mesh, cast = true) => { mesh.castShadow = cast; mesh.receiveShadow = true; return mesh; };

  /* אור והשתקפויות */
  const sun = new DirectionalLight(look.sun, look.sunPower);
  sun.position.set(...look.sunAt).multiplyScalar(2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -30, near: 1, far: 150 });
  sun.shadow.normalBias = .05;
  sun.target.position.set(10, 0, -14);
  scene.add(sun, sun.target, new HemisphereLight(look.air || look.top, look.sand, look.fill));
  {
    const room = new Scene();
    const paint = document.createElement('canvas');
    paint.width = 4; paint.height = 128;
    const brush = paint.getContext('2d');
    const fade = brush.createLinearGradient(0, 0, 0, 128);
    fade.addColorStop(0, look.top); fade.addColorStop(.5, look.horizon); fade.addColorStop(.52, look.deep); fade.addColorStop(1, look.deep);
    brush.fillStyle = fade; brush.fillRect(0, 0, 4, 128);
    const map = new CanvasTexture(paint);
    map.colorSpace = SRGBColorSpace;
    room.add(new Mesh(new SphereGeometry(10, 24, 16), new MeshBasicMaterial({ map, side: BackSide })));
    const maker = new PMREMGenerator(renderer);
    scene.environment = maker.fromScene(room, .02).texture;
    scene.environmentIntensity = night ? .7 : sky === 'sunset' ? .22 : .4;
    maker.dispose();
  }

  const glowMap = (() => {
    const paint = document.createElement('canvas');
    paint.width = paint.height = 128;
    const brush = paint.getContext('2d');
    const fade = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, '#ffffffff'); fade.addColorStop(.25, '#ffffff77'); fade.addColorStop(1, '#ffffff00');
    brush.fillStyle = fade; brush.fillRect(0, 0, 128, 128);
    return new CanvasTexture(paint);
  })();
  const glow = (color, size, opacity) => {
    const sprite = new Sprite(new SpriteMaterial({ map: glowMap, color, opacity, transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: AdditiveBlending }));
    sprite.scale.setScalar(size);
    return sprite;
  };

  /* שמיים */
  const heaven = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms: { top: { value: new Color(look.top) }, low: { value: new Color(look.horizon) }, line: { value: .5 } }, depthTest: false, depthWrite: false,
    vertexShader: 'varying float y; void main(){ y = position.y * .5 + .5; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: 'uniform vec3 top, low; uniform float line; varying float y; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(0., 1., (y - line) / (1. - line))), 1.);\n#include <colorspace_fragment>\n}'
  }));
  heaven.frustumCulled = false; heaven.renderOrder = -10;
  scene.add(heaven);
  const heavens = new Group();
  const disc = place(new Mesh(new CircleGeometry(night ? 3 : 4.6, 48), plain(look.discColor, { fog: false })), ...look.disc);
  heavens.add(disc, place(glow(look.discColor, night ? 26 : 40, night ? .45 : .32), look.disc[0], look.disc[1], look.disc[2] - 1));
  scene.add(heavens);
  if (night) {
    const spots = Array.from({ length: 170 }, () => [between(-90, 90), between(9, 62), -110]).flat();
    const stars = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(spots, 3));
    scene.add(new Points(stars, new PointsMaterial({ color: '#dfe8ff', size: 1.7, sizeAttenuation: false, fog: false, transparent: true, opacity: .6 })));
  }

  /* הים */
  const color = (value) => new Color(value);
  const sea = new Mesh(new PlaneGeometry(900, 900, 1, 1).rotateX(-Math.PI / 2), new ShaderMaterial({
    uniforms: { time: { value: 0 }, deep: { value: color(look.deep) }, shallow: { value: color(look.shallow) }, horizon: { value: color(look.horizon) }, light: { value: color(look.discColor) }, discX: { value: look.disc[0] }, foam: { value: night ? .45 : .95 } },
    vertexShader: 'varying vec3 p; void main(){ vec4 w = modelMatrix * vec4(position,1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `
      uniform float time, discX, foam; uniform vec3 deep, shallow, horizon, light; varying vec3 p;
      float hash(vec2 v){ return fract(sin(dot(v, vec2(12.9898,78.233))) * 43758.5453); }
      float noise(vec2 v){ vec2 i=floor(v), f=fract(v); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
      void main(){
        float far = length(p - cameraPosition);
        float shore = -1.5 + 1.8*sin(p.z*.085+.6) - p.z*.06 - p.x;
        float detail = 1. - smoothstep(40., 95., far);
        float swell = noise(p.xz*vec2(.35,.9) + vec2(time*.22, time*.35)) * .6 + noise(p.xz*vec2(1.1,2.6) - vec2(time*.4,time*.2)) * .4;
        vec3 c = mix(shallow, deep, smoothstep(0., 13., shore + (swell-.5)*3.));
        c += (swell - .5) * .28 * detail * mix(shallow, vec3(1.), .3);
        float lane = exp(-pow((p.x - mix(cameraPosition.x, discX, clamp((cameraPosition.z-p.z)/135.,0.,1.))) / (1.2 + far*.04), 2.));
        c += light * lane * smoothstep(.56, .82, noise(p.xz*vec2(1.3,4.5) + vec2(time*.5, time*.8))) * .75;
        float roll = shore + (noise(vec2(p.z*.6, time*.25)) - .5) * 1.3 - .35 - sin(time*.7)*.3;
        float line = smoothstep(.22,.0,abs(roll)) + .55*smoothstep(.16,.0,abs(roll-1.25)) + .3*smoothstep(.12,.0,abs(roll-2.5));
        c = mix(c, vec3(1.), clamp(line * foam, 0., 1.));
        c = mix(c, horizon, smoothstep(60., 260., far) * .92);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`
  }));
  sea.position.set(0, 0, -410);
  scene.add(sea);

  /* חוף, טיילת ויבשה */
  const ground = (from, to, height, material) => {
    const points = [], index = [];
    for (let i = 0; i <= 90; i++) {
      const z = 26 - i * 1.4;
      points.push(coast(z) + from, i || from ? height : height, z, Math.max(coast(z) + to, coast(z) + from + .1), height + (from ? 0 : .22), z);
      if (i) { const a = i * 2; index.push(a - 2, a - 1, a, a - 1, a + 1, a); }
    }
    const shape = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points, 3));
    shape.setIndex(index); shape.computeVertexNormals();
    return shade(new Mesh(shape, material), false);
  };
  scene.add(ground(0, 4.6, .02, solid(look.sand, { roughness: 1, side: DoubleSide })), ground(4.4, 5.8, .3, solid(night ? '#5a66a8' : '#ffffff', { side: DoubleSide })), ground(5.7, 130, .27, solid(look.land, { roughness: 1, side: DoubleSide })), ground(6.6, 7.9, .31, solid(look.road, { side: DoubleSide })));

  const city = new Group();
  scene.add(city);

  /* בניינים: שכבות לבנות עם פינות מעוגלות, וביניהן זכוכית */
  const slab = (w, d, r, h) => {
    const s = new Shape(), x = w / 2, y = d / 2;
    s.moveTo(-x + r, -y).lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r).lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y)
      .lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r).lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y);
    return new ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 7 }).rotateX(-Math.PI / 2);
  };
  const kinds = {
    house: slab(1, 1, .28, 1), round: new CylinderGeometry(.5, .5, 1, 40).translate(0, .5, 0), corner: new CylinderGeometry(.6, .6, 1, 3).translate(0, .5, 0)
  };
  const bands = { house: [], round: [], corner: [] }, panes = { house: [], round: [], corner: [] };
  const raise = (kind, x, z, w, d, floors, { tall = .8, turn = 0, twist = 0, taper = 0 } = {}) => {
    for (let i = 0; i <= floors; i++) {
      const size = 1 - taper * i / floors, spin = turn + twist * i;
      bands[kind].push([x, .27 + i * tall, z, w * size, i === floors ? .34 : tall * .4, d * size, spin]);
      if (i < floors) panes[kind].push([x, .27 + (i + .4) * tall, z, w * size * .9, tall * .6, d * size * .9, spin]);
    }
  };
  for (let row = 0; row < 11; row++) {
    for (let column = 0; column < 9; column++) {
      const z = 5 - row * 5.4 + between(-.5, .5), x = coast(z) + 10.6 + column * 4.6 + between(-.4, .4);
      if (((row === 1 || row === 2) && column < 1) || (row === 0 && column < 1) || random() < .1) continue;
      raise('house', x, z, between(2.5, 3.4), between(2.6, 3.5), Math.round(between(2, 4.6) + column * .25), { turn: random() < .5 ? 0 : Math.PI / 2 });
    }
  }
  raise('round', 27, -30, 6, 6, 24, { tall: .84 });
  raise('house', 35, -34, 5.4, 5.4, 21, { tall: .84 });
  raise('corner', 32, -24, 6.4, 6.4, 18, { tall: .84, turn: .5 });
  raise('house', 19, -42, 5, 5, 10, { tall: .84, twist: .055, taper: .25 });
  raise('house', 42, -20, 5, 5, 20, { tall: .84, twist: -.05, taper: .2 });
  raise('round', 13, -60, 5, 5, 13, { tall: .84, taper: .35 });
  raise('house', 24, -66, 5, 5, 12, { tall: .84 });
  raise('house', 8.5, -78, 5.5, 5, 13, { tall: .84, twist: .04 });

  // חלונות: כל קומה מתחלקת לתאים, ובלילה רק חלק מהם דולקים
  const withWindows = (material, round) => {
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 spot; flat varying vec2 seed; flat varying float wide;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nspot = position; seed = fract(instanceMatrix[3].xy * .37 + instanceMatrix[3].z * .11) * 50.; wide = length(instanceMatrix[0].xyz);');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 spot; flat varying vec2 seed; flat varying float wide;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float along = ${round ? 'atan(spot.x, spot.z) * .5' : '(abs(spot.x) > abs(spot.z) ? spot.z + 3. : spot.x)'} * wide * 1.6;
          float cell = floor(along), edge = abs(fract(along) - .5);
          float line = smoothstep(.5 - fwidth(along) - .05, .5, edge);
          float dice = fract(sin(dot(vec2(cell, seed.x + seed.y * 1.7), vec2(12.9898, 78.233))) * 43758.5453);
          ${night ? 'diffuseColor.rgb = dice > .5 ? diffuseColor.rgb * (.55 + dice * .5) : vec3(.022, .05, .2); diffuseColor.rgb *= 1. - line * .8;' : 'diffuseColor.rgb *= (.82 + dice * .3) * (1. - line * .35);'}`);
    };
    return material;
  };

  const model = new Object3D();
  const stamp = (geometry, material, list, tint) => {
    const mesh = shade(new InstancedMesh(geometry, material, list.length));
    list.forEach(([x, y, z, w, h, d, spin], i) => {
      model.position.set(x, y, z); model.rotation.set(0, spin, 0); model.scale.set(w, h, d); model.updateMatrix();
      mesh.setMatrixAt(i, model.matrix);
      if (tint) mesh.setColorAt(i, tint(i));
    });
    city.add(mesh);
  };
  const lit = ['#ffd27a', '#ffc46b', '#ffe6b0', '#8af0ff', '#ff9fd0'].map(color);
  const pane = color(look.glass);
  for (const kind of Object.keys(kinds)) {
    stamp(kinds[kind], solid(look.wall, { roughness: .55 }), bands[kind]);
    stamp(kinds[kind], withWindows(night ? plain('#ffffff') : solid('#ffffff', { roughness: .12, metalness: .45 }), kind !== 'house'), panes[kind],
      () => (night ? lit[Math.floor(random() ** 1.6 * lit.length)] : pane));
  }

  /* מגדל השעון */
  const tower = place(new Group(), coast(-5) + 11.8, .3, -5);
  const stone = solid(night ? '#d9b98a' : '#f2cf9b'), trim = solid(night ? '#b8935f' : '#d9a868'), dial = plain('#fffbe8'), hand = plain('#14305c');
  const box = (w, h, d, y, material) => place(shade(new Mesh(new BoxGeometry(w, h, d), material)), 0, y, 0);
  tower.add(box(3, .5, 3, .25, trim), box(2.3, 4.2, 2.3, 2.6, stone), box(2.7, .3, 2.7, 4.8, trim), box(1.9, 2.4, 1.9, 6.1, stone), box(2.3, .28, 2.3, 7.4, trim), box(1.2, 1.2, 1.2, 8.1, stone));
  tower.add(place(shade(new Mesh(new ConeGeometry(1.15, 1.6, 4).rotateY(Math.PI / 4), trim)), 0, 9.5, 0));
  for (const [x, z, turn] of [[0, .97, 0], [-.97, 0, -Math.PI / 2]]) {
    const face = place(new Group(), x, 6.2, z);
    face.rotation.y = turn;
    const pointer = (length, angle) => { const m = new Mesh(new BoxGeometry(.09, length, .02).translate(0, length / 2, 0), hand); m.rotation.z = angle; m.position.z = .03; return m; };
    face.add(new Mesh(new CircleGeometry(.72, 32), dial), pointer(.42, -1.05), pointer(.6, 0));
    tower.add(face);
    const arch = new Shape().moveTo(-.4, 0).lineTo(-.4, 1.1).absarc(0, 1.1, .4, Math.PI, 0, true).lineTo(.4, 0);
    const door = new Mesh(new ExtrudeGeometry(arch, { depth: .02, bevelEnabled: false }), night ? plain('#ffce7a') : hand);
    door.position.set(x * 1.2, .6, z * 1.2); door.rotation.y = turn;
    tower.add(door);
  }
  if (night) tower.add(place(glow('#ffcf80', 9, .35), 0, 6, 1.5));
  tower.scale.setScalar(.82);
  city.add(tower);

  /* דקלים, שמשיות וסירות */
  const leaf = new BufferGeometry();
  {
    const points = [], index = [];
    for (let k = 0; k < 9; k++) {
      const angle = k / 9 * Math.PI * 2, c = Math.cos(angle), s = Math.sin(angle);
      for (let i = 0; i <= 5; i++) {
        const t = i / 5, out = t * 1.7, y = .55 * Math.sin(t * 2.2) - t * t * .95, w = .26 * Math.sin(Math.PI * Math.min(1, t * .9 + .1));
        points.push(c * out - s * w, y - w * .4, s * out + c * w, c * out, y, s * out, c * out + s * w, y - w * .4, s * out - c * w);
        if (i) { const a = (k * 6 + i) * 3; index.push(a - 3, a - 2, a, a - 2, a + 1, a, a - 2, a - 1, a + 1, a - 1, a + 2, a + 1); }
      }
    }
    leaf.setAttribute('position', new Float32BufferAttribute(points, 3)); leaf.setIndex(index); leaf.computeVertexNormals();
  }
  const trunks = [], crowns = [];
  for (let z = 13; z > -62; z -= 4.6) {
    if (Math.abs(z - 3.8) < 2) continue; // כאן עובר המסלול
    const x = coast(z) + 5.6, h = between(2.7, 3.7);
    trunks.push([x, .3, z, 1, h, 1, random() * 6]); crowns.push([x, .3 + h, z, 1, 1, 1, random() * 6]);
  }
  stamp(new CylinderGeometry(.09, .16, 1, 7).translate(0, .5, 0), solid(night ? '#6c5a78' : '#a9794f'), trunks);
  stamp(leaf, solid(look.leaf, { side: DoubleSide }), crowns);
  const shades = [], poles = [];
  for (let i = 0; i < 15; i++) {
    const z = 13 - i * 2.7, x = coast(z) + between(2, 3.5);
    poles.push([x, .1, z, 1, 1.25, 1, 0]); shades.push([x, 1.2, z, 1, 1, 1, random()]);
  }
  const canopy = ['#e2452f', '#ffca3a', '#ffffff', '#0ea5ad'].map((value) => color(value).multiplyScalar(night ? .75 : 1));
  stamp(new CylinderGeometry(.035, .035, 1, 5).translate(0, .5, 0), solid('#ffffff'), poles);
  stamp(new ConeGeometry(.95, .45, 8).translate(0, .2, 0), solid('#ffffff', { side: DoubleSide }), shades, (i) => canopy[i % 4]);

  const boats = [[-10, 2, 1.2], [-19, -12, 1.3], [-8, -32, 1.3], [-29, -34, 1.4]].map(([x, z, size], i) => {
    const boat = place(new Group(), x, 0, z);
    const hull = new Shape().moveTo(-1.5, .5).lineTo(1.7, .5).quadraticCurveTo(1.1, -.25, .6, -.25).lineTo(-1, -.25).quadraticCurveTo(-1.4, -.2, -1.5, .5);
    const sail = (points) => { const s = new Shape(); points.forEach(([a, b], n) => (n ? s.lineTo(a, b) : s.moveTo(a, b))); return shade(new Mesh(new ExtrudeGeometry(s, { depth: .04, bevelEnabled: false }), solid(night ? '#dfe6ff' : '#ffffff', { side: DoubleSide }))); };
    boat.add(shade(new Mesh(new ExtrudeGeometry(hull, { depth: .8, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2 }).translate(0, 0, -.4), solid(i % 2 ? '#ffca3a' : '#e2452f'))), sail([[.12, .8], [.12, 4], [1.55, .8]]), sail([[-.08, .8], [-.08, 3.5], [-1.2, .8]]));
    if (night) boat.add(place(glow('#ffd58a', 2.4, .7), 0, .9, .4));
    boat.scale.setScalar(size); boat.rotation.y = .35 - i * .25;
    boat.traverse((part) => { part.castShadow = false; });
    scene.add(boat);
    return boat;
  });

  /* המסלול הזוהר: מהים, דרך מגדל השעון, אל תוך העיר */
  const stops3d = [new Vector3(coast(8) + 2.4, .5, 8), new Vector3(coast(-2) + 8.9, .55, -2), new Vector3(coast(-22) + 7.2, .55, -22)];
  const curve = new CatmullRomCurve3([stops3d[0], new Vector3(coast(3.5) + 5.2, .5, 3.5), stops3d[1], new Vector3(coast(-8) + 7.2, .55, -8), new Vector3(coast(-15) + 7.2, .55, -15), stops3d[2]]);
  const routeLook = { uniforms: { time: { value: 0 }, tint: { value: color(look.route) } }, transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform float time; uniform vec3 tint; varying vec2 u; void main(){ float pulse = pow(1. - fract(u.x*2. - time*.3), 5.); gl_FragColor = vec4(mix(tint, vec3(1.), pulse*.75), .95);\n#include <colorspace_fragment>\n}' };
  const route = new Mesh(new TubeGeometry(curve, 120, .13, 8), new ShaderMaterial(routeLook));
  scene.add(route);
  const pins = stops3d.map((spot, i) => {
    const pin = place(new Group(), spot.x, 0, spot.z);
    const tint = color(PIN_COLORS[i]);
    const skin = solid(tint, { roughness: .2, metalness: .1, emissive: tint, emissiveIntensity: night ? .55 : .18 });
    const paint = document.createElement('canvas');
    paint.width = paint.height = 96;
    const brush = paint.getContext('2d');
    Object.assign(brush, { fillStyle: '#fff', font: '700 78px Karantina, Arial', textAlign: 'center', textBaseline: 'middle' });
    brush.fillText(String(i + 1), 48, 53);
    const label = place(new Sprite(new SpriteMaterial({ map: new CanvasTexture(paint), depthTest: false, toneMapped: false, fog: false })), 0, 3.05, 0);
    label.scale.setScalar(1.15); label.renderOrder = 3;
    const head = new Group();
    head.add(place(new Mesh(new SphereGeometry(.85, 32, 24), skin), 0, 3, 0), place(new Mesh(new ConeGeometry(.68, 1.75, 32).rotateX(Math.PI), skin), 0, 1.75, 0), label);
    if (night) head.add(place(glow(PIN_COLORS[i], 5, .55), 0, 2.7, 0));
    const ring = place(new Mesh(new RingGeometry(.8, 1, 40).rotateX(-Math.PI / 2), plain(PIN_COLORS[i], { transparent: true, depthWrite: false })), 0, .5, 0);
    pin.add(head, ring); pin.scale.setScalar([1, 1.05, 1.4][i]);
    scene.add(pin);
    return { head, ring };
  });

  /* רכבות אור לאורך הטיילת */
  const drive = new CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => { const z = 22 - i * 6; return new Vector3(coast(z) + 7.25, .6, z); }));
  const shuttles = Array.from({ length: 7 }, (_, i) => {
    const shuttle = new Group();
    shuttle.add(new Mesh(new CapsuleGeometry(.3, 1.2, 6, 14).rotateX(Math.PI / 2), solid('#ffffff', { roughness: .2 })), new Mesh(new CapsuleGeometry(.31, .95, 6, 14).rotateX(Math.PI / 2).scale(1, .5, 1), plain(night ? '#7ff6ff' : '#17406e')));
    if (night) shuttle.add(glow(i % 2 ? '#ff8fb0' : '#7ff6ff', 2.6, .6));
    scene.add(shuttle);
    return shuttle;
  });

  /* מצלמה: האופק יושב מתחת לכפתורים בכל גודל מסך */
  let quality = 1;
  const aim = new Vector2(), eased = new Vector2();
  function frame() {
    const width = poster.clientWidth, height = poster.clientHeight, narrow = width / height < .95;
    renderer.setPixelRatio(Math.max(1, Math.min(devicePixelRatio, narrow ? 2 : 1.75) * quality));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = narrow ? 40 : 30;
    camera.userData = { x: narrow ? 1.5 : 0, y: 10.5, z: narrow ? 45 : 44 };
    const pitch = Math.atan2(camera.userData.y - 3, camera.userData.z + 10);
    const line = narrow ? .61 : .47;
    heaven.material.uniforms.line.value = 1 - line;
    heavens.position.x = narrow ? 18 : 0;
    sea.material.uniforms.discX.value = look.disc[0] + heavens.position.x;
    const now = (1 - Math.tan(pitch) / Math.tan(camera.fov * Math.PI / 360)) / 2;
    camera.setViewOffset(width, height, 0, (now - line) * height, width, height);
  }

  function draw(seconds) {
    const { x, y, z } = camera.userData;
    camera.position.set(x + eased.x * 2.6 + Math.sin(seconds * .13) * .7, y - eased.y * 1.3, z);
    camera.lookAt(x + (camera.aspect < .95 ? 2.5 : 3) + eased.x * .6, 3, -10);
    sea.material.uniforms.time.value = seconds;
    route.material.uniforms.time.value = seconds;
    boats.forEach((boat, i) => { boat.position.y = Math.sin(seconds * .9 + i * 2) * .12; boat.rotation.z = Math.sin(seconds * .7 + i) * .05; });
    pins.forEach(({ head, ring }, i) => {
      head.position.y = .15 + Math.sin(seconds * 1.6 - i) * .16;
      const beat = (seconds * .5 + i * .33) % 1;
      ring.scale.setScalar(.5 + beat * 1.7); ring.material.opacity = (1 - beat) * .85;
    });
    shuttles.forEach((shuttle, i) => {
      const t = (i / 7 + seconds * .012 * (i % 2 ? -1 : 1) + 1000) % 1, side = i % 2 ? .3 : -.3;
      drive.getPointAt(t, shuttle.position); const ahead = drive.getTangentAt(t);
      shuttle.position.x += side; shuttle.rotation.y = Math.atan2(ahead.x, ahead.z);
    });
    renderer.render(scene, camera);
  }

  const START = 8; // הזמן שבו מתחילים, כדי שגם תמונה עומדת תיראה טוב
  let last = 0, clock = START, visible = true, request = 0, grown = still, frozen = still, frames = 0, since = 0;
  const tick = (now) => {
    request = 0;
    if (!visible || document.hidden) return;
    clock += Math.min(.05, (now - (last || now)) / 1000); last = now;
    // מכשיר חלש: קודם מורידים חדות, ואם זה לא מספיק עוצרים את התנועה
    if (!frames++) since = now;
    if (frames === 60) {
      const slow = (now - since) / 59 > 34;
      if (slow && quality < 1) { frozen = true; city.scale.y = 1; renderer.shadowMap.needsUpdate = true; draw(clock); return; }
      if (slow) { quality = .6; frame(); }
      frames = 0;
    }
    eased.lerp(aim, .045);
    if (!grown) { // העיר צומחת פעם אחת, בכניסה
      const t = Math.min(1, (clock - START) / 1.7);
      city.scale.y = .02 + .98 * (1 - (1 - t) ** 4);
      grown = t === 1; renderer.shadowMap.needsUpdate = true;
    }
    draw(clock);
    request = requestAnimationFrame(tick);
  };
  const wake = () => { if (!frozen && !request && visible && !document.hidden) { last = 0; frames = 0; request = requestAnimationFrame(tick); } };

  frame(); draw(START);
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  new ResizeObserver(() => { frame(); draw(clock); }).observe(poster);
  if (!still) {
    addEventListener('pointermove', (event) => { if (event.pointerType === 'mouse') aim.set(event.clientX / innerWidth * 2 - 1, event.clientY / innerHeight * 2 - 1); }, { passive: true });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(poster);
    document.addEventListener('visibilitychange', wake);
    wake();
  }
  canvas.addEventListener('webglcontextlost', () => { visible = false; poster.classList.remove('is-3d'); });
}
