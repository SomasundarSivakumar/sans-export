import { useEffect, useRef, useState } from 'react';

const routes = [
  {
    title: 'Across India',
    subtitle: 'Domestic supply',
    description: 'Broom manufacturers, wholesalers, and distributors looking to source processed coco broom sticks in bulk.',
    steps: [
      { label: 'Order confirmed', image: '/images/weighing-coco-sticks.jpg', alt: 'Workers carrying a bundle of coco broom sticks to a scale' },
      { label: 'Packed in bundles', image: '/images/stacked-coco-stick-bundles.jpg', alt: 'Tied bundles of processed coco broom sticks' },
      { label: 'Road dispatch', image: '/images/road-dispatch.jpg', alt: 'Workers preparing a covered lorry for road dispatch' },
    ],
  },
  {
    title: 'International Markets',
    subtitle: 'Export consignments',
    description: 'Importers and distributors looking to source processed coco broom sticks from India.',
    steps: [
      { label: 'Order confirmed', image: '/images/coco-stick-workshop.jpg', alt: 'Worker holding a bundle of coco broom sticks in the workshop' },
      { label: 'Export packing', image: '/images/export-packed-bundles.jpg', alt: 'Wrapped bundles stacked inside a warehouse' },
      { label: 'Shipped from India', image: '/images/export-cargo-ship.jpg', alt: 'Container ship departing an Indian port' },
    ],
    exportRoute: true,
  },
];

function SupplyProcess({ steps, exportRoute }) {
  const figureRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const figure = figureRef.current;
    let frame = 0;

    function update() {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const traveled = viewportHeight * 0.86 - figure.getBoundingClientRect().top;
      const remainingScroll = document.documentElement.scrollHeight - viewportHeight - window.scrollY;
      const distance = Math.max(1, Math.min(viewportHeight * 0.57, traveled + remainingScroll));
      const index = Math.floor(traveled / distance * steps.length);
      setActiveStep(Math.max(0, Math.min(steps.length - 1, index)));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [steps.length]);

  return (
    <figure ref={figureRef} className={'page-card-reveal min-w-0 ' + (exportRoute ? 'md:col-start-1 md:row-start-1' : '')}>
      <div className="relative isolate aspect-[16/10] overflow-hidden rounded-lg sm:aspect-[16/9]">
        {steps.map(({ label, image, alt }, index) => (
          <img
            key={label}
            src={image}
            alt={activeStep === index ? alt : ''}
            aria-hidden={activeStep !== index}
            loading="lazy"
            className={'absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ' + (activeStep === index ? 'opacity-100' : 'opacity-0')}
          />
        ))}
      </div>
      <figcaption className="pt-4">
        <ol className="grid grid-cols-3 gap-2 sm:gap-4">
          {steps.map(({ label }, index) => (
            <li key={label}>
              <button
                type="button"
                aria-current={activeStep === index ? 'step' : undefined}
                onClick={() => setActiveStep(index)}
                className={'flex h-full w-full cursor-pointer items-start gap-2 rounded-sm border-t-[3px] pt-3 text-left text-xs leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#876a14] motion-reduce:transition-none sm:text-sm ' + (activeStep === index ? 'border-[#e5ad00] font-semibold text-[#292929]' : 'border-[#dad6ca] text-[#615d50] hover:border-[#c59a21]')}
              >
                <span aria-hidden="true" className={'mt-[0.28rem] size-2 shrink-0 rounded-full ' + (activeStep === index ? 'bg-[#ffc200]' : 'bg-[#c9c4b6]')} />
                {label}
              </button>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

export default function SupplyRoutes() {
  return (
    <section id="supply-routes" aria-labelledby="supply-routes-heading" className="px-[6%] py-10 text-[#292929] sm:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="grid gap-4 border-b border-[#d7d3c7] pb-8 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-12 lg:pb-11">
          <h2 id="supply-routes-heading" className="page-text-reveal max-w-xl text-balance text-4xl leading-[0.98] tracking-tight sm:text-6xl">
            Domestic Supply and Export
          </h2>
          <p className="page-text-reveal max-w-sm text-sm leading-relaxed text-[#575650] sm:text-base md:justify-self-end">
            Two supply routes, one product standard. Tell us where your order is headed.
          </p>
        </header>

        {routes.map(({ title, subtitle, description, steps, exportRoute }) => (
          <article key={title} id={exportRoute ? 'international-markets' : 'across-india'} className="grid scroll-mt-20 items-center gap-6 border-b border-[#d7d3c7] py-8 md:grid-cols-2 md:gap-12 md:py-11 lg:gap-20">
            <div className={exportRoute ? 'md:col-start-2 md:row-start-1 md:pl-5' : ''}>
              <p className="page-text-reveal flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#665733]">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#ffc200]" />
                {subtitle}
              </p>
              <h3 className="page-text-reveal mt-3 text-2xl tracking-tight sm:text-4xl">{title}</h3>
              <p className="page-text-reveal mt-3 max-w-sm text-sm leading-relaxed text-[#575650] sm:text-base">{description}</p>
            </div>

            <SupplyProcess steps={steps} exportRoute={exportRoute} />
          </article>
        ))}
      </div>
    </section>
  );
}
