import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const deliveryRoute = 'M-48 235C175 235 225 185 409 185S620 249 791 249 1030 194 1248 194';

const deliveryCards = [
  {
    title: 'Custom lengths',
    description: 'Share your preferred stick length or a reference photo.',
    icon: 'm4 16 12-12 4 4L8 20l-4-4Zm8-8 2 2m-5 1 2 2m-5 1 2 2',
  },
  {
    title: 'Bulk packing',
    description: 'Discuss order quantities and packing before confirmation.',
    icon: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9M8 5.25l8 4.5',
  },
  {
    title: 'India & export',
    description: 'Domestic supply across India and export consignments for overseas buyers.',
    icon: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z',
  },
  {
    title: 'Order enquiries',
    description: 'Include your quantity, packing requirements, and delivery destination.',
    icon: 'M4 5h16v12h-9l-5 3v-3H4V5Zm4 4h8m-8 4h5',
  },
];

function createBundle(three) {
  const bundle = new three.Group();
  const stickGeometry = new three.CylinderGeometry(0.019, 0.031, 1, 5);
  const stickMaterial = new three.MeshStandardMaterial({ roughness: 0.92 });
  const positions = [];

  for (let row = -7; row <= 7; row += 1) {
    for (let column = -7; column <= 7; column += 1) {
      const y = row * 0.059;
      const z = (column + (row % 2) * 0.5) * 0.064;
      if (Math.hypot(y, z) < 0.46) positions.push([y, z]);
    }
  }

  const sticks = new three.InstancedMesh(stickGeometry, stickMaterial, positions.length);
  const stick = new three.Object3D();
  const color = new three.Color();

  positions.forEach(([y, z], index) => {
    const variation = Math.sin(index * 13.37);
    stick.position.set(variation * 0.17, y, z);
    stick.rotation.set(0, variation * 0.03, Math.PI / 2 + variation * 0.018);
    stick.scale.set(1 + variation * 0.18, 6.05 + variation * 0.42, 1);
    stick.updateMatrix();
    sticks.setMatrixAt(index, stick.matrix);
    sticks.setColorAt(index, color.setHSL(0.086 + variation * 0.012, 0.5, 0.33 + variation * 0.13));
  });
  bundle.add(sticks);

  const tieGeometry = new three.TorusGeometry(0.465, 0.019, 8, 64);
  const tieMaterial = new three.MeshStandardMaterial({ color: '#b6955c', roughness: 1 });
  for (const x of [-1.63, -1.57, -1.51, 1.51, 1.57, 1.63]) {
    const tie = new three.Mesh(tieGeometry, tieMaterial);
    tie.rotation.y = Math.PI / 2;
    tie.position.x = x;
    bundle.add(tie);
  }

  return {
    bundle,
    dispose() {
      sticks.dispose();
      stickGeometry.dispose();
      stickMaterial.dispose();
      tieGeometry.dispose();
      tieMaterial.dispose();
    },
  };
}

function createLorry(three, RoundedBoxGeometry) {
  const lorry = new three.Group();
  const geometry = new three.BoxGeometry();
  const wheelGeometry = new three.CylinderGeometry(0.46, 0.46, 0.30, 32);
  const cabGeometry = new RoundedBoxGeometry(1, 1, 1, 3, 0.09);
  const materials = new Map();
  const wheels = [];

  function material(color) {
    if (!materials.has(color)) materials.set(color, new three.MeshStandardMaterial({ color }));
    return materials.get(color);
  }

  function box(color, x, y, z, width, height, depth, shape = geometry) {
    const mesh = new three.Mesh(shape, material(color));
    mesh.castShadow = true;
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    lorry.add(mesh);
  }

  box('#25282a', 0.35, -1.03, 0, 7.9, 0.28, 1.35);
  box('#584c3f', -0.65, -0.76, 0, 6.25, 0.24, 1.66);
  box('#3d4140', -0.65, -0.52, -0.78, 6.25, 0.27, 0.11);
  box('#3d4140', -0.65, -0.59, 0.78, 6.25, 0.15, 0.11);
  box('#3a4845', 2.4, -0.02, 0, 0.11, 1.38, 1.53);
  box('#d0d1c7', 3.32, -0.27, 0, 1.68, 1.49, 1.58, cabGeometry);
  box('#ebe8dc', 3.32, 0.42, 0, 1.54, 0.16, 1.57, cabGeometry);
  box('#242b2d', 4.112, 0.13, 0, 0.09, 0.56, 1.43, cabGeometry);
  box('#43585e', 4.161, 0.15, 0, 0.025, 0.45, 1.31, cabGeometry);
  box('#a4aca8', 4.178, 0.06, 0, 0.012, 0.025, 1.08);
  box('#252b2b', 4.18, -0.39, 0, 0.06, 0.37, 1.34, cabGeometry);
  for (const y of [-0.50, -0.42, -0.34]) {
    box('#818784', 4.215, y, 0, 0.02, 0.025, 1.18);
  }
  box('#303333', 4.17, -0.77, 0, 0.24, 0.23, 1.78, cabGeometry);
  box('#c8bf9f', 4.30, -0.775, 0, 0.016, 0.09, 0.29);
  box('#353739', 0.75, -1.18, 0, 1.23, 0.42, 1.49, cabGeometry);

  for (const side of [-1, 1]) {
    box('#415459', 3.56, 0.14, side * 0.788, 0.78, 0.46, 0.032, cabGeometry);
    box('#333938', 3.15, -0.19, side * 0.805, 0.16, 0.037, 0.025);
    box('#303333', 3.94, 0.12, side * 0.92, 0.045, 0.035, 0.31);
    box('#242727', 3.94, 0.10, side * 1.08, 0.14, 0.3, 0.10, cabGeometry);
    box('#dedace', 4.233, -0.60, side * 0.61, 0.04, 0.15, 0.30, cabGeometry);
    box('#af731e', 4.25, -0.60, side * 0.74, 0.025, 0.13, 0.045);
    box('#942d25', -3.79, -0.76, side * 0.62, 0.05, 0.13, 0.22);
    box('#333638', -2.22, -0.88, side * 0.84, 1.99, 0.14, 0.35, cabGeometry);
  }

  for (const x of [-2.78, -1.72, 3.12]) {
    for (const z of [-0.79, 0.79]) {
      const wheel = new three.Group();
      const tire = new three.Mesh(wheelGeometry, material('#222222'));
      tire.castShadow = true;
      tire.rotation.x = Math.PI / 2;
      wheel.add(tire);
      const hub = new three.Mesh(wheelGeometry, material('#a7a8a2'));
      hub.rotation.x = Math.PI / 2;
      hub.scale.set(0.48, 1.08, 0.48);
      wheel.add(hub);
      const lug = new three.Mesh(geometry, material('#e3e0d5'));
      lug.position.set(0, 0.11, Math.sign(z) * 0.15);
      lug.scale.set(0.06, 0.06, 0.035);
      wheel.add(lug);
      wheel.position.set(x, -1.21, z);
      lorry.add(wheel);
      wheels.push(wheel);
    }
  }

  return {
    lorry,
    wheels,
    dispose() {
      geometry.dispose();
      wheelGeometry.dispose();
      cabGeometry.dispose();
      materials.forEach((entry) => entry.dispose());
    },
  };
}

function createRoad(three) {
  const width = 56;
  const depth = 9.8;
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 352;
  const context = canvas.getContext('2d');
  const pixels = context.createImageData(canvas.width, canvas.height);
  let seed = 24;
  for (let index = 0; index < pixels.data.length; index += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const shade = 43 + (seed >>> 27);
    pixels.data[index] = shade;
    pixels.data[index + 1] = shade + 2;
    pixels.data[index + 2] = shade + 3;
    pixels.data[index + 3] = 255;
  }
  context.putImageData(pixels, 0, 0);
  context.fillStyle = '#d6d1c2';
  for (const y of [12, canvas.height - 15]) context.fillRect(0, y, canvas.width, 3);
  for (let x = 5; x < canvas.width; x += 138) context.fillRect(x, 182, 78, 3);

  const texture = new three.CanvasTexture(canvas);
  texture.colorSpace = three.SRGBColorSpace;
  texture.anisotropy = 4;
  const geometry = new three.PlaneGeometry(width, depth);
  const material = new three.MeshStandardMaterial({ map: texture, roughness: 1, transparent: true });
  const mesh = new three.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0, -1.67, -2.05);
  mesh.receiveShadow = true;
  return {
    mesh,
    dispose() {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
  };
}

export default function CocoStickRoll() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [modelReady]);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;
    let release = () => { };

    Promise.all([import('three'), import('three/addons/geometries/RoundedBoxGeometry.js')]).then(([three, { RoundedBoxGeometry }]) => {
      if (cancelled) return;

      let renderer;
      try {
        renderer = new three.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        return;
      }

      renderer.shadowMap.enabled = true;
      const scene = new three.Scene();
      const camera = new three.OrthographicCamera(-4, 4, 2, -2, 0.1, 30);
      camera.position.set(3.4, 2.45, 9);
      camera.lookAt(0, 0, 0);
      scene.add(new three.HemisphereLight('#fff7ed', '#b3a895', 1.7));
      const key = new three.DirectionalLight('#fff7ee', 2.1);
      key.position.set(-3, 6, 4);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      Object.assign(key.shadow.camera, { left: -12, right: 12, top: 7, bottom: -7 });
      key.shadow.normalBias = 0.02;
      scene.add(key);

      const { bundle, dispose } = createBundle(three);
      const truck = createLorry(three, RoundedBoxGeometry);
      const road = createRoad(three);
      scene.add(bundle, truck.lorry, road.mesh);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.domElement.className = 'absolute inset-0 block h-full w-full';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      stage.appendChild(renderer.domElement);

      let frame = 0;
      const render = () => {
        frame = 0;
        const rect = stage.getBoundingClientRect();
        const { clamp, smoothstep, lerp } = three.MathUtils;
        const trackBounds = track.getBoundingClientRect();
        const stickyTop = parseFloat(getComputedStyle(stage).top);
        const progress = reducedMotion.matches ? 0 : clamp(
          (window.innerHeight - rect.top) / Math.max(1, window.innerHeight - stickyTop),
          0,
          1,
        );
        const loadingDistance = stickyTop - trackBounds.top;
        const remainingScroll = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
        const loadingRange = Math.min(trackBounds.height - rect.height, loadingDistance + remainingScroll);
        const loading = reducedMotion.matches ? 0 : clamp(
          loadingDistance / Math.max(1, loadingRange),
          0,
          1,
        );
        const arrive = smoothstep(loading, 0.03, 0.36);
        const lower = smoothstep(loading, 0.36, 0.66);
        const depart = smoothstep(loading, 0.70, 1);
        const roadFade = smoothstep(depart, 0.65, 0.94);
        const roadPosition = lerp(-12, 0, arrive) + depart * 14;
        const frameWidth = Math.max(4.2, (rect.width / rect.height) * 1.6);
        const horizontal = lerp(frameWidth, Math.max(5.8, frameWidth), smoothstep(loading, 0, 0.27));
        const vertical = horizontal * rect.height / rect.width;
        camera.left = -horizontal;
        camera.right = horizontal;
        camera.top = vertical;
        camera.bottom = -vertical;
        camera.updateProjectionMatrix();

        const roadView = smoothstep(loading, 0, 0.28);
        camera.position.y = lerp(2.45, 3.75, roadView);
        camera.lookAt(0, -roadView * 0.65, 0);
        road.mesh.material.opacity = 1 - roadFade;
        road.mesh.visible = loading > 0.015 && roadFade < 1;
        truck.lorry.visible = loading > 0.03;
        truck.lorry.position.x = roadPosition;
        truck.wheels.forEach((wheel) => {
          wheel.rotation.z = -(roadPosition + 12) / 0.46;
        });
        bundle.rotation.set(progress * Math.PI * 2 + lower * 0.12, (progress - 0.5) * 0.46 * (1 - lower), 0.14 * (1 - lower));
        bundle.position.set(lerp((progress - 0.5) * 0.96, -0.65, lower) + depart * 14, lerp(arrive * 0.85, -0.17, lower), 0);
        renderer.render(scene, camera);
      };
      const scheduleRender = () => {
        if (!frame) frame = requestAnimationFrame(render);
      };

      const resize = new ResizeObserver(([entry]) => {
        const { width, height } = entry.contentRect;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        render();
        setModelReady(true);
      });
      resize.observe(stage);
      window.addEventListener('scroll', scheduleRender, { passive: true });
      reducedMotion.addEventListener('change', scheduleRender);
      renderer.domElement.addEventListener('webglcontextlost', showFallback);

      function showFallback() {
        setModelReady(false);
      }

      release = () => {
        resize.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', scheduleRender);
        reducedMotion.removeEventListener('change', scheduleRender);
        renderer.domElement.removeEventListener('webglcontextlost', showFallback);
        dispose();
        truck.dispose();
        road.dispose();
        key.shadow.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch(() => {
      // The product photo remains visible if the 3D module cannot load.
    });

    return () => {
      cancelled = true;
      release();
    };
  }, []);

  return (
    <section id="get-started" aria-labelledby="get-started-heading" className="mx-4  scroll-mt-20 rounded-2xl bg-[#efeee8] px-[5%] pb-5 pt-14 text-[#292929] sm:rounded-3xl sm:pb-16 sm:pt-20">
      <div className="mx-auto max-w-6xl pb-5 text-center">
        <p className="page-text-reveal inline-flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-[#575650]">
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#ffc200]" />
          Get Started
        </p>
        <h2 id="get-started-heading" className="page-text-reveal mx-auto mt-4 max-w-3xl text-balance text-4xl font-normal tracking-tight sm:text-6xl">
          Processed coco broom sticks
        </h2>
      </div>

      <div ref={trackRef} className={`mx-auto max-w-5xl [--stage-height:240px] sm:[--stage-height:360px] lg:[--stage-height:420px] ${modelReady ? 'min-h-[calc(var(--stage-height)+115vh)] motion-reduce:min-h-0' : ''}`}>
        <div ref={stageRef} className="sticky top-[18vh] h-[var(--stage-height)] w-full overflow-hidden rounded-2xl motion-reduce:static">
          {modelReady ? (
            <span className="sr-only">3D animation of a coco-stick bundle loading onto a lorry</span>
          ) : (
            <img src="/images/product-bundles.jpg" alt="Bundle of processed coconut broom sticks" loading="lazy" className="h-full w-full object-cover" />
          )}
        </div>
      </div>

      <div id="delivery-details" className="relative isolate -mx-[5vw] overflow-hidden px-[5vw] pt-10 sm:pt-16">
        <h3 className="page-text-reveal relative z-10 text-center text-3xl font-medium tracking-tight sm:text-5xl">
          Packed for bulk delivery
        </h3>

        <svg aria-hidden="true" viewBox="0 0 1200 440" preserveAspectRatio="none" className="delivery-routes pointer-events-none absolute inset-x-0 top-0 h-full w-full">
          <path d="M-48 280C155 280 248 232 402 232S626 291 798 291 1027 240 1248 240" fill="none" stroke="#ddd6c4" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path d={deliveryRoute} fill="none" stroke="#d8c38b" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path className="delivery-route" pathLength="1" strokeDasharray="1" d={deliveryRoute} fill="none" stroke="#e5ae08" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="delivery-grid relative z-10 mx-auto mt-6 grid max-w-7xl grid-cols-2 items-center gap-3 sm:mt-10 sm:gap-5">
          <figure className="delivery-photo relative z-10 col-span-2 overflow-hidden rounded-2xl bg-[#d9c9a9] shadow-[0_18px_42px_-18px_#66553285]">
            <img src="/images/product-bundles.jpg" alt="Tied bundles of processed coconut broom sticks" loading="lazy" className="aspect-[4/3] w-full object-cover md:aspect-[5/6]" />
          </figure>

          {deliveryCards.map(({ title, description, icon }, index) => (
            <article key={title} data-side={index < 2 ? 'left' : 'right'} className="delivery-card relative z-0 self-stretch rounded-xl border border-[#dad5c5] bg-[#faf8f1] p-3 shadow-[0_10px_26px_-18px_#665b3a] sm:p-5 md:self-center">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-[#ffc200] sm:size-10">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <h4 className="mt-3 text-sm font-semibold sm:text-lg">{title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#575650] sm:text-sm">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
