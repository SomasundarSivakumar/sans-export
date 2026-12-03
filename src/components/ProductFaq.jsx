import PillActionButton from './PillActionButton';
import ScrollRevealText from './ScrollRevealText';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const questions = [
  {
    title: 'What are processed coco broom sticks?',
    answer: 'They are coconut leaf midribs prepared for making traditional coconut brooms used to sweep courtyards, outdoor areas, and other rough surfaces.',
    label: 'Product details',
    image: '/images/stacked-coco-stick-bundles.jpg',
    details: [['Material', 'Coconut leaf midribs'], ['Use', 'Traditional broom making']],
  },
  {
    title: 'Can I request a specific stick length?',
    answer: 'Yes. Share the stick length you need and we can discuss your specifications before confirming the order. You can include an existing specification or reference photo.',
    label: 'Stick specifications',
    image: '/images/coco-stick-length.jpg',
    details: [['Length', 'Based on your requirements'], ['Reference', 'Specification or photo']],
  },
  {
    title: 'What packing options are available for bulk orders?',
    answer: 'Tell us your required quantity and how you want the sticks packed. We can discuss packing for bulk orders and export consignments before confirming your shipment.',
    label: 'Bulk packing',
    image: '/images/export-packed-bundles.jpg',
    details: [['Quantity', 'Bulk orders'], ['Packing', 'Discussed before confirmation']],
  },
  {
    title: 'Do you supply within India and overseas?',
    answer: 'Yes. We serve domestic customers across India and handle export enquiries. Share your delivery destination along with your order specifications so we can discuss the shipment.',
    label: 'Supply and export',
    image: '/images/road-dispatch.jpg',
    details: [['Domestic', 'Across India'], ['International', 'Export enquiries']],
  },
  {
    title: 'What should I include when requesting a quote?',
    answer: 'Send us your preferred stick length, order quantity, packing requirements, and delivery destination. Include a specification or reference photo if you have one.',
    label: 'Quote checklist',
    image: '/images/weighing-coco-sticks.jpg',
    details: [['Product', 'Stick length and quantity'], ['Shipment', 'Packing and destination']],
  },
];

export default function ProductFaq() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardContentRef = useRef(null);
  const activeQuestion = questions[activeIndex];

  useEffect(() => {
    const el = cardContentRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      el,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [activeIndex]);

  return (
    <section id="faq" aria-labelledby="faq-heading" className=" rounded-2xl  px-[4%] py-5 text-[#292929] sm:rounded-3xl sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <ScrollRevealText
          as="h2"
          id="faq-heading"
          text="Frequently asked questions"
          className="mb-8 text-3xl font-normal tracking-tight sm:mb-12 sm:text-5xl"
        />

        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-12 lg:gap-[12%]">
          <div>
            {questions.map(({ title, answer }, index) => {
              const isActive = activeIndex === index;
              const buttonId = 'faq-question-' + index;
              const answerId = 'faq-answer-' + index;

              return (
                <div key={title} className={'faq-reveal rounded-xl border transition-colors duration-300 motion-reduce:transition-none ' + (isActive ? 'border-white/80 bg-white/20' : 'border-transparent')}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={answerId}
                      onClick={() => setActiveIndex(index)}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#746000] sm:text-base"
                    >
                      <span aria-hidden="true" className={'flex size-6 shrink-0 items-center justify-center rounded-md text-lg leading-none ' + (isActive ? 'bg-[#ffc200]' : 'bg-[#dcd9ce]')}>
                        {isActive ? '−' : '+'}
                      </span>
                      {title}
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    aria-labelledby={buttonId}
                    aria-hidden={!isActive}
                    className={'grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ' + (isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-4 pb-4 pl-[3.25rem] text-sm leading-relaxed text-[#575650]">{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="faq-reveal w-full max-w-md rounded-2xl bg-[#f8f7f1] p-4 sm:p-6 md:justify-self-center">
            <div className="mb-4 flex items-center justify-between gap-3">
              {[-1, 1].map((direction) => (
                <button
                  key={direction}
                  type="button"
                  aria-label={direction === -1 ? 'Previous FAQ card' : 'Next FAQ card'}
                  onClick={() => setActiveIndex((index) => (index + direction + questions.length) % questions.length)}
                  className={'flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e9e7de] text-xl leading-none transition-colors hover:bg-[#ffc200] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#746000] ' + (direction === 1 ? 'order-last' : '')}
                >
                  <span aria-hidden="true">{direction === -1 ? '‹' : '›'}</span>
                </button>
              ))}
              <h3 className="text-center text-sm font-semibold">{activeQuestion.label}</h3>
            </div>

            <div aria-live="polite" aria-atomic="true">
              <div ref={cardContentRef} key={activeQuestion.label} className="faq-card-content">
                <div className="overflow-hidden rounded-lg bg-[#e9e7de]">
                  <img src={activeQuestion.image} alt="" className="aspect-[2/1] w-full object-cover" />
                </div>
                <dl className="mt-3 divide-y divide-[#e5e2d6]">
                  {activeQuestion.details.map(([term, value]) => (
                    <div key={term} className="flex items-baseline justify-between gap-4 py-2.5 text-xs sm:text-sm">
                      <dt className="text-[#575650]">{term}</dt>
                      <dd className="text-right font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="faq-reveal mt-9 flex flex-wrap items-center justify-between gap-4 sm:mt-12">
          <p className="max-w-sm text-sm text-[#575650]">Have a question about a bulk order? Get in touch to discuss your requirements.</p>
          <PillActionButton label="Contact Us" href="#quote" />
        </div>
      </div>
    </section>
  );
}
