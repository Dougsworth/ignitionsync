import { useEffect } from 'react';
import { landingMarkup } from './landingMarkup';
import { legacyScripts } from './legacyRuntime';
import './App.css';

function runLegacyRuntime() {
  const errors = [];
  for (const source of legacyScripts) {
    try {
      // The supplied landing page uses DOM/canvas routines. Running them after
      // React mounts preserves the original interactions while the project can
      // be progressively refactored into components.
      Function(source)();
    } catch (error) {
      console.error('IgnitionSync runtime script failed:', error);
      errors.push(error);
    }
  }
  return errors;
}

function initCore() {
  const core = document.getElementById('core');
  if (!core) {
    return () => {};
  }

  // A calm parallax glow that follows the pointer while over the section,
  // replacing the old cursor-tracking "eyes". The whole section stays
  // clickable to open a live diagnosis.
  let frame = 0;
  const onPointerMove = (event) => {
    const rect = core.getBoundingClientRect();
    if (
      event.clientY < rect.top - 40 ||
      event.clientY > rect.bottom + 40
    ) {
      return;
    }
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      core.style.setProperty('--core-x', `${(x * 26).toFixed(1)}px`);
      core.style.setProperty('--core-y', `${(y * 18).toFixed(1)}px`);
    });
  };

  const onClick = () => {
    if (window.__openGuard) {
      window.__openGuard();
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  core.addEventListener('click', onClick);

  return () => {
    window.removeEventListener('pointermove', onPointerMove);
    core.removeEventListener('click', onClick);
    if (frame) {
      cancelAnimationFrame(frame);
    }
  };
}

function initVehicleModels() {
  const canvas = document.getElementById('gl-car-model');
  const status = document.getElementById('vehModelStatus');
  const T = window.THREE;

  if (!canvas || !T || !T.GLTFLoader) {
    if (status) status.textContent = 'model viewer offline';
    return () => {};
  }

  // One car, shown well. The switcher was asking people to pick between four
  // versions of the same idea; the digital twin reads clearer as a single car.
  const MODEL = { label: 'Sedan', src: '/assets/model-chevrolet-malibu.glb' };

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(34, 1, 0.1, 250);
  camera.position.set(4.2, 1.9, 6.4);

  try {
    if (T.PMREMGenerator && T.RoomEnvironment) {
      const pmrem = new T.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new T.RoomEnvironment(), 0.04).texture;
    }
  } catch (error) {
    console.warn('Vehicle model environment failed:', error);
  }

  scene.add(new T.HemisphereLight(0xf4f7f8, 0x3a444b, 1.35));
  const key = new T.DirectionalLight(0xffffff, 2.0);
  key.position.set(5, 8, 5);
  scene.add(key);
  const rim = new T.DirectionalLight(0xd7edf5, 1.1);
  rim.position.set(-6, 4, -5);
  scene.add(rim);
  const fill = new T.DirectionalLight(0xc4ccd2, 0.7);
  fill.position.set(0, 3, 6);
  scene.add(fill);

  const pivot = new T.Group();
  scene.add(pivot);
  const loader = new T.GLTFLoader();
  let current = null;
  let disposed = false;
  let frame = 0;
  let drag = false;
  let previousX = 0;
  let spin = 0;
  let velocity = 0;
  let tiltX = 0;
  let tiltY = 0;

  const setStatus = (text) => {
    if (status) status.textContent = text;
  };

  const size = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const prepareModel = (root) => {
    root.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = false;
      node.receiveShadow = false;
      // Meshy exports bake shading into the texture and often ship without
      // usable vertex normals, so recompute them for a plain lit material.
      if (node.geometry) {
        node.geometry.computeVertexNormals();
      }
      const old = node.material;
      node.material = new T.MeshStandardMaterial({
        color: 0xeef1f3,
        metalness: 0.1,
        roughness: 0.5,
        envMapIntensity: 1.0,
      });
      if (old) {
        if (old.map) old.map.dispose?.();
        old.dispose?.();
      }
    });

    const box = new T.Box3().setFromObject(root);
    const center = new T.Vector3();
    const sizeVector = new T.Vector3();
    box.getCenter(center);
    box.getSize(sizeVector);
    root.position.sub(center);
    const maxAxis = Math.max(sizeVector.x, sizeVector.y, sizeVector.z) || 1;
    root.scale.setScalar(3.2 / maxAxis);
    root.rotation.y = Math.PI;
  };

  const render = () => {
    if (current) {
      pivot.rotation.y = spin + tiltY;
      pivot.rotation.x += (tiltX - pivot.rotation.x) * 0.08;
    }
    camera.lookAt(0, 0.35, 0);
    renderer.render(scene, camera);
  };

  const loop = () => {
    if (disposed) return;
    if (!reduce) {
      if (!drag) {
        spin += 0.004 + velocity;
        velocity *= 0.93;
      }
      render();
      frame = requestAnimationFrame(loop);
    }
  };

  setStatus('loading twin');
  loader.load(
    MODEL.src,
    (gltf) => {
      if (disposed) return;
      const root = gltf.scene;
      prepareModel(root);
      current = root;
      pivot.add(root);
      setStatus('digital twin');
      size();
      render();
    },
    undefined,
    (error) => {
      console.error('Failed to load vehicle model:', error);
      setStatus('model unavailable');
    },
  );

  const onPointerDown = (event) => {
    drag = true;
    previousX = event.clientX;
    velocity = 0;
    canvas.setPointerCapture?.(event.pointerId);
  };

  const onPointerUp = () => {
    drag = false;
  };

  const onPointerMove = (event) => {
    const rect = canvas.getBoundingClientRect();
    if (drag) {
      const delta = (event.clientX - previousX) / 140;
      spin += delta;
      velocity = delta;
      previousX = event.clientX;
    }
    tiltX = (((event.clientY - rect.top) / rect.height) - 0.5) * 0.42;
    tiltY = (((event.clientX - rect.left) / rect.width) - 0.5) * 0.56;
    if (reduce) render();
  };

  const resizeObserver = new ResizeObserver(() => {
    size();
    render();
  });
  resizeObserver.observe(canvas);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('pointermove', onPointerMove);
  size();
  render();
  if (!reduce) loop();

  return () => {
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
    canvas.removeEventListener('pointermove', onPointerMove);
    if (current) {
      current.traverse((node) => {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach((material) => material.dispose?.());
        }
      });
    }
    renderer.dispose();
  };
}

// The exploded view runs on four registered renders of the same car: sealed
// body, glass body, drivetrain exposed, full skeleton. Scroll dissolves
// through them, so the car appears to be taken apart in place.
function initCarXray() {
  const stage = document.getElementById('carx');
  const section = document.getElementById('engine');
  if (!stage || !section) {
    return () => {};
  }

  const frames = Array.from(stage.querySelectorAll('.carx-img'));
  if (!frames.length) {
    return () => {};
  }

  // If a render is missing, hide the stage rather than show a broken image.
  const onError = () => stage.classList.add('off');
  frames.forEach((img) => img.addEventListener('error', onError));

  const pins = Array.from(stage.querySelectorAll('.cxp')).map((el) => ({
    el,
    at: parseFloat(el.dataset.at || '0'),
  }));

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const last = frames.length - 1;
  let target = 0;
  let value = 0;
  let frame = 0;

  const onScroll = () => {
    const total = section.offsetHeight - window.innerHeight;
    const scrolled = Math.min(Math.max(-section.getBoundingClientRect().top, 0), total);
    target = total > 0 ? scrolled / total : 0;
  };

  const apply = (p) => {
    // Position on the 0..3 stage line; neighbours cross-fade, everything else
    // is off. The stage line is reached by 82% of the scroll, so the bare
    // skeleton actually holds on screen instead of only existing for an
    // instant at the very bottom of the section.
    const drive = Math.min(Math.max(p, 0), 0.82) / 0.82;
    const pos = drive * last;

    if (frames.length === 2) {
      // X-ray wipe: the exterior shell holds while the cutaway is revealed from
      // the left, clipped to the scan line via --rev — so the line and the
      // reveal travel across the car together.
      frames[0].style.opacity = '1';
      frames[1].style.opacity = '1';
    } else {
      frames.forEach((img, i) => {
        const d = Math.abs(i - pos);
        // Each stage holds, then hands over in a short snap: a long linear
        // cross-fade leaves two cars ghosted on top of each other for most of
        // the scroll, which reads as a smeared double exposure.
        const t = Math.max(0, Math.min(1, (1 - d - 0.28) / 0.44));
        const weight = t * t * (3 - 2 * t);
        img.style.opacity = weight.toFixed(3);
      });
    }
    stage.style.setProperty('--rev', (drive * 100).toFixed(2));
    // Show the scan beam while the reveal is in motion.
    const between = frames.length === 2
      ? (drive > 0.02 && drive < 0.985)
      : (Math.abs(pos - Math.round(pos)) > 0.06);
    stage.classList.toggle('scanning', between);
    pins.forEach((pin) => pin.el.classList.toggle('on', p >= pin.at));
  };

  const loop = () => {
    frame = requestAnimationFrame(loop);
    value += (target - value) * 0.1;
    apply(value);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  apply(target);
  if (!reduce) loop();

  return () => {
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    frames.forEach((img) => img.removeEventListener('error', onError));
  };
}

function initSchematicVehicles() {
  const grid = document.getElementById('schGrid');
  const hl = document.getElementById('schHl');
  const zoom = document.getElementById('schZoom');
  const img = document.getElementById('schImg');
  const badge = document.getElementById('schBadge');
  const name = document.getElementById('schName');
  const cap = document.getElementById('schCap');
  const desc = document.getElementById('schDesc');

  if (!grid || !hl || !zoom || !img || !badge || !name || !cap || !desc) {
    return () => {};
  }

  // One car, and the badges are that car's own components. Swapping between
  // four vehicles made people choose a car before they could see the idea.
  const VEHICLE = {
    src: '/assets/schematic-honda-accord-real.jpeg',
    alt: '2021 Honda Accord CV1 1.5L Turbo complete vehicle schematic',
    cap: '2021 HONDA ACCORD (CV1) · 1.5L TURBO · COMPLETE VEHICLE SCHEMATIC',
    width: 1536,
    height: 1024,
    filter: 'invert(1) contrast(1.08) brightness(.92)',
  };

  // Crops taken off the sheet itself, lettered the way the drawing letters them.
  const systems = [
    ['A', 'Engine assembly', [22, 62, 360, 330]],
    ['B', 'Fuel system', [372, 62, 645, 330]],
    ['C', 'Intake & exhaust', [655, 62, 962, 330]],
    ['D', 'Transmission', [972, 62, 1215, 330]],
    ['E', 'Front suspension', [1225, 62, 1520, 330]],
    ['F', 'Cooling system', [22, 345, 362, 555]],
    ['G', 'Front brake', [22, 545, 362, 712]],
    ['H', 'Rear suspension', [1135, 345, 1520, 542]],
    ['I', 'Rear brake', [1135, 552, 1520, 715]],
    ['J', 'Steering system', [18, 730, 240, 930]],
    ['K', 'Electrical system', [245, 730, 482, 930]],
    ['L', 'HVAC system', [490, 730, 692, 930]],
    ['M', 'Airbag system', [700, 730, 882, 930]],
    ['N', 'Fuel & brake lines', [885, 730, 1048, 930]],
    ['O', 'Exhaust system', [1055, 730, 1232, 930]],
    ['P', 'Body & exterior', [1235, 730, 1520, 930]],
  ];

  const systemCopy = {
    A: ['Powertrain Core', 'Primary torque source and failure-origin layer. IgnitionSync watches combustion, load, thermal drift and code history here first.'],
    B: ['Supply Path', 'Fuel delivery, pressure regulation and stored-energy routing are isolated here before symptoms are allowed to become guesses.'],
    C: ['Airflow Stack', 'Intake, metering and exhaust flow are compared against expected sensor response to catch leaks, restriction and mixture faults.'],
    D: ['Torque Transfer', 'CVT behavior is mapped against commanded ratio, slip, temperature and shift timing for drivetrain fault ranking.'],
    E: ['Front Chassis', 'Front suspension geometry and wear points are grouped for ride, alignment, vibration and steering-noise diagnosis.'],
    F: ['Thermal Loop', 'Cooling paths, fan control and temperature gradients are checked against load so overheating faults can be localized.'],
    G: ['Front Brake Vector', 'Front braking hardware is separated for pad, rotor, caliper and hydraulic checks under vibration or stopping-distance symptoms.'],
    H: ['Rear Chassis', 'Rear suspension and axle elements are mapped for stability, ride-height, noise and tire-wear correlation.'],
    I: ['Rear Brake Vector', 'Rear brake hardware is isolated for parking-brake, caliper, rotor and balance faults.'],
    J: ['Steering Channel', 'Rack, column and linkage paths are checked against driver input, road speed and alignment evidence.'],
    K: ['Electrical Bus', 'Power distribution, modules and charging behavior are tracked as a fault network instead of disconnected components.'],
    L: ['Cabin Climate', 'HVAC actuator, refrigerant and airflow evidence is separated from engine cooling and electrical faults.'],
    M: ['Safety Node', 'Restraint and impact-sensor components stay isolated from serviceable systems with status-only diagnostic context.'],
    N: ['Line Routing', 'Fuel and brake lines are mapped as physical routes for leak, corrosion and pressure-loss diagnosis.'],
    O: ['Exhaust Path', 'Catalyst, oxygen-sensor and downstream flow evidence are linked to mixture, emissions and restriction symptoms.'],
    P: ['Exterior Shell', 'Body and exterior assemblies provide impact, mounting and access context for service planning.'],
  };

  let currentSystem = null;

  const layout = () => {
    if (!currentSystem) return;
    const [, , box] = currentSystem;
    const width = zoom.clientWidth || 300;
    const boxWidth = box[2] - box[0];
    const boxHeight = box[3] - box[1];
    const scale = width / boxWidth;
    zoom.style.height = `${Math.round(boxHeight * scale)}px`;
    zoom.style.backgroundImage = `url(${img.src})`;
    zoom.style.backgroundSize = `${Math.round(VEHICLE.width * scale)}px ${Math.round(VEHICLE.height * scale)}px`;
    zoom.style.backgroundPosition = `-${Math.round(box[0] * scale)}px -${Math.round(box[1] * scale)}px`;
    zoom.style.filter = VEHICLE.filter;
  };

  const selectSystem = (system, button) => {
    currentSystem = system;
    const [id, systemName, box] = system;
    hl.style.left = `${(box[0] / VEHICLE.width) * 100}%`;
    hl.style.top = `${(box[1] / VEHICLE.height) * 100}%`;
    hl.style.width = `${((box[2] - box[0]) / VEHICLE.width) * 100}%`;
    hl.style.height = `${((box[3] - box[1]) / VEHICLE.height) * 100}%`;
    hl.classList.add('on');
    badge.textContent = id;
    name.textContent = systemName;
    const copy = systemCopy[id];
    desc.innerHTML = `<p>${copy ? copy[1] : `${systemName} is isolated as a diagnostic layer.`}</p>`;
    Array.from(grid.children).forEach((child) => child.classList.remove('on'));
    if (button) button.classList.add('on');
    layout();
  };

  img.src = VEHICLE.src;
  img.alt = VEHICLE.alt;
  img.style.filter = VEHICLE.filter;
  cap.textContent = VEHICLE.cap;

  grid.innerHTML = '';
  systems.forEach((system) => {
    const button = document.createElement('button');
    button.innerHTML = `<b>${system[0]}</b>${system[1]}`;
    button.addEventListener('click', () => selectSystem(system, button));
    grid.appendChild(button);
  });
  selectSystem(systems[0], grid.children[0]);

  const resizeObserver = new ResizeObserver(layout);
  resizeObserver.observe(zoom);
  img.addEventListener('load', layout);

  return () => {
    resizeObserver.disconnect();
    img.removeEventListener('load', layout);
  };
}

function initChat() {
  const chat = document.getElementById('chat');
  const body = document.getElementById('chat-body');
  const input = document.getElementById('ci-input');
  const form = document.getElementById('ci-form');
  if (!chat || !body || !input || !form) {
    return () => {};
  }

  // A small on-device "knowledge base": first matching pattern wins, last entry
  // is the catch-all. Warm, human phrasing so the guide feels friendly, not clinical.
  const KB = [
    { re: /rattle|cold ?start|spark|misfire|p0301/i, ans: "Good news, that cold start rattle is usually a cheap fix. It traces to a worn spark plug on cylinder 1. I ruled out the ignition coil, matched the exact part, and found rated shops nearby.", verdict: "Worn spark plug · cylinder 1", meta: "94% confident · about $48 · ready to book" },
    { re: /brake|squeal|grind|squeak|stopping/i, ans: "That squeal is your front brake pads reaching their wear limit. The rotors still measure within spec, so it's a simple pads only job.", verdict: "Front brake pads · worn", meta: "91% confident · about $120 · 2 rated shops nearby" },
    { re: /overheat|temp|coolant|hot|steam/i, ans: "Running hot under load but fine at idle points to a thermostat stuck partly closed, not the water pump. Worth sorting soon, before it does any harm.", verdict: "Thermostat · stuck closed", meta: "88% confident · about $70 · book today" },
    { re: /battery|won.?t ?start|crank|dead|jump|electr/i, ans: "Slow cranking on a cold morning is a battery near the end of its life. Your alternator is charging normally, so it's just the battery, and a same day swap sorts it.", verdict: "Battery · end of life", meta: "92% confident · about $160 · same day fit" },
    { re: /check ?engine|warning|light|code|dashboard/i, ans: "Check engine lights look alarming, but this one is a small EVAP leak, usually a loose fuel cap. Always worth ruling out before spending on anything bigger.", verdict: "EVAP leak · fuel cap", meta: "85% confident · about $15 · DIY or 1 shop" },
    { re: /shake|vibrat|wobble|steering|pull/i, ans: "A shimmy that grows with speed is almost always wheel balance or a bent rim, not the suspension. I'd start with a balance and road force check.", verdict: "Wheel balance · front axle", meta: "87% confident · about $60 · 3 shops nearby" },
    { re: /.*/, ans: "Tell me a bit more and I'll read the live data, weigh the likely causes, and come back with the cause, the cost and the fix. Or tap one below to see it in action.", verdict: null, meta: null },
  ];

  const GREETING = "Hi, I'm your IgnitionSync guide. Tell me what your car's doing: a noise, a warning light, a change in how it drives. I'll find the cause, the cost and the fix.";

  const CHIPS = [
    { label: 'Rattles on cold start', q: 'My car rattles on cold start' },
    { label: 'Squealing brakes', q: 'My brakes are squealing' },
    { label: 'Check engine light', q: 'My check engine light is on' },
    { label: "Won't start", q: "My car won't start" },
    { label: 'Running hot', q: 'My car is overheating' },
    { label: 'Shakes at speed', q: 'It shakes at highway speed' },
  ];

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const el = (cls, h) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = h; return d; };
  const show = (n) => { body.appendChild(n); requestAnimationFrame(() => n.classList.add('in')); body.scrollTop = body.scrollHeight; return n; };
  let timers = [];
  const at = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  let busy = false;
  let asked = 0;
  const match = (text) => KB.find((k) => k.re.test(text)) || KB[KB.length - 1];

  // Tappable quick-replies — the friendly, guided way in. Excludes any already asked.
  let chipRow = null;
  const clearChips = () => { if (chipRow) { chipRow.remove(); chipRow = null; } };
  const showChips = (n) => {
    clearChips();
    const pool = CHIPS.filter((c, i) => (i >= asked ? true : false));
    const list = (pool.length ? pool : CHIPS).slice(0, n);
    if (!list.length) return;
    const row = el('chips-row', '');
    list.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = c.label;
      b.addEventListener('click', () => { if (!busy) sendUser(c.q); });
      row.appendChild(b);
    });
    chipRow = show(row);
  };

  const dots = () => el('msg bot', '<div class="col"><div class="b dots"><i></i><i></i><i></i></div></div>');
  const respond = (text) => {
    busy = true;
    const typing = show(dots());
    at(() => {
      const a = match(text);
      typing.querySelector('.b').outerHTML = '<div class="b">' + a.ans + '</div>';
      body.scrollTop = body.scrollHeight;
      const finish = () => { busy = false; at(() => { asked += 1; showChips(a.verdict ? 2 : 3); }, 500); };
      if (a.verdict) {
        // Keep the generating indicator up while the verdict is still coming.
        const typing2 = show(dots());
        at(() => {
          typing2.remove();
          show(el('vcard', '<span class="vt">Verdict</span><div class="vc">' + a.verdict + '</div><div class="vp">' + a.meta + '</div>'));
          finish();
        }, 1050);
      } else {
        at(finish, 300);
      }
    }, 1250);
  };

  function sendUser(text) {
    const v = (text != null ? text : input.value).trim();
    if (!v || busy) return;
    clearChips();
    input.value = '';
    show(el('msg user', '<div class="col"><div class="b">' + esc(v) + '</div></div>'));
    respond(v);
  }

  const onSubmit = (e) => { e.preventDefault(); sendUser(); };
  form.addEventListener('submit', onSubmit);

  // Intro: a warm greeting, then quick-reply chips inviting the first tap.
  let played = false;
  const playIntro = () => {
    clearTimers();
    body.innerHTML = '';
    at(() => {
      const typing = show(el('msg bot', '<div class="col"><div class="b dots"><i></i><i></i><i></i></div></div>'));
      at(() => {
        typing.querySelector('.b').outerHTML = '<div class="b">' + GREETING + '</div>';
        at(() => showChips(3), 450);
      }, 900);
    }, 500);
  };

  let io = null;
  try {
    io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting && !played) { played = true; playIntro(); io.disconnect(); } });
    }, { threshold: 0.35 });
    io.observe(chat);
  } catch (error) {
    played = true;
    playIntro();
  }

  return () => {
    clearTimers();
    if (io) io.disconnect();
    form.removeEventListener('submit', onSubmit);
  };
}

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    document.title = 'IgnitionSync';
    const errors = runLegacyRuntime();
    const cleanupCoreEyes = initCore();
    const cleanupCarExplode = initCarXray();
    const cleanupVehicleModels = initVehicleModels();
    const cleanupSchematics = initSchematicVehicles();
    const cleanupChat = initChat();
    if (errors.length) {
      console.warn(`${errors.length} legacy animation script(s) reported an error.`);
    }
    return () => {
      cleanupCoreEyes();
      cleanupCarExplode();
      cleanupVehicleModels();
      cleanupSchematics();
      cleanupChat();
    };
  }, []);

  return <div className="ignitionsync-app" dangerouslySetInnerHTML={{ __html: landingMarkup }} />;
}
