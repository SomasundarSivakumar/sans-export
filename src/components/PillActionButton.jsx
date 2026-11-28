export default function PillActionButton({
  label = 'About Us',
  href = '#about',
  type,
  onClick,
  className = '',
}) {
  const ArrowIcon = () => (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );

  const Action = type ? 'button' : 'a';

  return (
    <Action
      href={type ? undefined : href}
      type={type}
      onClick={onClick}
      className={`group inline-flex w-full cursor-pointer items-center justify-between gap-4 rounded-full bg-[#e9e6dd] py-1 pl-6 pr-2 text-sm font-normal text-[#292929] transition-colors duration-300 hover:bg-[#e1ddd2] sm:w-auto sm:justify-start ${className}`}
    >
      {/* Vertical rolling text */}
      <span className="relative inline-flex h-5 overflow-hidden leading-5">
        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>

      {/* Horizontal rolling arrow inside #ffc200 circle */}
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ffc200] text-[#292929]">
        <span className="flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-8">
          <ArrowIcon />
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 flex -translate-x-8 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
        >
          <ArrowIcon />
        </span>
      </span>
    </Action>
  );
}
