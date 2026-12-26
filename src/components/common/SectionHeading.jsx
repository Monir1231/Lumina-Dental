export function Eyebrow({ children }) {
  return (
    <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-lightblue px-3.5 py-1.5 text-center text-[11px] font-extrabold uppercase leading-snug tracking-[0.12em] text-primary sm:px-4 sm:text-xs sm:tracking-[0.14em]">
      {children}
    </span>
  );
}

export default function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 text-[1.7rem] font-bold leading-[1.22] sm:text-4xl sm:leading-tight">{title}</h2>
      {text && <p className="mt-3 text-[15px] leading-relaxed sm:text-base">{text}</p>}
    </div>
  );
}
