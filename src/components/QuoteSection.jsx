import PillActionButton from './PillActionButton';
import ScrollRevealText from './ScrollRevealText';

import { salesEmail, salesPhone, salesPhoneDisplay, salesWhatsApp } from '../salesContact';

const fields = [
  { name: 'name', label: 'Name', placeholder: 'Your name', autoComplete: 'name' },
  { name: 'company', label: 'Company name', placeholder: 'Your company', autoComplete: 'organization' },
  {
    name: 'contact',
    label: 'Email or phone number',
    placeholder: 'you@company.com or +91 …',
    wide: true,
  },
  { name: 'city', label: 'City', placeholder: 'City', autoComplete: 'address-level2' },
  { name: 'country', label: 'Country', placeholder: 'Country', autoComplete: 'country-name' },
];

function submitEnquiry(event) {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const subject = 'Quote request for processed coco broom sticks';
  const body = [
    ...fields.map(({ name, label }) => label + ': ' + values.get(name).trim()),
    '',
    'Product specifications:',
    values.get('specifications').trim(),
  ].join('\r\n');

  window.location.href = 'mailto:' + salesEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

const quoteRoutes = [
  'M-40 162C165 30 292 326 511 271S820 97 1240 196',
  'M-40 444C216 515 261 283 493 340S796 573 1240 366',
];

export default function QuoteSection() {
  return (
    <section id="quote" aria-labelledby="quote-heading" className="relative isolate mx-4 scroll-mt-24 overflow-hidden rounded-2xl md:px-[6%] py-5 text-[#292929] sm:rounded-3xl sm:py-20">
      <svg aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-55 sm:opacity-75">
        {quoteRoutes.map((route) => (
          <path key={route} d={route} pathLength="1" fill="none" stroke="#d8ceae" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        ))}
        {quoteRoutes.map((route) => (
          <path key={route} className="quote-route-glide" d={route} pathLength="1" fill="none" stroke="#d1a526" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.08 0.92" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-4xl">
        <header className="border-b border-[#d5c6a4] pb-8 sm:pb-10">
          <ScrollRevealText
            as="h2"
            id="quote-heading"
            text="Request a Quote"
            className="text-4xl font-normal leading-none tracking-tight sm:text-6xl"
          />
          <p className="page-text-reveal mt-4 max-w-xl text-sm leading-relaxed text-[#575650] sm:text-base">
            <strong className="font-semibold text-[#292929]">Tell us what you need.</strong>{' '}
            Send us your specifications and destination so we can confirm availability, pricing, and shipment details.
          </p>
        </header>

        <form onSubmit={submitEnquiry} className="grid gap-x-6 gap-y-5 pt-8 sm:grid-cols-2">
          {fields.map(({ name, label, placeholder, autoComplete, wide }) => (
            <label key={name} className={'page-text-reveal grid gap-2 text-sm font-medium ' + (wide ? 'sm:col-span-2' : '')}>
              {label}
              <input
                name={name}
                autoComplete={autoComplete}
                placeholder={placeholder}
                required
                className="min-w-0 rounded-lg border border-[#d5c6a4] bg-[#fffcf4] px-4 py-3 font-normal text-[#292929] placeholder:text-[#716d61] focus:border-[#846800] focus:outline-none"
              />
            </label>
          ))}
          <label className="page-text-reveal grid gap-2 text-sm font-medium sm:col-span-2">
            <span>Product specifications <span className="font-normal text-[#575650]">(optional)</span></span>
            <textarea
              name="specifications"
              rows={3}
              placeholder="Stick length, quantity, and packing requirements"
              className="min-w-0 resize-y rounded-lg border border-[#d5c6a4] bg-[#fffcf4] px-4 py-3 font-normal text-[#292929] placeholder:text-[#716d61] focus:border-[#846800] focus:outline-none"
            />
          </label>
          <div className="page-text-reveal flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-2">
            <PillActionButton label="Submit Enquiry" type="submit" className="border border-[#aaa392]" />
            <p className="text-xs text-[#575650]">Opens a draft in your email app.</p>
          </div>
        </form>

        <div className="page-text-reveal mt-8 grid gap-4 border-t border-[#d5c6a4] pt-7 sm:mt-10 sm:grid-cols-3">
          <a
            href={'mailto:' + salesEmail}
            className="group flex items-center gap-3.5 rounded-xl border border-[#d5c6a4] bg-[#fffcf4] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#ffc200] hover:shadow-md"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ffc200] text-[#292929] transition-transform duration-300 group-hover:scale-105">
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
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#575650]">
                Email
              </p>
              <p className="mt-0.5 truncate text-sm font-medium text-[#292929] group-hover:text-[#674f00]">
                {salesEmail}
              </p>
            </div>
          </a>

          <a
            href={'tel:' + salesPhone}
            className="group flex items-center gap-3.5 rounded-xl border border-[#d5c6a4] bg-[#fffcf4] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#ffc200] hover:shadow-md"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e7e5dc] text-[#292929] transition-colors duration-300 group-hover:bg-[#ffc200]">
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
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#575650]">
                Phone
              </p>
              <p className="mt-0.5 truncate text-sm font-medium text-[#292929] group-hover:text-[#674f00]">
                {salesPhoneDisplay}
              </p>
            </div>
          </a>

          <a
            href={salesWhatsApp}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3.5 rounded-xl border border-[#d5c6a4] bg-[#fffcf4] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#ffc200] hover:shadow-md"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#292929] text-[#ffc200] transition-transform duration-300 group-hover:scale-105">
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
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#575650]">
                WhatsApp
              </p>
              <p className="mt-0.5 truncate text-sm font-medium text-[#292929] group-hover:text-[#674f00]">
                Chat on WhatsApp
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
