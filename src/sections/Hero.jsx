import { Clock, MapPin, Users } from 'lucide-react';
import data from '../data/data.json';
import OpeningHoursPill from '../components/common/OpeningHoursPill.jsx';
import { Eyebrow } from '../components/common/SectionHeading.jsx';
import { BookButton, CallButton } from '../components/common/buttons.jsx';
import { ToothIcon } from '../components/common/icons.jsx';
import { clinic, img } from '../utils/whatsapp.js';

function TrustCard({ icon: Icon, title, sub }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-borderblue bg-white px-4 py-3 shadow-card">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lightblue text-primary">
        <Icon className="h-6 w-6" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-extrabold leading-snug text-heading">{title}</span>
        <span className="block text-xs font-semibold leading-snug text-muted">{sub}</span>
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero-gradient overflow-hidden">
      <div className="mx-auto grid site-container items-center gap-8 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-16 lg:pt-14">
        {/* Big hero doctor image: full width first on mobile, half the banner on desktop */}
        <figure className="relative order-1 lg:order-2">
          {/* Big transparent dentist cutout blended into the Everyday-blue arch:
              pale radial panel, soft circles and a faint molar pattern behind her,
              so there is no white photo box and the face, model and gloves stay whole. */}
          <div className="relative h-[470px] overflow-hidden rounded-t-[9rem] rounded-b-[2rem] shadow-soft min-[400px]:h-[540px] sm:h-[620px] sm:rounded-t-[12rem] lg:h-[690px] lg:rounded-t-[14rem] bg-[radial-gradient(circle_at_50%_16%,#ffffff_0%,#e3f0ff_38%,#b9dcff_76%,#8fc6fb_100%)]">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/45" />
            <div aria-hidden="true" className="absolute -left-20 top-1/3 h-48 w-48 rounded-full border-[22px] border-white/35" />
            <div aria-hidden="true" className="absolute left-1/2 top-[8%] h-72 w-72 -translate-x-1/2 rounded-full bg-white/55 blur-2xl" />
            <ToothIcon className="absolute left-[7%] top-[15%] h-10 w-10 rotate-[-12deg] text-white/60" />
            <ToothIcon className="absolute right-[8%] top-[30%] h-8 w-8 rotate-[14deg] text-primary/15" />
            <ToothIcon className="absolute bottom-[24%] left-[5%] h-7 w-7 rotate-[10deg] text-primary/10" />
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-40 w-[130%] -translate-x-1/2 rounded-[100%] bg-primary/20 blur-xl" />
            <img src={img(data.images.hero)} alt="Demo hero image of a dentist holding a teeth model"
              width="920" height="1169" fetchPriority="high" decoding="async"
              className="absolute inset-x-0 bottom-0 mx-auto h-full w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(8,70,140,0.22)]" />
          </div>
          {/* Floating tagline card overlaps only the arch's bottom edge, below the gloves/model */}
          <figcaption className="relative z-10 mx-4 -mt-7 rounded-2xl border border-borderblue bg-white/95 px-5 py-3.5 shadow-card backdrop-blur sm:mx-6 sm:w-fit">
            <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">Demo hero image</span>
            <span className="block font-display text-base font-extrabold text-heading">{clinic.heroCaptionTitle}</span>
            <span className="block text-sm font-semibold text-muted">{clinic.heroCaptionSub}</span>
          </figcaption>
        </figure>

        <div className="order-2 text-center lg:order-1 lg:text-left">
          <Eyebrow>{clinic.heroBadge}</Eyebrow>
          <h1 className="mx-auto mt-4 max-w-[16ch] text-[2.35rem] font-extrabold leading-[1.14] sm:max-w-none sm:text-5xl lg:mx-0 xl:text-6xl">
            {clinic.heroTitleA} <span className="text-primary">{clinic.heroTitleB}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed sm:text-lg lg:mx-0">{clinic.heroText}</p>
          <OpeningHoursPill className="mt-5 justify-center lg:justify-start" />
          <div className="mt-6 grid gap-3 min-[480px]:grid-cols-2 lg:flex lg:flex-wrap">
            <BookButton className="w-full whitespace-nowrap lg:w-auto" />
            <CallButton label={`Call ${clinic.phoneDisplay}`} className="w-full whitespace-nowrap lg:w-auto" />
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <TrustCard icon={MapPin} title="Uttara, Dhaka" sub={clinic.addressShort} />
            <TrustCard icon={Clock} title="Sat - Thu" sub="10 AM-1 PM & 3-8 PM" />
            <TrustCard icon={Users} title="20K on Facebook" sub="100% recommend (15 reviews)" />
          </div>
        </div>
      </div>
    </section>
  );
}
