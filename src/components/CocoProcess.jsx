import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import ClientChat from './ClientChat';
import './CocoProcess.css';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  ['Place an Order on WhatsApp'],
  ['Admin Reviews and Releases the Token'],
  ['Dispatch Receives the Released Load'],
  ['Assign a Vehicle and Driver'],
  ['Driver Confirms Loading'],
  ['Driver Submits Weighbridge Details'],
  ['Approve the Invoice and Share the Waybill'],
  ['Driver Shares Location with the Client'],
  ['Confirm Delivery'],
];

const stepLabels = ['1', '2', '3A', '3B', '4', '5', '6', '7', '8'];
const lastStop = steps.length - 1;
const deliveryStart = (lastStop - 1) / lastStop;
const milestoneHeight = 0.9;
const milestoneScale = 0.74;
const roadHalfWidth = 1.65;
const glyphs = {
  checklist: 'M 42 28 H 86 Q 92 28 92 34 V 94 Q 92 100 86 100 H 42 Q 36 100 36 94 V 34 Q 36 28 42 28 Z M 48 57 L 59 68 L 81 46 M 49 83 H 79',
  chat: 'M 36 35 H 92 Q 101 35 101 44 V 76 Q 101 85 92 85 H 55 L 36 99 V 85 Q 27 85 27 76 V 44 Q 27 35 36 35 Z M 43 53 H 85 M 43 67 H 73',
  truck: 'M 24 45 H 75 V 81 H 24 Z M 75 56 H 90 L 104 70 V 81 H 75 M 51 83 A 8 8 0 1 1 35 83 A 8 8 0 0 1 51 83 M 95 83 A 8 8 0 1 1 79 83 A 8 8 0 0 1 95 83',
  crate: 'M 30 45 L 64 28 L 98 45 V 83 L 64 100 L 30 83 Z M 30 45 L 64 63 L 98 45 M 64 63 V 100 M 47 36 L 81 54',
  scale: 'M 64 30 V 94 M 42 94 H 86 M 35 43 H 93 M 35 43 L 23 68 H 47 Z M 93 43 L 81 68 H 105 Z',
  document: 'M 40 28 H 75 L 91 44 V 100 H 40 Z M 75 28 V 44 H 91 M 51 59 H 79 M 51 73 H 79 M 51 86 H 70',
  share: 'M 31 60 H 77 M 65 47 L 79 60 L 65 73 M 77 35 H 95 V 88 H 45 V 75',
  delivered: 'M 30 38 H 98 V 94 H 30 Z M 30 50 H 98 M 46 71 L 58 82 L 81 59',
};
const stopGlyphs = [null, 'checklist', 'chat', 'truck', 'crate', 'scale', 'document', 'share', 'delivered'];
const milestoneDepartments = [
  'Customer', 'Admin', 'Dispatch', 'Dispatch', 'Driver', 'Weighbridge', 'Accounts', 'Driver', 'Delivery',
];
const roadPoints = [
  [-5, 14], [-12, 2], [-6, -11], [8, -18], [21, -13],
  [26, -1], [17, 8], [21, 20], [10, 28], [-3, 25],
];

const chatStages = [
  'order', 'release', 'dispatch', 'assignment', 'loading', 'weighbridge', 'billing', 'location', 'delivery',
];
const chatNames = [
  'Sans Export', 'Admin Desk', 'Dispatch Desk', 'Dispatch Desk', 'Driver Desk', 'Driver Desk', 'Sans Export', 'Sans Export', 'Sans Export',
];

function ProcessChat({ index }) {
  const name = chatNames[index];
  return (
    <div className="coco-process__phone">
      <div className="coco-process__phone-screen">
        <ClientChat stage={chatStages[index]} name={name} step={stepLabels[index]} />
        <div className="coco-process__composer" aria-hidden="true">
          <span>Type a message</span>
          <span>➤</span>
        </div>
      </div>
    </div>
  );
}

function createStopIcon(curve, marker, index) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');

  context.fillStyle = index === 0 ? '#08783e' : '#ffc200';
  context.beginPath();
  context.arc(64, 64, 60, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = index === 0 ? '#fff' : '#141108';
  context.lineWidth = 7.5;
  context.lineJoin = 'round';
  context.lineCap = 'round';
  if (index === 0) {
    context.stroke(new Path2D('M 48 91 L 30 97 L 35 79 A 35 35 0 1 1 48 91 Z'));
    context.fillStyle = '#fff';
    context.fill(new Path2D('M 49 45 C 44 45 41 51 43 57 C 48 72 63 83 75 83 C 81 83 86 79 86 74 L 75 68 C 73 67 70 72 68 72 C 62 70 54 63 53 58 C 54 55 58 54 57 51 L 53 45 Z'));
  } else {
    context.stroke(new Path2D(glyphs[stopGlyphs[index]]));
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const icon = new THREE.Group();
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.075, 32),
    new THREE.MeshStandardMaterial({
      color: index === 0 ? 0x18a952 : 0xbd8200,
      roughness: 0.36,
      metalness: 0.2,
    }),
  );
  rim.rotation.x = Math.PI / 2;
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(0.209, 32),
    new THREE.MeshBasicMaterial({ map: texture, alphaTest: 0.15, fog: false }),
  );
  face.position.z = 0.038;
  icon.add(rim, face);
  const direction = curve.getTangentAt(index / lastStop);
  icon.position.copy(marker).addScaledVector(direction, -0.16 * milestoneScale);
  icon.position.y = 0.35 * milestoneScale;
  icon.scale.setScalar(milestoneScale);
  icon.rotation.y = Math.atan2(-direction.x, -direction.z);
  return icon;
}
function createDeliveryRipples(marker) {
  const geometry = new THREE.RingGeometry(0.9, 1, 48);
  geometry.rotateX(-Math.PI / 2);
  return [0.035, 0.045].map((height) => {
    const ring = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
      color: 0xe0a500,
      transparent: true,
      depthWrite: false,
    }));
    ring.position.copy(marker);
    ring.position.y = height;
    ring.visible = false;
    return ring;
  });
}
function createMilestoneLabel(department) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const context = canvas.getContext('2d');
  context.font = '900 54px sans-serif';
  context.fillStyle = '#141108';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(department.toUpperCase(), 128, 32, 244);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55, 0.15),
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }),
  );
  label.position.set(0, 0.677, 0.147);
  return label;
}

function createRoad(scene, curve) {
  const sampleCount = 420;
  const positions = [];
  const indices = [];
  const edgePoints = [[], []];

  for (let index = 0; index <= sampleCount; index++) {
    const point = curve.getPointAt(index / sampleCount);
    const tangent = curve.getTangentAt(index / sampleCount);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x);
    [-1, 1].forEach((direction, edge) => {
      const vertex = point.clone().addScaledVector(side, direction * roadHalfWidth);
      positions.push(vertex.x, vertex.y, vertex.z);
      vertex.y = 0.06;
      edgePoints[edge].push(vertex);
    });
    if (index < sampleCount) {
      const start = index * 2;
      indices.push(start, start + 1, start + 2, start + 1, start + 3, start + 2);
    }
  }

  const road = new THREE.BufferGeometry();
  road.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  road.setIndex(indices);
  scene.add(new THREE.Mesh(road, new THREE.MeshBasicMaterial({
    color: 0x393630,
    side: THREE.DoubleSide,
  })));

  const gold = new THREE.MeshBasicMaterial({ color: 0xffc200 });
  const uninterruptedRail = new THREE.CatmullRomCurve3(edgePoints[1].slice(0, -1), true);
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(uninterruptedRail, sampleCount, 0.055, 5, true), gold));

  const dashCount = 94;
  const dashGeometry = new THREE.BoxGeometry(0.075, 0.028, 0.65);
  for (let index = 0; index < dashCount; index++) {
    const progress = index / dashCount;
    const tangent = curve.getTangentAt(progress);
    const dash = new THREE.Mesh(dashGeometry, gold);
    dash.position.copy(curve.getPointAt(progress));
    dash.position.y = 0.036;
    dash.rotation.y = Math.atan2(tangent.x, tangent.z);
    scene.add(dash);
  }

  const stone = new THREE.MeshStandardMaterial({ color: 0xe9e2cf, roughness: 0.86 });
  const paintedCap = new THREE.MeshStandardMaterial({
    color: 0xffc200,
    emissive: 0xffc200,
    emissiveIntensity: 0.38,
    roughness: 0.6,
  });
  const footing = new THREE.BoxGeometry(0.76, 0.1, 0.41);
  const stoneBody = new THREE.BoxGeometry(0.64, 0.58, 0.29);
  const capShape = new THREE.Shape();
  capShape.moveTo(-0.32, 0);
  capShape.quadraticCurveTo(-0.3, 0.29, 0, 0.29);
  capShape.quadraticCurveTo(0.3, 0.29, 0.32, 0);
  capShape.closePath();
  const stoneCap = new THREE.ExtrudeGeometry(capShape, { depth: 0.29, bevelEnabled: false });
  stoneCap.translate(0, 0.61, -0.145);
  const markers = [];
  const firstStopLabel = createMilestoneLabel(milestoneDepartments[0]);
  const deliveryLabel = createMilestoneLabel(milestoneDepartments[lastStop]);
  deliveryLabel.visible = false;
  // The final stop shares the first stop's location and marker.
  for (let index = 0; index < lastStop; index++) {
    const progress = index / lastStop;
    const tangent = curve.getTangentAt(progress);
    const point = curve.getPointAt(progress);
    point.addScaledVector(new THREE.Vector3(-tangent.z, 0, tangent.x), -roadHalfWidth);
    const milestone = new THREE.Group();
    milestone.position.copy(point);
    milestone.rotation.y = Math.atan2(-tangent.x, -tangent.z);
    milestone.scale.setScalar(milestoneScale);
    const base = new THREE.Mesh(footing, stone);
    base.position.y = 0.05;
    const body = new THREE.Mesh(stoneBody, stone);
    body.position.y = 0.32;
    milestone.add(base, body, new THREE.Mesh(stoneCap, paintedCap));
    if (index === 0) {
      milestone.add(firstStopLabel, deliveryLabel);
    } else {
      milestone.add(createMilestoneLabel(milestoneDepartments[index]));
    }
    scene.add(milestone);
    markers.push(point);
  }
  const milestoneRail = new THREE.CatmullRomCurve3(edgePoints[0].slice(0, -1), true);
  const railSides = 5;
  const railGeometry = new THREE.TubeGeometry(milestoneRail, sampleCount, 0.055, railSides, true);
  railGeometry.scale(1, 0.25, 1);
  const colors = [];
  for (let index = 0; index <= sampleCount; index++) {
    const point = milestoneRail.getPointAt(index / sampleCount);
    const distance = Math.sqrt(Math.min(...markers.map((marker) => point.distanceToSquared(marker))));
    const opacity = THREE.MathUtils.lerp(0.25, 1, THREE.MathUtils.smoothstep(distance, 0.22, 0.85));
    for (let side = 0; side <= railSides; side++) {
      colors.push(1, 1, 1, opacity);
    }
  }
  railGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
  scene.add(new THREE.Mesh(railGeometry, new THREE.MeshBasicMaterial({
    color: gold.color,
    transparent: true,
    vertexColors: true,
    depthWrite: false,
  })));

  return { markers, firstStopLabel, deliveryLabel };
}

export default function CocoProcess() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const introRef = useRef(null);
  const summaryRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const intro = introRef.current;
    const summary = summaryRef.current;
    const summaryText = summary.querySelectorAll('h3, p');
    const summaryCanvas = summary.querySelector('canvas');
    const summaryContext = summaryCanvas.getContext('2d');
    const introTitle = intro.querySelector('h2');
    const introCanvas = intro.querySelector('canvas');
    const introContext = introCanvas.getContext('2d');
    const cards = [...stage.querySelectorAll('.coco-process__card')];
    const motion = gsap.matchMedia();

    motion.add('(prefers-reduced-motion: no-preference) and (min-height: 360px)', () => {
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      const scene = new THREE.Scene();
      const backgroundColor = new THREE.Color(getComputedStyle(section).backgroundColor);
      scene.fog = new THREE.FogExp2(backgroundColor, 0.072);
      scene.add(new THREE.HemisphereLight(0xffebba, 0x443a2b, 2.5));
      const light = new THREE.DirectionalLight(0xffefe0, 3.2);
      light.position.set(-8, 10, 4);
      scene.add(light);

      const curve = new THREE.CatmullRomCurve3(
        roadPoints.map(([x, z]) => new THREE.Vector3(x, 0, z)),
        true,
      );
      const { markers, firstStopLabel, deliveryLabel } = createRoad(scene, curve);
      const ripples = createDeliveryRipples(markers[0]);
      scene.add(...ripples);
      const icons = steps.map((_, index) => createStopIcon(curve, markers[index % lastStop], index));
      scene.add(...icons);
      const overlay = cards[0].parentElement;
      const projected = new THREE.Vector3();
      let width = 0;
      let height = 0;
      let cardWidth = 0;
      let cardHeight = 0;
      let anchors = [];

      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 70);
      const progress = { value: 0 };
      const popup = { opacity: 0, offset: 0 };
      const deliveryEffect = { value: 0 };
      const introEffect = { value: 0 };
      const summaryEffect = { value: 0 };
      const wrap = gsap.utils.wrap(0, 1);
      const clamp = gsap.utils.clamp(0, 1);
      const fadeEase = gsap.parseEase('power2.out');
      let visibleCards = [];
      let entrance = 0;

      function drawIntroLine() {
        if (!introContext) return;
        const { width, height } = introCanvas;
        introContext.clearRect(0, 0, width, height);
        if (!introEffect.value) return;

        introContext.save();
        introContext.beginPath();
        introContext.rect(0, 0, width * introEffect.value, height);
        introContext.clip();
        introContext.beginPath();
        introContext.moveTo(width * 0.04, height * 0.7);
        introContext.bezierCurveTo(width * 0.37, height * 0.7, width * 0.63, height * 0.3, width * 0.96, height * 0.3);
        introContext.strokeStyle = '#b78200';
        introContext.lineWidth = Math.max(2, height * 0.035);
        introContext.lineCap = 'round';
        introContext.setLineDash([width * 0.035, width * 0.027]);
        introContext.stroke();
        introContext.restore();
      }

      function drawSummaryRipples() {
        if (!summaryContext) return;
        const { width, height } = summaryCanvas;
        summaryContext.clearRect(0, 0, width, height);
        const radius = Math.min(width, height) * 0.55;
        summaryContext.strokeStyle = '#b78200';
        summaryContext.lineWidth = Math.max(1, width / 900);
        for (let index = 0; index < 4; index++) {
          const wave = clamp(summaryEffect.value * 1.5 - index * 0.18);
          summaryContext.globalAlpha = Math.sin(wave * Math.PI) * 0.38;
          summaryContext.beginPath();
          summaryContext.arc(width / 2, height / 2, radius * (0.24 + wave * 0.76), 0, Math.PI * 2);
          summaryContext.stroke();
        }
        summaryContext.globalAlpha = 1;
      }

      function positionCamera(position, fraction) {
        const routePosition = wrap((position === 1 ? 0 : position) - 0.038);
        const eye = curve.getPointAt(routePosition);
        const focusPosition = wrap(routePosition + 0.065);
        const focus = curve.getPointAt(focusPosition);
        const heading = curve.getTangentAt(focusPosition);
        const roadsideFraming = clamp((0.85 - camera.aspect) / 0.4) * 2.5;
        focus.x += heading.z * roadsideFraming;
        focus.z -= heading.x * roadsideFraming;
        const zoom = Math.sin(fraction * Math.PI);
        const mobile = width <= 640;
        const eyeHeight = mobile ? 4.5 : 2.55;
        camera.position.set(eye.x, eyeHeight + zoom * 0.42, eye.z);
        camera.lookAt(focus.x, mobile ? 0 : 0.82, focus.z);
        camera.zoom = 1.12 - zoom * 0.14;
        camera.updateProjectionMatrix();
        camera.updateMatrixWorld();
      }

      function draw() {
        const position = progress.value;
        const stop = position * lastStop;
        const fraction = stop - Math.floor(stop);
        positionCamera(position, fraction);
        const active = Math.round(stop);
        const approachingDelivery = position > deliveryStart;
        firstStopLabel.visible = !approachingDelivery;
        deliveryLabel.visible = approachingDelivery;
        icons.forEach((icon, index) => {
          icon.visible = index === 0 ? !approachingDelivery : index !== lastStop || approachingDelivery;
        });
        ripples.forEach((ring, index) => {
          const wave = clamp((deliveryEffect.value - index * 0.2) / 0.8);
          ring.visible = position === 1 && wave > 0 && wave < 1;
          ring.scale.setScalar(0.3 + fadeEase(wave) * 1.1);
          ring.material.opacity = Math.sin(wave * Math.PI) * 0.7;
        });
        renderer.render(scene, camera);
        const opacity = fadeEase(active === 0 ? Math.min(popup.opacity, entrance) : popup.opacity);
        for (let index = 0; index < cards.length; index++) {
          cards[index].classList.toggle('coco-process__chat--playing',
            active === index && opacity > 0 && ScrollTrigger.isInViewport(stage));
        }
        visibleCards.forEach((index) => {
          if (index !== active) gsap.set(cards[index], { autoAlpha: 0 });
        });
        const anchor = anchors[active];
        if (anchor) {
          const offset = active === 0 && entrance < 1 ? (1 - fadeEase(entrance)) * 46 : popup.offset;
          const top = gsap.utils.clamp(anchor.inset, Math.max(anchor.inset, height - cardHeight - 16),
            anchor.top + offset);
          overlay.style.left = anchor.left + 'px';
          overlay.style.top = top + 'px';
        }
        gsap.set(cards[active], {
          autoAlpha: opacity,
        });
        visibleCards = [active];
        drawIntroLine();
        drawSummaryRipples();
      }

      function resize() {
        const { clientWidth, clientHeight } = stage;
        if (!clientWidth || !clientHeight) return;
        width = clientWidth;
        height = clientHeight;
        cardWidth = overlay.offsetWidth;
        cardHeight = overlay.offsetHeight;
        camera.aspect = clientWidth / clientHeight;
        camera.fov = camera.aspect < 0.85 ? 66 : 55;
        anchors = steps.map((_, index) => {
          if (width <= 640) {
            return {
              inset: 12,
              left: (width - cardWidth) / 2,
              top: Math.max(12, (height - cardHeight) * 0.64),
            };
          }
          positionCamera(index / lastStop, 0);
          projected.copy(markers[index % lastStop]);
          projected.y += milestoneHeight * milestoneScale;
          projected.project(camera);
          const markerX = (projected.x + 1) * width / 2;
          const markerY = (1 - projected.y) * height / 2;
          const inset = index === 0 ? 32 : 12;
          const chatOffset = index === 0 ? Math.min(82, width * 0.075) : 0;
          return {
            inset,
            left: gsap.utils.clamp(12, Math.max(12, width - cardWidth - 12),
              markerX - cardWidth / 2 + chatOffset),
            top: gsap.utils.clamp(inset, Math.max(inset, height - cardHeight - 16), markerY - cardHeight - 35),
          };
        });
        renderer.setSize(clientWidth, clientHeight, false);
        const pixelRatio = renderer.getPixelRatio();
        introCanvas.width = Math.round(introCanvas.clientWidth * pixelRatio);
        introCanvas.height = Math.round(introCanvas.clientHeight * pixelRatio);
        summaryCanvas.width = Math.round(clientWidth * pixelRatio);
        summaryCanvas.height = Math.round(clientHeight * pixelRatio);
        draw();
      }

      section.classList.add('coco-process--ride');
      gsap.set(cards, { autoAlpha: 0 });
      gsap.set(canvas, { autoAlpha: 0 });
      gsap.set(summary, { autoAlpha: 0 });
      gsap.set(summaryText, { autoAlpha: 0, y: 16 });
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(stage);

      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        end: 'top 24%',
        onUpdate: (trigger) => {
          entrance = trigger.progress;
          if (progress.value === 0) draw();
        },
      });

      const timeline = gsap.timeline({
        onUpdate: draw,
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => '+=' + Math.round(stage.clientHeight * 10),
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });
      const hold = {};
      timeline
        .from(introTitle, { y: 18, duration: 0.35, ease: 'power2.out' })
        .to(introEffect, { value: 1, duration: 0.45, ease: 'power2.out' }, '<')
        .to(hold, { duration: 0.25 })
        .to(intro, { autoAlpha: 0, duration: 0.4, ease: 'power2.out' })
        .to(canvas, { autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, '<')
        .to(popup, { opacity: 1, duration: 0.28, ease: 'power2.out' }, '<0.2')
        .to(hold, { duration: 0.45 });
      for (let index = 1; index <= lastStop; index++) {
        const driveDuration = index === lastStop ? 1.25 : 0.68;
        timeline.to(popup, { opacity: 0, offset: -20, duration: 0.16, ease: 'none' })
          .to(progress, { value: index / lastStop, duration: driveDuration, ease: 'sine.inOut' })
          .set(popup, { offset: 46 })
          .to(popup, { opacity: 1, offset: 0, duration: 0.28, ease: 'power2.out' });
        if (index === lastStop) {
          timeline.to(deliveryEffect, { value: 1, duration: 0.75, ease: 'none' }, '<');
        }
        timeline.to(hold, { duration: 0.45 });
      }
      timeline
        .to(popup, { opacity: 0, duration: 0.25 })
        .to(canvas, { autoAlpha: 0, duration: 0.4 }, '<')
        .to(summary, { autoAlpha: 1, duration: 0.4 }, '<0.12')
        .to(summaryEffect, { value: 1, duration: 1, ease: 'none' }, '<')
        .to(summaryText, {
          autoAlpha: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.26,
          ease: 'power2.out',
        }, '<0.16');

      return () => {
        observer.disconnect();
        // matchMedia reverts the timeline and its pin before this cleanup runs.
        gsap.set(cards, { clearProps: 'opacity,visibility,transform' });
        gsap.set([canvas, intro, summary], { clearProps: 'opacity,visibility' });
        gsap.set(summaryText, { clearProps: 'opacity,visibility,transform' });
        gsap.set(introTitle, { clearProps: 'opacity,visibility,transform' });
        cards.forEach((card) => card.classList.remove('coco-process__chat--playing'));
        overlay.style.removeProperty('left');
        overlay.style.removeProperty('top');
        section.classList.remove('coco-process--ride');
        const resources = new Set();
        scene.traverse((object) => {
          const { geometry, material } = object;
          if (geometry) resources.add(geometry);
          if (material) resources.add(material);
          if (material?.map) resources.add(material.map);
        });
        resources.forEach((resource) => resource.dispose());
        renderer.dispose();
      };
    });

    return () => motion.revert();
  }, []);

  return (
    <section ref={sectionRef} id="process" className="coco-process" aria-labelledby="process-title">
      <div ref={stageRef} className="coco-process__stage">
        <canvas ref={canvasRef} className="coco-process__canvas" aria-hidden="true" />
        <div ref={introRef} className="coco-process__intro">
          <h2 id="process-title">Our Process</h2>
          <canvas className="coco-process__intro-line" aria-hidden="true" />
        </div>
        <ol className="coco-process__steps">
          {steps.map(([title], index) => (
            <li key={title} className="coco-process__card coco-process__chat" aria-label={title}>
              <p className="coco-process__mobile-step">{title}</p>
              <ProcessChat index={index} />
            </li>
          ))}
        </ol>
        <div ref={summaryRef} className="coco-process__summary">
          <canvas className="coco-process__summary-ripples" aria-hidden="true" />
          <h3>Delivery confirmed</h3>
          <p>The driver confirms delivery in WhatsApp, and the order is marked as delivered.</p>
        </div>
      </div>
    </section>
  );
}
