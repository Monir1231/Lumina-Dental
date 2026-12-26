import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { Eyebrow } from './SectionHeading.jsx';
import { BookButton, WhatsAppButton } from './buttons.jsx';
import { usePageMeta } from '../../utils/seo.js';

export default function PageHero({ eyebrow, title, text }) {
  usePageMeta(title, text);
  return (
    <section className="hero-gradient">
      <div className="mx-auto site-container px-4 py-10 text-center sm:px-6 sm:py-16 sm:text-left lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center justify-center gap-1 text-sm font-bold text-muted sm:justify-start">
          <Link to="/" className="inline-flex min-h-8 items-center transition hover:text-primary">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-primary" aria-current="page">{eyebrow}</span>
        </nav>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mx-auto mt-4 max-w-3xl text-[2rem] font-extrabold leading-[1.18] sm:mx-0 sm:text-5xl sm:leading-tight">{title}</h1>
        {text && <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed sm:mx-0 sm:text-lg">{text}</p>}
        <div className="mt-7 grid gap-3 min-[480px]:grid-cols-2 sm:flex sm:flex-wrap">
          <BookButton className="w-full sm:w-auto" />
          <WhatsAppButton className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
