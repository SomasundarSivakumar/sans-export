import { Fragment } from 'react';
import PillActionButton from './PillActionButton';
import { salesEmail, salesPhone, salesPhoneDisplay, salesWhatsApp } from '../salesContact';

const footerLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Our Product', href: '#our-product' },
  { label: 'Supply & Export', href: '#supply-routes' },
  { label: 'FAQ', href: '#faq' },
];

const routeIcons = [
  'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9',
  'M3 6h11v11H3zm11 4h4l3 3v4h-7M7 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z',
];

export default function SiteFooter() {
  return (
    <footer id="site-footer" className="relative isolate  overflow-hidden rounded-2xl bg-[#e7e5dc] text-[#292929]">
      <div aria-hidden="true" className="footer-notch pointer-events-none absolute right-0 top-0 hidden h-[205px] w-[12%] rounded-bl-[32px] bg-[#f0efe9] lg:block" />
      <div className="relative border-b border-[#c8c4b7] px-[5%] py-10 sm:py-14 lg:min-h-[330px] lg:pr-[15%] lg:pt-[64px]">
        <div className="grid gap-8 md:grid-cols-[0.72fr_1.28fr] md:items-start md:gap-12">
          <div className="footer-reveal">
            <a href="#top" className="inline-flex items-center gap-3 text-xl font-bold tracking-tight">
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-1.5 w-8 -skew-x-12 rounded-full bg-[#ffc200]" />
                <span className="block h-1.5 w-6 -skew-x-12 rounded-full bg-[#ffc200]" />
                <span className="block h-1.5 w-4 -skew-x-12 rounded-full bg-[#ffc200]" />
              </span>
              Sans Export
            </a>
            <p className="mt-4 max-w-[19rem] text-sm leading-relaxed text-[#575650] sm:text-base lg:mt-11">
              Processed coconut broom sticks for bulk orders across India and overseas.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="footer-reveal max-w-4xl text-3xl leading-[1.16] tracking-tight sm:text-4xl lg:text-[clamp(2.5rem,3.1vw,3.7rem)]">
            {footerLinks.map(({ label, href }, index) => (
              <Fragment key={href}>
                {index > 0 && <span aria-hidden="true" className="mx-2 align-baseline text-[0.68em] text-[#7e7868]">/</span>}
                <a href={href} className="inline-block rounded-sm transition-colors hover:text-[#745900] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#745900] motion-reduce:transition-none">{label}</a>
              </Fragment>
            ))}
          </nav>
        </div>
      </div>

      <div className="relative z-10 px-[5%] pt-7 sm:pt-9">
        <div className="footer-reveal grid gap-7 sm:grid-cols-2 lg:grid-cols-[1fr_0.75fr_1.15fr] lg:gap-10">
          <div>
            <h2 className="mb-3 text-xs font-medium text-[#575650] sm:mb-5 sm:text-sm">Stay Connected</h2>
            <div className="flex flex-col items-start gap-2.5 text-base sm:text-lg">
              <a href={'mailto:' + salesEmail} className="hover:underline">Email us</a>
              <a href={salesWhatsApp} className="hover:underline">WhatsApp</a>
              <a href="#top" className="hover:underline">Back to top <span aria-hidden="true">?</span></a>
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-medium text-[#575650] sm:mb-5 sm:text-sm">Supply</h2>
            <div className="flex flex-col items-start gap-2.5 text-base sm:text-lg">
              <a href="#across-india" className="hover:underline">Across India</a>
              <a href="#international-markets" className="hover:underline">International Markets</a>
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-medium text-[#575650] sm:mb-5 sm:text-sm">Contact</h2>
            <div className="flex flex-col items-start gap-1.5 text-base sm:text-lg">
              <a href={'mailto:' + salesEmail} className="hover:underline">{salesEmail}</a>
              <a href={'tel:' + salesPhone} className="hover:underline">{salesPhoneDisplay}</a>
            </div>
            <PillActionButton label="Request a Quote" href="#quote" className="mt-5 whitespace-nowrap border border-[#bcb6a6] sm:mt-6" />
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="footer-route-band pointer-events-none relative mt-3 h-[100px] overflow-hidden sm:mt-6 sm:h-[135px]">
        <svg viewBox="0 0 1200 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path className="footer-route" d="M-30 103C153 103 207 27 371 48S574 121 724 103 989 31 1230 67" fill="none" stroke="#faf8ef" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d="M-30 125C155 127 236 82 395 98S554 128 748 124 1012 53 1230 95" fill="none" stroke="#d6d0bc" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {routeIcons.map((icon, index) => (
          <span
            key={icon}
            className="footer-marker absolute flex -translate-x-1/2 -translate-y-[calc(100%-9px)] flex-col items-center gap-1"
            style={{ left: [18, 49, 81][index] + '%', top: [50, 72, 43][index] + '%' }}
          >
            <span className="grid size-6 place-items-center rounded-md bg-[#f8f4e5] text-[#795d09] shadow-sm sm:size-7">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 sm:size-4"><path d={icon} /></svg>
            </span>
            <span className="grid size-[18px] place-items-center rounded-full border border-[#dbad29] bg-[#ffd660]/35">
              <span className="size-2 rounded-full bg-[#ffc200]" />
            </span>
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-[#d7d2c2] px-[5%] py-4 text-xs text-[#575650]">
        <small className="page-text-reveal">© {new Date().getFullYear()} Sans Export</small>
      </div>
    </footer>
  );
}
