import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import PillActionButton from './components/PillActionButton';
import ScrollRevealText from './components/ScrollRevealText';
import LoadingScreen from './components/LoadingScreen';
import ProductFaq from './components/ProductFaq';
import CocoStickRoll from './components/CocoStickRoll';
import SupplyRoutes from './components/SupplyRoutes';
import QuoteSection from './components/QuoteSection';
import SiteFooter from './components/SiteFooter';

gsap.registerPlugin(ScrollTrigger);

const HERO_TITLE = 'Processed Coco Broom Sticks for India and Overseas';
const ABOUT_TEXT =
  'We serve businesses that source coconut broom sticks for manufacturing, wholesale, and distribution. Whether you need a bulk shipment within India or an export consignment, we can discuss your product specifications, packing preferences, and delivery requirements before confirming your order.';
const ABOUT_IMAGES = [
  { src: '/images/about_1.jpg', alt: 'Processed coco broom sticks sorting and grading' },
  { src: '/images/about_2.jpg', alt: 'Bundled coconut leaf midrib broom sticks' },
  { src: '/images/about_3.jpg', alt: 'Export-grade coco broom stick bundles' },
  { src: '/images/about_4.jpg', alt: 'Bulk packaging of processed coco broom sticks' },
  { src: '/images/about_5.jpg', alt: 'Domestic and international shipment preparation' },
];
const SUPPLY_STATS = [
  { label: 'Bundles Supplied', value: '3.258.254+' },
  { label: 'Active Corridors', value: '120' },
  { label: 'Metric Tons Moved', value: '948.500' },
  { label: 'On-Time Dispatch', value: '99.4%' },
];
const SERVE_CARDS = [
  {
    label: 'Manufacturers',
    gridClass: 'lg:col-start-1',
    icon: (
      <>
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </>
    ),
  },
  {
    label: 'Wholesalers',
    gridClass: 'lg:col-start-3',
    icon: (
      <>
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </>
    ),
  },
  {
    label: 'Importers',
    gridClass: 'lg:col-start-4',
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </>
    ),
  },
  {
    label: 'Distributors',
    gridClass: 'lg:col-start-6',
    icon: (
      <>
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </>
    ),
  },
  {
    label: 'Across India',
    gridClass: 'lg:col-start-2 lg:row-start-2',
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    label: 'Export Markets',
    gridClass: 'lg:col-start-3 lg:row-start-2',
    icon: (
      <>
        <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
        <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
        <path d="M12 10v4" />
        <path d="M12 2v3" />
      </>
    ),
  },
  {
    label: 'Bulk Supply',
    gridClass: 'lg:col-start-5 lg:row-start-2',
    icon: (
      <>
        <path d="m7.5 4.27 9 5.15" />
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </>
    ),
  },
  {
    label: 'Coco Midribs',
    gridClass: 'lg:col-start-6 lg:row-start-2',
    icon: (
      <>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </>
    ),
  },
  {
    label: 'Flexible Packing',
    gridClass: 'lg:col-start-2 lg:row-start-3',
    icon: (
      <>
        <path d="M16.5 9.4 7.55 4.24" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path d="M12 22V12" />
      </>
    ),
  },
  {
    label: 'Custom Lengths',
    gridClass: 'lg:col-start-4 lg:row-start-3',
    icon: <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
];
const SUPPLY_SLIDES = [
  {
    category: 'Across India',
    origin: 'Supply: Domestic Bulk',
    destination: 'Serve: Broom Manufacturers & Wholesalers',
    title: 'Bulk coco broom stick supply across India',
    description:
      'Serving broom manufacturers, wholesalers, and distributors looking to source processed coco broom sticks in bulk.',
    tag: 'Pan-India Dispatch',
    image: '/images/about_1.jpg',
  },
  {
    category: 'International Markets',
    origin: 'Supply: Export Consignments',
    destination: 'Serve: Importers & Distributors',
    title: 'Export shipments from India to overseas buyers',
    description:
      'Connecting importers and international distributors with consistent processed coconut broom sticks from India.',
    tag: 'Export Ready',
    image: '/images/about_3.jpg',
  },
  {
    category: 'Specifications',
    origin: 'Length: Custom Sizes',
    destination: 'Packing: Tailored Bundles',
    title: 'Matched to your stick length & packing needs',
    description:
      'Discuss your preferred stick length, order quantity, and packing preferences before confirming your shipment.',
    tag: 'Custom Specs',
    image: '/images/about_4.jpg',
  },
  {
    category: 'Bulk Orders',
    origin: 'Quality: Leaf Midribs',
    destination: 'Support: Spec & Photo Review',
    title: 'Consistent grading for traditional brooms',
    description:
      'Prepared for manufacturing traditional coconut brooms for courtyards, outdoor areas, and rough surfaces.',
    tag: 'Wholesale Supply',
    image: '/images/about_5.jpg',
  },
];

export default function App() {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const headerRef = useRef(null);
  const headerVisibleRef = useRef(true);
  const statNumberRef = useRef(null);
  const statProgressRef = useRef(null);
  const leftArcPathRef = useRef(null);
  const leftArcDotRef = useRef(null);
  const rightArcPathRef = useRef(null);
  const rightArcDotRef = useRef(null);
  const serveWaveRef = useRef(null);
  const qualityWaveRef = useRef(null);
  const productArcRef = useRef(null);
  const carouselTrackRef = useRef(null);
  const dragStartXRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeStatIndex, setActiveStatIndex] = useState(2);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const productArc = productArcRef.current;
    const productArcSvg = productArc.ownerSVGElement;
    const productAnchors = [...productArcSvg.parentElement.querySelectorAll('.product-card-anchor')];

    const updateProductArc = () => {
      const bounds = productArcSvg.getBoundingClientRect();
      const anchors = productAnchors.map((anchor) => {
        const dot = anchor.getBoundingClientRect();
        return [dot.left + dot.width / 2 - bounds.left, dot.top + dot.height / 2 - bounds.top];
      });

      if (productAnchors[0].offsetParent.offsetLeft === productAnchors[1].offsetParent.offsetLeft) {
        const [[x, firstY], , [, lastY]] = anchors;
        productArc.setAttribute('d', `M ${x} ${firstY} V ${lastY}`);
        return;
      }

      const points = [[0, bounds.height], ...anchors, [bounds.width, 0]];
      const segments = points.slice(1).map(([x, y], index) => {
        const [previousX, previousY] = points[index];
        const handle = (x - previousX) * 0.42;
        return `C ${previousX + handle} ${previousY} ${x - handle} ${y} ${x} ${y}`;
      });
      productArc.setAttribute('d', `M 0 ${bounds.height} ${segments.join(' ')}`);
    };

    const productArcObserver = new ResizeObserver(updateProductArc);
    productArcObserver.observe(productArcSvg);
    productAnchors.forEach((anchor) => productArcObserver.observe(anchor.offsetParent));
    updateProductArc();

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.from('.hero-header', {
        y: -18,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-content-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero headline word-by-word kinetic reveal
      gsap.fromTo(
        '.hero-word',
        { y: 18, opacity: 0, color: '#ffc200' },
        {
          y: 0,
          opacity: 1,
          color: '#f0efe9',
          duration: 0.7,
          stagger: 0.055,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Scroll-triggered word-by-word color sweep reveal
      const scrollWords = gsap.utils.toArray('.scroll-reveal-word');
      if (scrollWords.length) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.scroll-reveal-text',
            start: 'top 85%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        });

        tl.fromTo(
          scrollWords,
          { color: '#dcd9cf', opacity: 0.35 },
          {
            color: '#ffc200',
            opacity: 0.85,
            stagger: 0.035,
            duration: 0.35,
            ease: 'none',
          }
        ).to(
          scrollWords,
          {
            color: '#292929',
            opacity: 1,
            stagger: 0.035,
            duration: 0.45,
            ease: 'none',
          },
          0.18
        );
      }

      // About stats intro text, cards, sparklines, and counters
      const statsTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.about-stats-col',
          start: 'top 84%',
          once: true,
        },
      });

      statsTl.from('.about-stats-intro', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      statsTl.from(
        '.about-stat-card',
        {
          y: 28,
          opacity: 0,
          scale: 0.97,
          duration: 0.7,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        '-=0.35'
      );

      gsap.utils.toArray('.stat-line').forEach((line, idx) => {
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        statsTl.to(
          line,
          {
            strokeDashoffset: 0,
            duration: 0.95,
            ease: 'power2.out',
          },
          0.25 + idx * 0.08
        );
      });

      statsTl.from(
        '.stat-dot',
        {
          scale: 0,
          opacity: 0,
          transformOrigin: 'center center',
          duration: 0.45,
          stagger: 0.15,
          ease: 'back.out(2)',
          clearProps: 'transform,opacity',
        },
        '-=0.35'
      );

      gsap.utils.toArray('.stat-counter').forEach((el) => {
        const targetVal = Number(el.getAttribute('data-target') || 0);
        const obj = { val: 0 };
        statsTl.to(
          obj,
          {
            val: targetVal,
            duration: 1.2,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Math.round(obj.val).toLocaleString('en-US');
            },
          },
          0.3
        );
      });

      // About right-side 5 stacked images sliding in from the side on scroll
      const stackCards = gsap.utils.toArray('.about-stack-card');
      if (stackCards.length > 1) {
        gsap.set(stackCards[0], { xPercent: 0, scale: 1, opacity: 1 });
        gsap.set(stackCards.slice(1), { xPercent: 105, scale: 0.96, opacity: 0.2 });

        gsap.from(stackCards[0], {
          xPercent: 35,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-stack-wrap',
            start: 'top 85%',
            once: true,
          },
        });

        const stackTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#about',
            start: 'top 55%',
            end: 'bottom 85%',
            scrub: 0.85,
          },
        });

        stackCards.slice(1).forEach((card, i) => {
          const prevCard = stackCards[i];
          const stepStart = i * 1.1;

          stackTl
            .to(
              card,
              {
                xPercent: 0,
                scale: 1,
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
              },
              stepStart
            )
            .to(
              prevCard,
              {
                scale: 0.94,
                opacity: 0.45,
                duration: 1,
                ease: 'power2.out',
              },
              stepStart
            );
        });
      }
      // Top-left & bottom-right exact arc draw-in (2s on scroll)
      [leftArcPathRef.current, rightArcPathRef.current].forEach((arcEl) => {
        if (!arcEl) return;
        const drawLen = arcEl.getTotalLength();
        gsap.set(arcEl, {
          strokeDasharray: drawLen,
          strokeDashoffset: drawLen,
        });
        gsap.to(arcEl, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#product',
            start: 'top 80%',
            once: true,
          },
        });
      });

      // WHO WE SERVE (#supply) wave draw + staggered brick cards
      const serveWave = serveWaveRef.current;
      if (serveWave) {
        const waveLen = serveWave.getTotalLength();
        gsap.set(serveWave, {
          strokeDasharray: waveLen,
          strokeDashoffset: waveLen,
        });
        gsap.to(serveWave, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#supply',
            start: 'top 78%',
            end: 'bottom 55%',
            scrub: 0.75,
          },
        });
      }

      gsap.from('.serve-intro', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#supply',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.serve-card', {
        y: 28,
        opacity: 0,
        scale: 0.95,
        duration: 0.65,
        stagger: 0.065,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.serve-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // OUR PRODUCT & QUALITY (#quality) scroll reveal + parallax + wave draw
      gsap.from('.quality-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#quality',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.quality-glass-badge', {
        x: -24,
        opacity: 0,
        duration: 0.7,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.quality-card-wrap',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.quality-frosted-wave', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.quality-card-wrap',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.fromTo(
        '.quality-parallax-img',
        { yPercent: -7, scale: 1.12 },
        {
          yPercent: 7,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.quality-card-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      const qualityWave = qualityWaveRef.current;
      if (qualityWave) {
        const qLen = qualityWave.getTotalLength();
        gsap.set(qualityWave, {
          strokeDasharray: qLen,
          strokeDashoffset: qLen,
        });
        gsap.to(qualityWave, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#quality',
            start: 'top 75%',
            once: true,
          },
        });
      }

      // OUR PRODUCT (#our-product) background arc + parallax cards
      gsap.from('.product-text-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#our-product',
          start: 'top 80%',
          once: true,
        },
      });

      const productMotion = gsap.matchMedia();
      productMotion.add('(min-width: 768px)', () => {
        gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          onUpdate: updateProductArc,
          scrollTrigger: {
            trigger: '#our-product',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
          .fromTo('.product-bg-img', { yPercent: -9, scale: 1.2 }, { yPercent: 9 }, 0)
          .fromTo('.product-card-left', { xPercent: 18, y: 64 }, { xPercent: -10, y: -36 }, 0)
          .fromTo('.product-card-center', { xPercent: 12, y: 34 }, { xPercent: -8, y: -44 }, 0)
          .fromTo('.product-card-right', { xPercent: 16, y: 36 }, { xPercent: -8, y: -52 }, 0);
      });

      gsap.from('.product-chart-reveal', {
        attr: { width: 0 },
        ease: 'none',
        scrollTrigger: {
          trigger: '.product-card-center',
          start: 'top 85%',
          end: 'center 45%',
          scrub: 0.4,
        },
      });

      gsap.utils.toArray('#faq .faq-reveal').forEach((element, idx) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          delay: (idx % 4) * 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const deliveryMotion = gsap.matchMedia();
      deliveryMotion.add({
        wide: '(min-width: 768px)',
        narrow: '(width < 768px)',
        tall: '(min-height: 760px)',
      }, ({ conditions }) => {
        const { wide, tall } = conditions;
        const details = document.querySelector('#delivery-details');
        const photo = details.querySelector('.delivery-photo');
        const cards = [...details.querySelectorAll('.delivery-card')];
        const routes = details.querySelector('.delivery-routes');
        const highlight = routes.querySelector('.delivery-route');
        gsap.set([photo, ...cards], { transformPerspective: 850 });

        if (!wide) {
          gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: details,
              start: 'top 95%',
              end: 'clamp(top 12%)',
              scrub: 0.35,
            },
          })
            .fromTo(routes, { yPercent: 2.5 }, { yPercent: -2.5 }, 0)
            .from(highlight, { attr: { "stroke-dashoffset": 1 } }, 0);

          [photo, ...cards].forEach((element, index) => {
            gsap.from(element, {
              opacity: 0,
              y: 28,
              x: index === 0 ? 0 : (index % 2 ? 30 : -30),
              rotationY: index === 0 ? 0 : (index % 2 ? 14 : -14),
              ease: 'none',
              scrollTrigger: {
                trigger: element,
                start: 'top 94%',
                end: 'clamp(top 68%)',
                scrub: 0.3,
              },
            });
          });
          return;
        }

        const pin = tall && details.offsetHeight < window.innerHeight - 48;
        const reveal = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: details,
            start: pin ? 'top 32px' : 'top 72%',
            end: pin ? '+=480' : 'clamp(top 12%)',
            pin,
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        reveal
          .from(photo, { y: 22, scale: 0.93, rotationX: -11, duration: 0.45 }, 0)
          .from(cards, {
            opacity: 0.45,
            x: (_, card) => photo.offsetLeft + photo.offsetWidth / 2 - card.offsetLeft - card.offsetWidth / 2,
            y: (_, card) => (photo.offsetTop + photo.offsetHeight / 2 - card.offsetTop - card.offsetHeight / 2) * 0.65,
            z: -90,
            scale: 0.76,
            rotationY: (_, card) => card.dataset.side === 'left' ? 36 : -36,
            stagger: (index) => (index % 2) * 0.2,
            duration: 0.8,
          }, 0.12)
          .fromTo(routes, { yPercent: 2.5 }, { yPercent: -2.5, duration: 1.12 }, 0)
          .from(highlight, { attr: { "stroke-dashoffset": 1 }, duration: 0.9 }, 0.04);
      });

      gsap.from('#site-footer .footer-reveal', {
        y: 22,
        opacity: 0,
        stagger: 0.085,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#site-footer',
          start: 'top 85%',
          once: true,
        },
      });

      // DOMESTIC SUPPLY AND EXPORT (#domestic-export)
      gsap.from('.domestic-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#domestic-export',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.domestic-col-left',
        { y: 35 },
        {
          y: -35,
          ease: 'none',
          scrollTrigger: {
            trigger: '#domestic-export',
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '.domestic-col-right',
        { y: 50 },
        {
          y: -25,
          ease: 'none',
          scrollTrigger: {
            trigger: '#domestic-export',
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.domestic-bar', {
        scaleY: 0,
        transformOrigin: 'bottom center',
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.domestic-bar-card',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.utils.toArray('.page-text-reveal, .page-card-reveal, .page-card-fade').forEach((element) => {
        const fadeOnly = element.classList.contains('page-card-fade');
        const card = fadeOnly || element.classList.contains('page-card-reveal');
        gsap.from(element, {
          opacity: 0,
          ...(fadeOnly ? {} : { y: card ? 42 : 24, scale: card ? 0.97 : 1 }),
          duration: card ? 0.8 : 0.65,
          ease: 'power3.out',
          clearProps: fadeOnly ? 'opacity' : 'opacity,transform',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Quote section golden route dash glide
      gsap.utils.toArray('.quote-route-glide').forEach((routePath, idx) => {
        gsap.fromTo(
          routePath,
          { strokeDashoffset: idx === 0 ? 1 : 0 },
          {
            strokeDashoffset: idx === 0 ? 0 : 1,
            duration: 6.5 + idx * 1.2,
            repeat: -1,
            ease: 'none',
          }
        );
      });
    }, rootRef);

    // Side curved arcs: normal continuous motion + faster on scroll (smooth fade at ends)
    const leftPath = leftArcPathRef.current;
    const leftDot = leftArcDotRef.current;
    const rightPath = rightArcPathRef.current;
    const rightDot = rightArcDotRef.current;

    let arcBoost = 0;
    const onArcScroll = ({ velocity, scroll, direction }) => {
      arcBoost = Math.min(Math.abs(velocity) * 0.0012, 0.018);

      const headerEl = headerRef.current;
      if (!headerEl) return;
      if (scroll < 80 || direction === -1) {
        if (!headerVisibleRef.current) {
          headerVisibleRef.current = true;
          gsap.to(headerEl, {
            yPercent: 0,
            opacity: 1,
            duration: 0.35,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }
      } else if (direction === 1 && scroll > 100) {
        if (headerVisibleRef.current) {
          headerVisibleRef.current = false;
          setMobileMenuOpen(false);
          gsap.to(headerEl, {
            yPercent: -130,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      }
    };
    lenis.on('scroll', onArcScroll);

    const arcState = { left: 0.25, right: 0.45 };
    const leftLen = leftPath ? leftPath.getTotalLength() : 0;
    const rightLen = rightPath ? rightPath.getTotalLength() : 0;
    const footerRoute = rootRef.current.querySelector('.footer-route');
    const footerMarkers = rootRef.current.querySelectorAll('.footer-marker');
    const footerLength = footerRoute.getTotalLength();
    let footerProgress = 0.16;


    const tickArcs = (_time, deltaTime) => {
      const dtFactor = Math.min((deltaTime || 16.67) / 16.67, 3);
      const step = (0.00055 + arcBoost) * dtFactor;
      arcBoost *= Math.pow(0.92, dtFactor);

      if (leftPath && leftDot && leftLen > 0) {
        arcState.left = (arcState.left + step) % 1;
        const pt = leftPath.getPointAtLength(arcState.left * leftLen);
        const edgeFade = Math.min(1, Math.sin(arcState.left * Math.PI) * 3.5);
        leftDot.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        leftDot.style.opacity = edgeFade.toFixed(3);
      }

      if (rightPath && rightDot && rightLen > 0) {
        arcState.right = (arcState.right + step * 1.15) % 1;
        const pt = rightPath.getPointAtLength(arcState.right * rightLen);
        const edgeFade = Math.min(1, Math.sin(arcState.right * Math.PI) * 3.5);
        rightDot.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        rightDot.style.opacity = edgeFade.toFixed(3);
      }
      if (!prefersReducedMotion && footerLength > 0) {
        footerProgress = (footerProgress + (0.00055 + arcBoost * 0.3) * dtFactor) % 1;
        footerMarkers.forEach((marker, index) => {
          const progress = (footerProgress + index / footerMarkers.length) % 1;
          const point = footerRoute.getPointAtLength(progress * footerLength);
          const x = point.x / 1200;
          marker.style.left = (x * 100).toFixed(2) + '%';
          marker.style.top = (point.y / 140 * 100).toFixed(2) + '%';
          marker.style.opacity = gsap.utils.clamp(0, 1, Math.min(x, 1 - x) * 18).toFixed(3);
        });
      }
    };

    gsap.ticker.add(tickArcs);

    return () => {
      lenis.off('scroll', onArcScroll);
      gsap.ticker.remove(tickArcs);
      productArcObserver.disconnect();
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Rolling number + progress bar animation for the #e7e5dc metrics section
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const numberEl = statNumberRef.current;
    const progressEl = statProgressRef.current;

    if (!prefersReducedMotion && numberEl) {
      const digits = numberEl.querySelectorAll('.stat-digit');
      if (digits.length) {
        gsap.fromTo(
          digits,
          { yPercent: 95, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.045,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }

    if (!progressEl) return;

    const tween = gsap.fromTo(
      progressEl,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 4.5,
        ease: 'none',
        transformOrigin: 'left center',
        onComplete: () => {
          setActiveStatIndex((prev) => (prev + 1) % SUPPLY_STATS.length);
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeStatIndex]);

  // Smooth GSAP slide transition for the Supply & Export carousel
  useEffect(() => {
    const track = carouselTrackRef.current;
    if (!track || !track.children.length) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
    const progress = SUPPLY_SLIDES.length > 1 ? activeSlide / (SUPPLY_SLIDES.length - 1) : 0;
    const targetX = progress * maxScroll;
    gsap.to(track, {
      x: -targetX,
      duration: 0.65,
      ease: 'power3.out',
    });
  }, [activeSlide]);

  const handleCarouselPointerDown = (e) => {
    dragStartXRef.current = e.clientX;
  };

  const handleCarouselPointerUp = (e) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setActiveSlide((prev) => Math.min(prev + 1, SUPPLY_SLIDES.length - 1));
    } else {
      setActiveSlide((prev) => Math.max(prev - 1, 0));
    }
  };

  const navLinks = [
    { label: 'Home', href: '#top', hasPlus: true },
    { label: 'About', href: '#about', hasPlus: true },
    { label: 'Product', href: '#product', hasPlus: false },
    { label: 'Supply & Export', href: '#supply', hasPlus: false },
    { label: 'Bulk Orders', href: '#quote', hasPlus: false },
  ];

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 16,
      rotateX: -y * 16,
      z: 14,
      transformPerspective: 900,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleCardMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      z: 0,
      duration: 0.45,
      ease: 'power3.out',
    });
  };

  const scrollToHref = (e, href) => {
    if (!href?.startsWith('#')) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(href, { offset: -20 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#f0efe9] text-slate-800">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      {/* Smart Sticky Floating Header (Shows on Scroll Up) */}
      <header
        ref={headerRef}
        className="hero-header pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-[92%] pt-5 sm:pt-7 md:max-w-[82%] lg:max-w-[76%]"
      >
        <div className="pointer-events-auto relative flex items-center justify-between gap-6 rounded-full bg-white/95 px-5 py-2.5 shadow-xl shadow-purple-950/15 ring-1 ring-slate-200/80 backdrop-blur-md sm:px-7 sm:py-3">
          <a
            href="#top"
            onClick={(e) => scrollToHref(e, '#top')}
            className="flex items-center gap-2.5"
          >
            <span className="flex flex-col gap-0.5" aria-hidden="true">
              <span className="block h-1 w-5 -skew-x-12 rounded-full bg-[#ffc200]" />
              <span className="block h-1 w-4 -skew-x-12 rounded-full bg-[#ffc200]/85" />
              <span className="block h-1 w-3 -skew-x-12 rounded-full bg-[#ffc200]/70" />
            </span>
            <span className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              Sans Export
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToHref(e, item.href)}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#d9a400]"
              >
                <span>{item.label}</span>
                {item.hasPlus && <span className="text-xs text-slate-400">+</span>}
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#quote"
              onClick={(e) => scrollToHref(e, '#quote')}
              className="hidden items-center gap-2 rounded-full bg-[#ffc200] px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-[#eab200] lg:inline-flex"
            >
              <span>Contact Us</span>
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-100 p-2.5 text-slate-700 transition hover:bg-[#ffc200]/20 hover:text-slate-900 lg:hidden"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto mt-2 rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-slate-200/80 backdrop-blur-md lg:hidden">
            <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToHref(e, item.href)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 transition hover:bg-[#ffc200]/15 hover:text-slate-900"
                >
                  <span>{item.label}</span>
                  {item.hasPlus && <span className="text-xs text-slate-400">+</span>}
                </a>
              ))}
              <a
                href="#quote"
                onClick={(e) => scrollToHref(e, '#quote')}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ffc200] px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-[#eab200]"
              >
                <span>Contact Us</span>
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        <div className="p-4">
          <section
            aria-label="Hero"
            className="relative flex min-h-[calc(100vh-2rem)] w-full flex-col justify-between overflow-hidden rounded-xl bg-cover bg-[60%_center] bg-no-repeat sm:min-h-[calc(100vh-3rem)] sm:bg-center lg:min-h-[calc(100vh-2rem)]"
            style={{ backgroundImage: "url('/images/san_b.jpg')" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent"
            />
            <div aria-hidden="true" className="h-16 sm:h-20" />

            {/* Hero Bottom Content */}
            <div className="relative z-20 mx-auto w-full max-w-[90%] pb-10 pt-14 sm:pb-14 lg:pb-16">
              {/* Top Feature Highlights */}
              <div className="hero-content-stagger mb-7 flex flex-wrap items-center gap-6 sm:gap-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-[#f0efe9] ring-1 ring-white/25 backdrop-blur-sm">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                    </svg>
                  </span>
                  <div className="text-xs font-medium leading-snug text-[#f0efe9] sm:text-sm">
                    <p>Consistent</p>
                    <p>Quality Supply</p>
                  </div>
                </div>

                <div className="hidden h-8 w-px bg-white/20 sm:block" aria-hidden="true" />

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-[#f0efe9] ring-1 ring-white/25 backdrop-blur-sm">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                  </span>
                  <div className="text-xs font-medium leading-snug text-[#f0efe9] sm:text-sm">
                    <p>Bulk Orders</p>
                    <p>&amp; Exports</p>
                  </div>
                </div>
              </div>

              {/* Hero Heading */}
              <h1 className="max-w-2xl text-3xl font-semibold leading-[1.12] tracking-tight text-[#f0efe9] sm:text-5xl lg:text-[3.35rem]">
                {HERO_TITLE.split(' ').map((word, index) => (
                  <span key={index} className="hero-word mr-[0.26em] inline-block">
                    {word}
                  </span>
                ))}
              </h1>

              {/* Hero CTA Buttons */}
              <div className="hero-content-stagger mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#quote"
                  className="group inline-flex w-full items-center justify-between gap-3.5 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100 sm:w-auto sm:justify-start"
                >
                  <span>Request a Quote</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffc200] text-slate-900 transition-transform group-hover:translate-x-0.5">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </a>

                <a
                  href="#quote"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#f0efe9] backdrop-blur-sm transition hover:border-white/75 hover:bg-white/20 sm:w-auto"
                >
                  Enquire About Bulk Orders
                </a>
              </div>
            </div>

            {/* Bottom-Right Cutout Corner Box */}
            <div className="hero-content-stagger relative z-30 mt-4 hidden flex-col items-end md:absolute md:bottom-0 md:right-0 md:mt-0 md:flex">
              <span className="mb-3 pr-6 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f0efe9]/85">
                Scroll to Discover
              </span>

              <div className="relative w-[290px] rounded-tl-3xl bg-[#f0efe9] p-6 lg:w-[320px] lg:p-7">
                {/* Smooth inverted corner fillet (top-right) */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 right-0 h-5 w-5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M20 20H0C11.046 20 20 11.046 20 0V20Z" />
                </svg>


                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 -left-5 h-5 w-5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M20 20H0C11.046 20 20 11.046 20 0V20Z" />
                </svg>

                <a
                  href="#about"
                  aria-label="Learn more about Sans Export"
                  className="group inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ffc200] text-slate-900 shadow-sm transition hover:bg-[#eab200]"
                >
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>

                <p className="page-text-reveal mt-5 text-xs leading-relaxed text-slate-700 lg:text-[13px]">
                  Sans Export supplies processed coconut broom sticks to broom manufacturers, wholesalers, and distributors across India and in international markets. Share your required stick length, quantity, and destination, and we’ll discuss the right supply option for your business
                </p>
              </div>
            </div>
          </section>
        </div>
        <section id="about">
          <div className="mx-auto max-w-[98%] p-4 py-10 md:py-20">
            <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-stretch">
              <div className="w-full lg:w-[calc(50%_-_20px)]">
                <div className="scroll-reveal-text w-full font-medium text-lg leading-[137.39%] text-[#292929] sm:text-xl md:w-[88%] lg:w-[80%] lg:text-[1.4375rem]">
                  {ABOUT_TEXT.split(' ').map((word, index) => (
                    <span key={index} className="scroll-reveal-word mr-[0.26em] inline-block">
                      {word}
                    </span>
                  ))}
                </div>
                <div className="mt-10 sm:mt-14 lg:mt-20">
                  <PillActionButton label="About Us" href="#product" />
                </div>

                <div className="flex w-full justify-start lg:justify-center">
                  <div className="hidden lg:block lg:w-[40%] xl:w-[55%]"></div>
                  <div className="about-stats-col mt-10 w-full sm:mt-12 lg:w-auto">
                    <p className="about-stats-intro max-w-md text-sm leading-relaxed text-[#575650] sm:text-base">
                      Sans Export supplies processed coconut broom sticks for manufacturing, wholesale,
                      and distribution across India and overseas.
                    </p>

                    {/* Stat Card 1 */}
                    <div className="about-stat-card mt-6 flex items-center justify-between gap-4 rounded-2xl bg-[#e9e6dd] p-3.5 sm:gap-6 sm:p-4">
                      <svg
                        className="h-12 w-24 shrink-0 sm:h-14 sm:w-36 md:w-44"
                        viewBox="0 0 180 60"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          className="stat-line"
                          d="M6 48 C 22 48, 30 49, 44 45 C 58 41, 66 47, 82 43 C 102 38, 122 28, 152 10"
                          stroke="#b8b5ab"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          className="stat-line"
                          d="M6 40 C 22 40, 30 42, 44 38 C 58 34, 66 39, 82 35 C 102 30, 122 21, 152 6"
                          stroke="#ffc200"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                        <circle
                          className="stat-dot"
                          cx="155"
                          cy="6"
                          r="5"
                          fill="#e9e6dd"
                          stroke="#ffc200"
                          strokeWidth="2.5"
                        />
                      </svg>

                      <div className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <svg
                            className="h-4 w-4 text-[#ffc200]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M12 5v14m0 0-5-5m5 5 5-5" />
                          </svg>
                          <span
                            data-target="1847"
                            className="stat-counter text-base font-normal tracking-tight text-[#292929]"
                          >
                            1,847
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#6b6961]">
                          Bulk orders
                        </p>
                      </div>
                    </div>

                    {/* Stat Card 2 */}
                    <div className="about-stat-card mt-4 flex items-center justify-between gap-6 rounded-2xl bg-[#e9e6dd] p-3">
                      <svg
                        className="h-14 w-36 shrink-0 sm:w-44"
                        viewBox="0 0 180 60"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          className="stat-line"
                          d="M6 50 C 24 50, 36 47, 52 38 C 66 30, 78 36, 94 27 C 110 18, 124 23, 152 11"
                          stroke="#b8b5ab"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          className="stat-line"
                          d="M6 42 C 24 42, 36 39, 52 30 C 66 22, 78 28, 94 19 C 110 10, 124 15, 152 5"
                          stroke="#52524c"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle
                          className="stat-dot"
                          cx="155"
                          cy="5"
                          r="5"
                          fill="#e9e6dd"
                          stroke="#52524c"
                          strokeWidth="2.5"
                        />
                      </svg>

                      <div className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <svg
                            className="h-4 w-4 text-[#52524c]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M12 19V5m0 0-5 5m5-5 5 5" />
                          </svg>
                          <span
                            data-target="312"
                            className="stat-counter text-base font-normal tracking-tight text-[#292929]"
                          >
                            312
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#6b6961]">
                          Export Destinations
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="about-stack-wrap w-full lg:w-[calc(50%_-_20px)]">
                <div className="lg:sticky lg:top-24">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e9e6dd] shadow-xl sm:aspect-[5/4] sm:rounded-3xl lg:aspect-square">
                    {ABOUT_IMAGES.map((img, idx) => (
                      <div
                        key={img.src}
                        style={{ zIndex: idx + 1 }}
                        className="about-stack-card absolute inset-0 h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
                        />
                        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#292929] shadow-sm backdrop-blur-sm">
                          <span className="h-2 w-2 rounded-full bg-[#ffc200]" />
                          0{idx + 1} / 0{ABOUT_IMAGES.length}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Supply Metrics Showcase Section (#e7e5dc) */}
        <section
          id="product"
          className="relative overflow-hidden bg-[#e7e5dc] py-10 text-[#292929] sm:py-32 lg:py-40"
        >
          {/* Top-Left Exact #FFC200 Arc SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 467 301"
            fill="none"
            overflow="visible"
            aria-hidden="true"
            data-draw="true"
            data-draw-duration="2"
            className="home-a-impact-path-top-icon pointer-events-none absolute left-0 top-0 w-[260px] sm:w-[380px] lg:w-[467px]"
          >
            <path
              ref={leftArcPathRef}
              d="M1.73462 300C58.7346 200.667 231.435 2 466.235 2"
              stroke="#FFC200"
              strokeWidth="4"
            />
            <g ref={leftArcDotRef}>
              {/* Floating rounded-square package icon */}
              <g transform="translate(-44, -54)">
                <rect
                  x="0"
                  y="0"
                  width="36"
                  height="36"
                  rx="9"
                  fill="#f4f2eb"
                  stroke="rgba(0, 0, 0, 0.05)"
                  strokeWidth="1"
                />
                <g
                  transform="translate(8, 8)"
                  fill="none"
                  stroke="#ffc200"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17.5 6.7a1.7 1.7 0 0 0-.8-1.45L10.83 1.9a1.7 1.7 0 0 0-1.66 0L3.3 5.25a1.7 1.7 0 0 0-.8 1.45v6.6a1.7 1.7 0 0 0 .8 1.45l5.87 3.35a1.7 1.7 0 0 0 1.66 0l5.87-3.35a1.7 1.7 0 0 0 .8-1.45Z" />
                  <path d="m2.75 5.8 7.25 4.2 7.25-4.2" />
                  <path d="M10 18.3V10" />
                  <path d="m6.25 3.6 7.5 4.3" />
                </g>
              </g>
              <circle
                cx="0"
                cy="0"
                r="13"
                fill="rgba(41, 41, 41, 0.28)"
                stroke="rgba(41, 41, 41, 0.35)"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="0" r="5.5" fill="#292929" />
            </g>
          </svg>

          {/* Bottom-Right Exact #F0EFE9 Arc SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 818 314"
            fill="none"
            overflow="visible"
            aria-hidden="true"
            data-draw="true"
            data-draw-duration="2"
            className="home-a-impact-path-bottom-icon pointer-events-none absolute bottom-0 right-0 w-[340px] sm:w-[580px] lg:w-[818px]"
          >
            <path
              ref={rightArcPathRef}
              d="M815.254 0C815.254 84.5 670.754 171.5 410.254 182C201.854 190.4 50.7539 272.167 1.25391 312"
              stroke="#F0EFE9"
              strokeWidth="4"
            />
            <g ref={rightArcDotRef}>
              {/* Floating rounded-square leaf / coco icon */}
              <g transform="translate(-18, -56)">
                <rect
                  x="0"
                  y="0"
                  width="36"
                  height="36"
                  rx="9"
                  fill="#f4f2eb"
                  stroke="rgba(0, 0, 0, 0.05)"
                  strokeWidth="1"
                />
                <g
                  transform="translate(8, 8)"
                  fill="none"
                  stroke="#ffc200"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.2 16.7A5.8 5.8 0 0 1 8.2 5.1C12.9 4.2 14.2 3.7 15.8 1.7c.8 1.7 1.7 3.5 1.7 6.7 0 4.6-4 8.3-8.3 8.3Z" />
                  <path d="M1.7 17.5c0-2.5 1.5-4.5 4.2-5 2-.4 4.1-1.7 5-2.5" />
                </g>
              </g>
              <circle
                cx="0"
                cy="0"
                r="16"
                fill="rgba(255, 194, 0, 0.22)"
                stroke="rgba(255, 194, 0, 0.55)"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="0" r="6.5" fill="#ffc200" />
            </g>
          </svg>

          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
            <ScrollRevealText
              text="Sans Export supplies processed coco broom sticks for broom manufacturers, wholesalers, and international buyers."
              className="mx-auto max-w-md text-sm leading-relaxed sm:text-base"
            />

            {/* Giant Rolling Number */}
            <div className="page-text-reveal my-5 flex h-24 items-center justify-center overflow-hidden sm:my-14 sm:h-32">
              <div
                ref={statNumberRef}
                className="text-5xl font-normal tracking-tight text-[#292929] tabular-nums sm:text-7xl lg:text-[6.25rem]"
              >
                {SUPPLY_STATS[activeStatIndex].value.split('').map((char, idx) => (
                  <span
                    key={`${activeStatIndex}-${idx}`}
                    className="stat-digit inline-block"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>

            {/* 4 Interactive Metric Tabs */}
            <div
              role="tablist"
              aria-label="Supply metrics"
              className="page-text-reveal flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            >
              {SUPPLY_STATS.map((item, idx) => {
                const isActive = idx === activeStatIndex;
                return (
                  <button
                    key={item.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStatIndex(idx)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs transition-colors sm:text-sm ${isActive
                      ? 'bg-[#dcd9ce] font-medium text-[#292929]'
                      : 'text-[#6b6961] hover:text-[#292929]'
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Active Progress Track */}
            <div className="mx-auto mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-[#d4d1c6]">
              <div ref={statProgressRef} className="h-full w-full bg-[#ffc200]" />
            </div>
          </div>
        </section>

        {/* WHO WE SERVE Section */}
        <section
          id="supply"
          className="relative overflow-hidden py-10 md:py-20 text-[#292929] "
        >
          <div className="serve-intro relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#575650]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffc200]" />
              <span>Who We Serve</span>
            </div>

            <ScrollRevealText
              text="Sans Export connects coconut broom stick supplies with manufacturers, wholesalers, importers, and distributors across India and international markets. We offer bulk supply and flexible packing options to meet diverse business needs."
              className="mt-5 text-lg font-normal leading-[1.42] tracking-tight sm:text-2xl lg:text-[1.65rem]"
            />
          </div>

          {/* Staggered Cards over Sweeping #ffc200 Wave */}
          <div className="serve-grid relative mx-auto mt-8 max-w-[100%] sm:mt-16 lg:mt-20">
            {/* Sweeping #ffc200 Wave Line Behind Cards */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 420"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <path
                ref={serveWaveRef}
                d="M -40 310 C 220 110, 480 80, 740 215 C 980 340, 1220 265, 1480 120"
                fill="none"
                stroke="#ffc200"
                strokeWidth="3"
                strokeOpacity="0.85"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-2 gap-3.5 px-8 [perspective:900px] sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
              {SERVE_CARDS.map((card) => (
                <div
                  key={card.label}
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  className={`serve-card group flex h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl bg-[#e7e5dc] p-4 shadow-sm transition-colors duration-300 [transform-style:preserve-3d] hover:bg-[#222220] hover:shadow-xl hover:shadow-black/20 sm:h-32 ${card.gridClass}`}
                >
                  <svg
                    className="h-7 w-7 text-[#292929] transition-all duration-300 ease-out group-hover:text-[#ffc200] group-hover:[transform:translateZ(26px)_rotateY(16deg)_scale(1.14)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {card.icon}
                  </svg>
                  <span className="text-xs font-medium text-[#4f4e48] transition-all duration-300 ease-out group-hover:text-[#f0efe9] group-hover:[transform:translateZ(14px)]">
                    {card.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR PRODUCT & QUALITY Section */}
        <section
          id="quality"
          className="py-10 text-[#292929] sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[92%] sm:max-w-[90%]">
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <div className="quality-reveal inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#575650]">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#ffc200]" />
                  <span>Our Product &amp; Quality</span>
                </div>

                <ScrollRevealText
                  as="h2"
                  text="Naturally sourced, processed with care."
                  className="mt-5 text-3xl font-normal leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.1rem]"
                />

                <div className="quality-reveal mt-12 max-w-md lg:mt-20 lg:pl-20">
                  <ScrollRevealText
                    text="From coconut leaf midribs to processed broom sticks, we focus on meeting your product specifications, bulk quantity, and packaging requirements."
                    className="text-sm leading-relaxed sm:text-base"
                  />

                  <div className="mt-7">
                    <PillActionButton label="Explore Our Product" href="#quote" />
                  </div>
                </div>
              </div>

              {/* Right Column: Portrait Card with Overlay & Wave */}
              <div className="quality-reveal lg:col-span-5 lg:col-start-8">
                <div className="quality-card-wrap relative h-[25rem] aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-[#222220] shadow-xl sm:rounded-3xl">
                  <img
                    src="/images/product-bundles.jpg"
                    alt="Processed Coco Broom Sticks prepared for bulk supply"
                    className="quality-parallax-img h-full w-full object-cover"
                  />

                  {/* Top subtle dark scrim for legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/10 to-slate-950/45"
                  />

                  {/* Top-Left Glass Icon & Text Overlay */}
                  <div className="quality-glass-badge absolute left-5 top-5 right-5 flex items-center gap-3.5 sm:left-6 sm:top-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                    </span>
                    <div className="leading-snug">
                      <p className="text-sm font-medium text-[#f0efe9]">
                        Processed Coco Broom Sticks
                      </p>
                      <p className="text-xs text-[#f0efe9]/80">Prepared for Bulk Supply</p>
                    </div>
                  </div>

                  {/* Bottom Frosted Wave + #ffc200 Curve + Ruler Ticks */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 160"
                    preserveAspectRatio="none"
                    className="quality-frosted-wave pointer-events-none absolute inset-x-0 bottom-0 h-[42%] w-full"
                  >
                    <path
                      d="M0 95 C 45 95, 70 42, 108 42 C 145 42, 175 112, 222 108 C 265 104, 290 62, 332 62 C 362 62, 382 88, 400 94 L 400 160 L 0 160 Z"
                      fill="rgba(255, 255, 255, 0.24)"
                      stroke="rgba(255, 255, 255, 0.55)"
                      strokeWidth="1.2"
                    />
                    <path
                      ref={qualityWaveRef}
                      d="M0 128 C 48 128, 88 92, 125 96 C 168 100, 198 134, 238 118 C 282 100, 312 46, 355 56 C 378 62, 390 76, 400 84"
                      fill="none"
                      stroke="#ffc200"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 152 V158 M28 152 V158 M44 152 V158 M60 152 V158 M76 152 V158 M92 152 V158 M108 152 V158 M124 152 V158 M140 152 V158 M156 152 V158 M172 152 V158 M188 152 V158 M204 152 V158 M220 152 V158 M236 152 V158 M252 152 V158 M268 152 V158 M284 152 V158 M300 152 V158 M316 152 V158 M332 152 V158 M348 152 V158 M364 152 V158 M380 152 V158"
                      stroke="rgba(255, 255, 255, 0.55)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#575650] sm:text-sm">
                  Supplying processed coconut broom sticks for domestic and international markets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* OUR PRODUCT Section with /images/product.jpg Background & Parallax Cards */}
        <section id="our-product" className="m-4">
          <div className="relative mx-auto flex min-h-[150vh] w-full flex-col justify-between overflow-hidden rounded-2xl text-[#f0efe9] sm:min-h-[115vh] sm:rounded-3xl lg:min-h-[115vh]">
            {/* Parallax Background Image */}
            <img
              src="/images/product.jpg"
              alt=""
              aria-hidden="true"
              className="product-bg-img pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            {/* Dark Readability Gradient Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/35 to-slate-950/65"
            />

            {/* Top-Right Cutout Corner Box */}
            <div className="page-card-fade relative z-30 hidden md:absolute md:right-0 md:top-0 md:block">
              <div className="relative w-[270px] rounded-bl-3xl bg-[#f8f7f3] p-5 text-[#292929] lg:w-[300px] lg:p-6">
                {/* Smooth inverted corner fillet (top-left) */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-5 top-0 h-5 w-5 text-[#f8f7f3]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M20 0H0C11.046 0 20 8.954 20 20V0Z" />
                </svg>

                {/* Smooth inverted corner fillet (bottom-right) */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 right-0 h-5 w-5 text-[#f8f7f3]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M20 0H0C11.046 0 20 8.954 20 20V0Z" />
                </svg>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e7e5dc] text-[#ffc200]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#292929]">Our Product</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#575650]">
                      Custom stick lengths, bulk quantities &amp; export-ready packing.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Line connecting the moving card markers */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            >
              <path
                ref={productArcRef}
                opacity="0.45"
                strokeWidth="3.5"
                stroke="#F0EFE9"
              />
            </svg>

            {/* Inner Content */}
            <div className="relative z-20 mx-auto flex w-[92%] flex-1 flex-col py-16 sm:py-20 lg:py-24">
              {/* Top-Left Intro */}
              <div className="max-w-lg">
                <div className="product-text-reveal inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f0efe9]/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffc200]" />
                  <span>Our Product</span>
                </div>

                <ScrollRevealText
                  as="h2"
                  tone="light"
                  text="Processed Coco Broom Sticks for Traditional Brooms & Bulk Supply."
                  className="mt-4 text-2xl font-normal leading-[1.24] tracking-tight sm:text-4xl lg:text-[2.4rem]"
                />
              </div>

              {/* 3 Cards Matching Reference Design & Left/Right Scroll Motion */}
              <div className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-12">
                {/* Card 1: Bottom-Left Cream Card */}
                <div className="product-card-left page-card-fade relative flex min-h-[240px] flex-col justify-between rounded-lg bg-[#f0efe9] p-6 pb-9 text-[#292929] shadow-2xl lg:col-span-4 lg:mt-56">
                  <span
                    aria-hidden="true"
                    className="product-card-anchor absolute bottom-3 -left-1.5 h-1.5 w-1.5 rounded-full bg-[#292929]"
                  />

                  <p className="text-sm font-medium text-[#292929]">Product Specifications</p>

                  <div className="mt-6 space-y-5">
                    <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-4">
                      <svg className="h-8 w-24 shrink-0" viewBox="0 0 100 36" fill="none" aria-hidden="true">
                        <path
                          d="M4 26 C 18 28, 30 14, 46 20 C 60 25, 74 10, 90 8"
                          stroke="#ffc200"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <circle cx="92" cy="8" r="3" fill="#f0efe9" stroke="#ffc200" strokeWidth="1.8" />
                      </svg>
                      <div className="text-right">
                        <p className="flex items-center justify-end gap-1 text-base font-medium text-[#292929]">
                          <span className="text-xs text-[#292929]">↓</span>
                          <span>Custom</span>
                        </p>
                        <p className="text-[11px] text-[#6b6961]">Preferred stick length</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <svg className="h-8 w-24 shrink-0" viewBox="0 0 100 36" fill="none" aria-hidden="true">
                        <path
                          d="M4 18 C 18 30, 32 10, 48 24 C 64 34, 78 14, 90 10"
                          stroke="#52524c"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                        <circle cx="92" cy="10" r="3" fill="#f0efe9" stroke="#52524c" strokeWidth="1.6" />
                      </svg>
                      <div className="text-right">
                        <p className="flex items-center justify-end gap-1 text-base font-medium text-[#292929]">
                          <span className="text-xs text-[#ffc200]">↑</span>
                          <span>Bulk Qty</span>
                        </p>
                        <p className="text-[11px] text-[#6b6961]">Flexible packing</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2: Center Tall #ffc200 Chart Card */}
                <div className="product-card-center page-card-fade relative flex min-h-[320px] flex-col justify-between rounded-lg bg-[#ffc200] p-6 pb-8 text-[#292929] shadow-2xl sm:min-h-[360px] lg:col-span-4 lg:mt-0">
                  <span
                    aria-hidden="true"
                    className="product-card-anchor absolute bottom-3 -left-1.5 z-20 h-1.5 w-1.5 rounded-full bg-[#292929]"
                  />

                  <p className="text-xs font-normal leading-relaxed text-[#292929] sm:text-[13px]">
                    Made from coconut leaf midribs, processed coco broom sticks are used to make
                    traditional coconut brooms for sweeping courtyards, outdoor areas, and other
                    rough surfaces.
                  </p>

                  <div className="mt-6">
                    <svg className="h-40 w-full" viewBox="0 0 280 130" fill="none" aria-hidden="true">
                      <defs>
                        <clipPath id="product-chart-clip">
                          <rect className="product-chart-reveal" x="-2" y="0" width="284" height="130" />
                        </clipPath>
                      </defs>
                      <line
                        x1="0"
                        y1="62"
                        x2="280"
                        y2="62"
                        stroke="rgba(255,255,255,0.45)"
                        strokeDasharray="4 4"
                      />
                      <g clipPath="url(#product-chart-clip)">
                        <line
                          x1="186"
                          y1="14"
                          x2="186"
                          y2="130"
                          stroke="rgba(255,255,255,0.65)"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M0 105 C 36 105, 58 84, 96 68 C 132 54, 158 64, 186 52 C 216 40, 246 22, 280 20 L 280 130 L 0 130 Z"
                          fill="rgba(255,255,255,0.28)"
                        />
                        <path
                          d="M0 105 C 36 105, 58 84, 96 68 C 132 54, 158 64, 186 52 C 216 40, 246 22, 280 20"
                          stroke="#ffffff"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="186" cy="52" r="8" fill="rgba(255,255,255,0.3)" />
                        <circle cx="186" cy="52" r="4" fill="#ffffff" />
                      </g>
                    </svg>
                  </div>
                </div>

                {/* Card 3: Mid-Right Cream Card */}
                <div className="product-card-right page-card-fade relative flex min-h-[240px] flex-col justify-between rounded-lg bg-[#f0efe9] p-6 pb-9 text-[#292929] shadow-2xl sm:col-span-2 lg:col-span-4 lg:mt-10">
                  <span
                    aria-hidden="true"
                    className="product-card-anchor absolute bottom-3 -left-1.5 h-1.5 w-1.5 rounded-full bg-[#292929]"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-medium text-[#292929]">Quote &amp; Packing</p>
                    <svg className="h-10 w-24 shrink-0" viewBox="0 0 96 40" fill="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="miniGoldGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ffc200" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#ffc200" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 30 C 16 22, 26 28, 38 22 C 50 16, 62 28, 76 14 L 90 24 L 90 38 L 2 38 Z"
                        fill="url(#miniGoldGrad)"
                      />
                      <path
                        d="M2 30 C 16 22, 26 28, 38 22 C 50 16, 62 28, 76 14 L 90 24"
                        stroke="#ffc200"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <circle cx="76" cy="14" r="2.5" fill="#ffc200" />
                    </svg>
                  </div>

                  <p className="mt-10 text-xs leading-relaxed text-[#4f4e48] sm:text-[13px]">
                    When requesting a quote, let us know your preferred stick length, order
                    quantity, and packing requirements. If you have an existing product
                    specification or a reference photo, you can include it with your enquiry.
                  </p>
                </div>
              </div>

              {/* Bottom-Right Trust Badges */}
              <div className="page-text-reveal mt-auto flex flex-wrap items-center justify-center md:justify-end gap-6 pt-8 md:pt-20 text-xs text-[#f0efe9]/90 sm:gap-10">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                    </svg>
                  </span>
                  <span>Coconut Leaf Midribs</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                  </span>
                  <span>Custom Packing Requirements</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="m21 15-5-5L5 21" />
                    </svg>
                  </span>
                  <span>Spec &amp; Reference Photo Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Domestic Supply & Export Carousel Showcase Section */}
        <section
          id="supply-showcase"
          className="overflow-hidden bg-[#f4f2eb] py-10 text-[#292929] sm:py-28"
        >
          <div className="mx-auto max-w-[94%]">
            {/* Top Header Row */}
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
              <div className="max-w-lg">
                <ScrollRevealText
                  text="Domestic supply across India and export consignments — tailored to your specifications and packing."
                  className="text-xl font-normal leading-[1.32] tracking-tight sm:text-2xl lg:text-[1.75rem]"
                />
                <div className="page-text-reveal mt-7">
                  <PillActionButton label="Request a Quote" href="#quote" />
                </div>
              </div>

              {/* Right Metric Card (98.4%) */}
              <div className="page-card-reveal w-full md:max-w-[260px] rounded-xl bg-[#e7e5dc] p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <svg className="h-8 w-24" viewBox="0 0 100 32" fill="none" aria-hidden="true">
                    <path
                      d="M2 24 C 18 22, 32 10, 48 16 C 62 21, 76 12, 92 6"
                      stroke="#ffc200"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dcd9ce] text-[#6b6961]">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                </div>
                <p className="mt-8 text-3xl font-normal tracking-tight text-[#292929] sm:text-4xl">
                  98.4%
                </p>
                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#575650]">
                  &#9650; On-Time Bulk Dispatch
                </p>
              </div>
            </div>

            {/* Carousel Controls Bar */}
            <div className="page-text-reveal mt-8 md:mt-14 flex items-center justify-between pt-6">
              <span className="text-xs font-medium tabular-nums text-[#575650]">
                0{activeSlide + 1} / 0{SUPPLY_SLIDES.length}
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Previous slide"
                  disabled={activeSlide === 0}
                  onClick={() => setActiveSlide((prev) => Math.max(prev - 1, 0))}
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition ${activeSlide === 0
                    ? 'bg-[#e7e5dc] text-[#9b988e]'
                    : 'bg-[#ffc200] text-[#292929] hover:bg-[#eab200]'
                    }`}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6 6-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  disabled={activeSlide >= SUPPLY_SLIDES.length - 1}
                  onClick={() =>
                    setActiveSlide((prev) => Math.min(prev + 1, SUPPLY_SLIDES.length - 1))
                  }
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition ${activeSlide >= SUPPLY_SLIDES.length - 1
                    ? 'bg-[#e7e5dc] text-[#9b988e]'
                    : 'bg-[#ffc200] text-[#292929] hover:bg-[#eab200]'
                    }`}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </div>

              <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#6b6961] sm:inline">
                Drag to Navigate
              </span>
            </div>
          </div>

          {/* Full-Bleed Draggable Horizontal Track */}
          <div
            onPointerDown={handleCarouselPointerDown}
            onPointerUp={handleCarouselPointerUp}
            className="mt-6 w-full cursor-grab overflow-hidden  active:cursor-grabbing "
          >
            <div ref={carouselTrackRef} className="flex select-none">
              {SUPPLY_SLIDES.map((slide) => (
                <div
                  key={slide.category}
                  className="w-[85%] shrink-0 pr-4 sm:w-[60%] sm:pr-5 md:w-[40%]"
                >
                  <article className="page-card-reveal relative flex min-h-[40vh] md:min-h-[80vh] flex-col justify-between overflow-hidden rounded-[10px] bg-[#222220] shadow-lg ">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      draggable={false}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/15 to-slate-950/35"
                    />

                    {/* Top Meta Row */}
                    <div className="relative z-10 flex items-start justify-between gap-4 p-5 text-xs text-[#f0efe9] sm:p-6">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ffc200] text-[#292929]">
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                          </svg>
                        </span>
                        <span className="font-medium">{slide.category}</span>
                      </div>

                      <div className="text-right text-[11px] leading-snug text-[#f0efe9]/85">
                        <p>{slide.origin}</p>
                        <p>{slide.destination}</p>
                      </div>
                    </div>

                    {/* Inset Bottom-Left Cream Content Card */}
                    <div className="relative z-10 m-3 mt-auto w-[88%] rounded-[10px] bg-[#f0efe9] p-5 text-[#292929] shadow-xl sm:m-4 sm:w-[74%] sm:p-6">
                      <h3 className="text-lg font-normal leading-snug tracking-tight text-[#292929] sm:text-xl">
                        {slide.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#575650] sm:text-[13px]">
                        {slide.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-3">
                        <span className="text-[11px] font-medium text-[#6b6961]">
                          {slide.tag}
                        </span>
                        <PillActionButton
                          label="Enquire"
                          href="#quote"
                          className="scale-90 origin-right"
                        />
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Domestic Supply and Export Section */}
        <section
          id="domestic-export"
          className="pb-10 md:pb-20"
        >
          <div className="mx-auto max-w-[92%] sm:max-w-[90%]">
            {/* Top Center Eyebrow & Intro */}
            <div className="mx-auto max-w-xl text-center">
              <div className="domestic-reveal inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#575650]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffc200]" />
                <span>Domestic Supply and Export</span>
              </div>

              <ScrollRevealText
                as="h2"
                text="Bulk processed coco broom stick supply for broom manufacturers, wholesalers, importers, and distributors."
                className="mt-4 text-xl font-normal leading-[1.35] tracking-tight sm:text-2xl lg:text-[1.75rem]"
              />
            </div>

            {/* 3-Column Asymmetric Layout */}
            <div className="mt-8 grid items-start gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
              {/* Left Column: Across India */}
              <div className="domestic-col-left lg:col-span-3">
                <p className="page-text-reveal text-xs leading-relaxed text-[#575650]">
                  Bulk supply coordinated across India and overseas markets.
                </p>

                <div className="page-card-reveal mt-8 rounded-xl bg-[#e7e5dc] p-6 shadow-sm">
                  <p className="text-base font-medium text-[#292929]">Across India</p>

                  <div className="my-7">
                    <svg className="h-14 w-full" viewBox="0 0 200 56" fill="none" aria-hidden="true">
                      <path
                        d="M4 34 C 32 32, 54 14, 82 26 C 110 38, 134 10, 166 20 L 194 12"
                        stroke="#ffc200"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <circle cx="82" cy="26" r="5" fill="#ffc200" fillOpacity="0.25" />
                      <circle cx="82" cy="26" r="2.5" fill="#ffc200" />
                      <circle cx="166" cy="20" r="6" fill="#ffc200" fillOpacity="0.25" />
                      <circle cx="166" cy="20" r="3" fill="#ffc200" />
                    </svg>
                  </div>

                  <p className="text-xs leading-relaxed text-[#575650]">
                    Broom manufacturers, wholesalers, and distributors looking to source processed
                    coco broom sticks in bulk.
                  </p>
                </div>

                <div className="page-text-reveal mt-8 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e7e5dc] text-[#ffc200]">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M12 19V5m0 0-5 5m5-5 5 5" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-normal text-[#292929]">Pan-India</p>
                    <p className="text-[11px] text-[#6b6961]">Domestic bulk supply</p>
                  </div>
                </div>
              </div>

              {/* Center Column: Tall Photo Card + Overlapping Floating Badge & Dark Bar Stat */}
              <div className="relative lg:col-span-5">
                <div className="relative">
                  {/* Floating Top-Right #ffc200 Circle Badge */}
                  <div
                    aria-hidden="true"
                    className="absolute right-3 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#ffc200] text-[#292929] shadow-lg sm:h-12 sm:w-12 lg:-right-4 lg:top-6"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                  </div>

                  <div className="page-card-reveal relative aspect-[4/4.8] w-full overflow-hidden rounded-2xl bg-[#222220] shadow-2xl">
                    <img
                      src="/images/hero-coco-sticks.jpg"
                      alt="Export-grade processed coconut broom stick bundles"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/45"
                    />

                    {/* Top-Left Glass Overlay */}
                    <div className="absolute left-5 top-5 right-14 flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                          <path d="M2 12h20" />
                        </svg>
                      </span>
                      <p className="text-xs font-medium leading-snug text-[#f0efe9]">
                        Domestic &amp; international bulk consignments from India.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Overlapping Bottom Dark Equalizer Stat Box */}
                <div className="domestic-bar-card page-card-reveal relative z-20 mx-auto -mt-14 w-[176px] rounded-xl bg-[#222220] p-5 text-center text-[#f0efe9] shadow-2xl">
                  <p className="text-2xl font-normal tracking-tight text-[#f0efe9]">100%</p>
                  <p className="mt-0.5 text-[11px] text-[#a8a69e]">Custom Specs</p>

                  <div className="mt-4 flex h-10 items-end justify-center gap-2">
                    <span className="domestic-bar h-4 w-2 rounded-full bg-[#4a4944]" />
                    <span className="domestic-bar h-6 w-2 rounded-full bg-[#4a4944]" />
                    <span className="domestic-bar h-10 w-2 rounded-full bg-[#ffc200]" />
                    <span className="domestic-bar h-8 w-2 rounded-full bg-[#ffc200]" />
                    <span className="domestic-bar h-5 w-2 rounded-full bg-[#4a4944]" />
                  </div>
                </div>
              </div>

              {/* Right Column: International Markets */}
              <div className="domestic-col-right lg:col-span-4 lg:pl-4">
                <h3 className="page-text-reveal text-xl font-normal leading-snug tracking-tight text-[#292929] sm:text-2xl">
                  International markets
                </h3>
                <p className="page-text-reveal mt-3 text-sm leading-relaxed text-[#575650]">
                  Importers and distributors looking to source processed coco broom sticks from
                  India.
                </p>

                <div className="page-card-reveal mt-5 md:mt-10 rounded-xl bg-[#e7e5dc] p-6 shadow-sm">
                  <p className="text-2xl font-normal tracking-tight text-[#292929]">Export</p>
                  <p className="mt-1 text-xs text-[#6b6961]">Importers &amp; Distributors</p>

                  <div className="mt-6">
                    <svg className="h-16 w-full" viewBox="0 0 200 64" fill="none" aria-hidden="true">
                      <path
                        d="M0 54 C 24 52, 42 36, 68 42 C 94 48, 114 26, 138 30 C 162 34, 180 18, 200 22 L 200 64 L 0 64 Z"
                        fill="rgba(255,255,255,0.45)"
                      />
                      <path
                        d="M0 54 C 24 52, 42 36, 68 42 C 94 48, 114 26, 138 30 C 162 34, 180 18, 200 22"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <circle cx="138" cy="30" r="6" fill="rgba(255,194,0,0.28)" />
                      <circle cx="138" cy="30" r="3" fill="#ffc200" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ProductFaq />
        <CocoStickRoll />
        <SupplyRoutes />
        <QuoteSection />
      </main>
      <SiteFooter />
    </div>
  );
}
