import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import data from "../data/data.json";
import blogData from "../data/blog-data.json";
import { SERVICE_ICONS } from "../constants/icons.js";
import {
  BlogCard,
  DoctorCard,
  ReviewCard,
  ServiceCard,
  WhyChooseCard,
} from "../components/cards/cards.jsx";
import Reveal from "../components/common/Reveal.jsx";
import SectionHeading, {
  Eyebrow,
} from "../components/common/SectionHeading.jsx";
import { FacebookIcon, WhatsAppIcon } from "../components/common/icons.jsx";
import { clinic, img, telLink, whatsappLink } from "../utils/whatsapp.js";
import { preselectBooking } from "../utils/booking.js";

const AppointmentForm = lazy(
  () => import("../components/forms/AppointmentForm.jsx"),
);

const wrap = "mx-auto site-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8";

export function ExteriorStrip() {
  return (
    <section className="mx-auto site-container px-4 pt-10 sm:px-6 lg:px-8">
      <Reveal>
        <figure className="overflow-hidden rounded-[2rem] shadow-soft">
          <img
            src={img(data.images.heroClinic)}
            alt="Lumina Dental new clinic exterior and signboard, Plot 111, Road 7, Sector 4, Uttara"
            width="1400"
            height="1050"
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover sm:aspect-[21/9]"
          />
        </figure>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 py-3 font-extrabold text-heading">
          <span>Our New Clinic - 111 Periwinkle Selina</span>
          <span className="text-primary">{clinic.addressShort}</span>
        </figcaption>
      </Reveal>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {[
          ["Address", clinic.address],
          ["Opening Hours", data.openingHours.display],
          ["Call Us", `${clinic.phoneDisplay} · Appointment by phone`],
          [
            "Facebook",
            `${data.reviews.facebookFollowers} followers · 100% recommend (${data.reviews.facebookCount} reviews)`,
          ],
        ].map(([title, text]) => (
          <article
            key={title}
            className="rounded-3xl border border-borderblue bg-softbg p-4 sm:p-6"
          >
            <h3 className="font-bold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed">{text}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 rounded-[2rem] bg-navy p-5 text-center shadow-soft sm:gap-5 sm:p-7 lg:grid-cols-4">
        {data.trustStrip.map((item) => (
          <div key={item.label}>
            <p className="font-display text-2xl font-extrabold !text-white sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1 text-xs font-bold leading-relaxed text-white/75 sm:text-sm">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutSection({ hideTitle = false } = {}) {
  const about = data.aboutSection;
  return (
    <section className={wrap}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <figure>
            <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={img(about.images[0].src)}
                alt={about.images[0].alt}
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-[center_42%]"
              />
              {about.images[0].demo && (
                <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-xs font-extrabold text-white">
                  Demo image
                </span>
              )}
            </div>
            <figcaption className="mt-2 text-xs font-bold text-muted">
              {about.images[0].caption}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal>
          {!hideTitle && (
            <>
              <Eyebrow>{about.eyebrow}</Eyebrow>
              <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                {about.heading}
              </h2>
            </>
          )}
          <p className="mt-2 font-display text-base font-extrabold text-primary sm:text-lg">
            “{about.tagline}”
          </p>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-heading sm:text-base">
            {about.intro}
          </p>
          {about.story.map((para) => (
            <p
              key={para.slice(0, 24)}
              className="mt-2.5 text-sm leading-relaxed"
            >
              {para}
            </p>
          ))}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {about.serviceGroups.map((group) => (
              <span
                key={group.title}
                className="rounded-full bg-lightblue px-2.5 py-1 text-[11px] font-extrabold text-primary"
              >
                {group.title}
              </span>
            ))}
          </div>
          <ul className="mt-4 grid gap-2 text-sm font-semibold text-heading">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {clinic.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              {clinic.hoursDisplay} · Friday closed
            </li>
            <li>
              <a
                href={telLink}
                className="flex min-h-9 items-center gap-2.5 transition hover:text-primary"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                Call: {clinic.phoneDisplay}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              to="/about"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary px-5 py-2.5 text-sm font-extrabold text-primary transition hover:bg-lightblue"
            >
              More About Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="blue-gradient inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-card transition"
            >
              All 10 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>

      <p className="mx-auto mt-4 max-w-3xl text-center text-xs font-semibold leading-relaxed text-muted">
        {about.verifiedNote}
      </p>
    </section>
  );
}

export function WhyChooseSection() {
  const why = data.whyChoose;
  return (
    <section className="bg-softbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow={why.eyebrow}
          title={why.heading}
          text={why.intro}
        />
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <figure>
              <img
                src={img(why.mainImage.src)}
                alt={why.mainImage.alt}
                width="1200"
                height="1600"
                loading="lazy"
                decoding="async"
                className="mx-auto aspect-[3/4] w-full max-w-md rounded-[2rem] object-cover shadow-soft lg:max-w-none"
              />
              <figcaption className="mt-2 text-center text-sm font-bold text-muted lg:text-left">
                {why.mainImage.caption}
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-4">
            {why.strip.map((item) => {
              const Icon = SERVICE_ICONS[item.icon] || SERVICE_ICONS.sparkles;
              return (
                <Reveal key={item.title}>
                  <article className="flex items-start gap-4 rounded-3xl border border-borderblue bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft sm:p-6">
                    <span className="blue-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-bold leading-snug text-heading">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed">
                        {item.text}
                      </span>
                    </span>
                  </article>
                </Reveal>
              );
            })}
            <Reveal>
              <div className="rounded-3xl bg-navy p-5 shadow-soft sm:p-6">
                <p className="font-display text-lg font-extrabold !text-white">
                  Not sure which treatment you need?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/75">
                  Book a consultation and the doctor will examine your teeth and
                  explain the right option clearly.
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp {clinic.whatsappDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {(why.highlights || []).map((item) => {
            const Icon = SERVICE_ICONS[item.icon] || SERVICE_ICONS.sparkles;
            return (
              <Reveal key={item.title} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-borderblue bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="relative overflow-hidden">
                    <img
                      src={img(item.image)}
                      alt={item.imageAlt || item.title}
                      width="1000"
                      height="625"
                      loading="lazy"
                      decoding="async"
                      style={
                        item.imagePosition
                          ? { objectPosition: item.imagePosition }
                          : undefined
                      }
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-extrabold text-white">
                      {item.imageCaption}
                    </span>
                    <span className="blue-gradient absolute -bottom-1 right-4 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-2xl text-white shadow-card ring-4 ring-white">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 pt-8 sm:p-6 sm:pt-9">
                    <h3 className="text-xl font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed">
                      {item.text}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.points.map((point) => (
                        <span
                          key={point}
                          className="rounded-full bg-lightblue px-3 py-1.5 text-xs font-extrabold text-primary"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.cards.map((item) => (
            <Reveal key={item.title} className="h-full">
              <WhyChooseCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function usePreviewCount(mobile, desktop) {
  const [count, setCount] = useState(mobile);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setCount(mq.matches ? desktop : mobile);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [mobile, desktop]);
  return count;
}

export function ServicesPreview() {
  const initial = usePreviewCount(4, 8);
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? data.services : data.services.slice(0, initial);
  return (
    <section className="bg-sectionbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Our Services"
          title="Complete dental treatment"
          text="See every treatment clearly: who needs it, what happens and aftercare. Tap View Details to learn, or Book and the service is selected in the form."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {shown.map((s) => (
            <Reveal key={s.name} className="h-full">
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-primary shadow-card transition hover:bg-lightblue"
          >
            {expanded
              ? "View Less"
              : `View More Services (${data.services.length - initial} more)`}
            <ChevronDown
              className={`h-5 w-5 transition ${expanded ? "rotate-180" : ""}`}
            />
          </button>
          <Link
            to="/services"
            className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
          >
            All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DoctorsSection() {
  return (
    <section className="bg-softbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Meet Our Doctors"
          title={`Doctors at ${clinic.name}`}
          text="Choose your doctor clearly: photo, role, specialty focus, chamber and consultation days on every card."
        />
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:gap-6">
          {data.doctors.map((d) => (
            <Reveal key={d.slug} className="h-full">
              <DoctorCard doctor={d} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalleryPreview() {
  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="Clinic Gallery"
        title={`Inside ${clinic.name}`}
        text="Real photos inside Lumina Dental - reception, consultation rooms, waiting lounge, treatment, before and after whitening, and the Sector 4 building."
      />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {data.gallery.slice(0, 8).map((g) => (
          <Reveal key={g.src} className="h-full">
            <figure className="group h-full overflow-hidden rounded-3xl bg-white shadow-card">
              <span className="relative block overflow-hidden">
                <img
                  src={img(g.src)}
                  alt={g.alt || g.caption}
                  width="1024"
                  height="768"
                  loading="lazy"
                  decoding="async"
                  style={
                    g.position ? { objectPosition: g.position } : undefined
                  }
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white ${g.demo ? "bg-navy/80" : "bg-primary/90"}`}
                >
                  {g.source}
                </span>
              </span>
              <figcaption className="px-3.5 py-3 text-xs font-bold leading-snug text-heading sm:text-sm">
                {g.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          to="/gallery"
          className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
        >
          View Full Gallery ({data.gallery.length} photos)
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}

export function SmileResultsSection() {
  const navigate = useNavigate();
  const r = data.results;
  return (
    <section className={wrap}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <figure>
            <img
              src={img(r.image)}
              alt={r.imageAlt}
              width="1100"
              height="1374"
              loading="lazy"
              decoding="async"
              className="mx-auto aspect-[4/5] w-full max-w-lg rounded-[2rem] object-cover shadow-soft lg:max-w-none"
            />
            <figcaption className="mt-2 text-center text-sm font-bold text-muted lg:text-left">
              {r.caption}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal>
          <Eyebrow>{r.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            {r.title}
          </h2>
          <p className="mt-4 leading-relaxed">{r.text}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-3xl border border-borderblue bg-softbg p-5 text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-secondary">
                Before
              </p>
              <p className="mt-1 font-display text-4xl font-extrabold text-heading">
                A3
              </p>
              <p className="mt-1 text-sm">Tooth shade before whitening</p>
            </div>
            <div className="rounded-3xl border border-borderblue bg-lightblue p-5 text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-secondary">
                After
              </p>
              <p className="mt-1 font-display text-4xl font-extrabold text-primary">
                C1
              </p>
              <p className="mt-1 text-sm">Tooth shade after whitening</p>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold leading-relaxed text-muted">
            {r.note}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => preselectBooking({ service: r.service }, navigate)}
              className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
            >
              Book Teeth Whitening
              <ArrowRight className="h-5 w-5" />
            </button>
            <Link
              to="/results"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
            >
              See Smile Results
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-sectionbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Patient Reviews"
          title="What our patients say"
          text={data.reviews.note}
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          <article className="rounded-3xl border border-borderblue bg-white p-6 text-center shadow-card sm:p-8">
            <p className="font-display text-5xl font-extrabold text-heading">
              {data.reviews.googleRating}
              <span className="text-2xl text-primary"> / 5</span>
            </p>
            <p className="mt-2 font-bold text-heading">
              Google rating · {data.reviews.googleCount} reviews
            </p>
            <p className="mt-1 text-sm">
              Read every review on the clinic Google Maps listing.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={data.googleMap.listingUrl}
                target="_blank"
                rel="noreferrer"
                className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-white shadow-card transition"
              >
                Read Google Reviews
              </a>
              <a
                href={data.googleMap.listingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-5 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
              >
                Write a Review
              </a>
            </div>
          </article>
          <article className="rounded-3xl border border-borderblue bg-white p-6 text-center shadow-card sm:p-8">
            <p className="font-display text-5xl font-extrabold text-heading">
              100%
            </p>
            <p className="mt-2 font-bold text-heading">
              Recommend on Facebook · {data.reviews.facebookCount} reviews
            </p>
            <p className="mt-1 text-sm">
              {data.reviews.facebookFollowers} followers follow {clinic.name} on
              Facebook.
            </p>
            <div className="mt-5">
              <a
                href={data.social.facebook[0].url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1877f2] px-5 py-3 text-sm font-extrabold text-white shadow-card transition"
              >
                Visit Facebook Page
              </a>
            </div>
          </article>
        </div>
        <h3 className="mt-12 text-center text-2xl font-bold">
          Demo patient stories
        </h3>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm font-semibold text-muted">
          These three stories are demo reviews for design only - not real
          patient reviews. Real ratings are shown above.
        </p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.reviews.demoItems.map((r) => (
            <Reveal key={r.name} className="h-full">
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogSection() {
  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="Dental Blog"
        title="Latest dental articles"
        text="Helpful general information about root canal, implants, whitening and daily dental care. Demo articles - the clinic will replace them with its own content."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogData.articles.slice(0, 3).map((a) => (
          <Reveal key={a.slug} className="h-full">
            <BlogCard article={a} />
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          to="/blog"
          className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
        >
          View All Articles
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}

export function FaqSection({ limit }) {
  const items = limit ? data.faq.slice(0, limit) : data.faq;
  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently asked questions"
        text="Quick answers about location, hours, booking and doctors."
      />
      <div className="mx-auto mt-10 grid max-w-3xl gap-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-3xl border border-borderblue bg-white px-5 py-4 shadow-card sm:px-6"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-heading [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="h-5 w-5 shrink-0 text-primary transition group-open:rotate-180" />
            </summary>
            <p className="mt-2 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
      {limit && (
        <div className="mt-8 text-center">
          <Link
            to="/faq"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
          >
            All Questions
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      )}
    </section>
  );
}

export function AppointmentSection() {
  return (
    <section id="appointment" className="scroll-mt-20 bg-sectionbg">
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-start">
          <div>
            <Eyebrow>Book Appointment</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Request your appointment on WhatsApp
            </h2>
            <p className="mt-3 leading-relaxed">
              Fill in the form and we will prepare a ready WhatsApp message for
              the clinic. Just press send - the clinic will confirm your serial.
            </p>
            <div className="mt-7 grid gap-3">
              <h3 className="text-xl font-bold">How booking works</h3>
              {data.bookingSteps.map((step) => (
                <article
                  key={step.step}
                  className="flex gap-4 rounded-3xl border border-borderblue bg-white p-4 shadow-card sm:p-5"
                >
                  <span className="blue-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold text-white">
                    {step.step}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-heading">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed">
                      {step.text}
                    </span>
                  </span>
                </article>
              ))}
              <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm font-bold leading-relaxed text-amber-800">
                Please choose Saturday to Thursday, 10:00 AM-1:00 PM or
                3:00-8:00 PM. Friday closed and lunch break 1:00-3:00 PM - no
                serial then.
              </p>
            </div>
            <ul className="mt-4 grid gap-2 text-sm font-semibold text-heading">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                {clinic.hoursDisplay} · Friday closed
              </li>
              <li>
                <a
                  href={telLink}
                  className="flex min-h-9 items-center gap-2.5 transition hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  Call: {clinic.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-9 items-center gap-2.5 transition hover:text-primary"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-whatsapp" />
                  WhatsApp: {clinic.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {clinic.address}
              </li>
            </ul>
          </div>
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white p-10 text-center font-bold text-heading shadow-card">
                Loading booking form…
              </div>
            }
          >
            <AppointmentForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export function MapSection() {
  return (
    <section className={wrap}>
      <SectionHeading
        eyebrow="Find Us"
        title="Visit us in Sector 4, Uttara"
        text={`${clinic.address}. Tap Get Directions and Google Maps will guide you to the clinic.`}
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <figure className="overflow-hidden rounded-[2rem] shadow-soft">
          <img
            src={img("images/exterior-entrance-sign.webp")}
            alt="Lumina Dental entrance and signboard, 111 Periwinkle Selina, Sector 4, Uttara"
            width="1400"
            height="1050"
            loading="lazy"
            decoding="async"
            className="h-[300px] w-full object-cover object-[center_42%] sm:h-[420px]"
          />
          <figcaption className="bg-navy px-5 py-3 text-sm font-extrabold text-white">
            Clinic entrance - 111 Periwinkle Selina, Plot 111, Road 7, Sector 4
          </figcaption>
        </figure>
        <div className="overflow-hidden rounded-[2rem] border border-borderblue shadow-soft">
          <iframe
            title={`Map - ${clinic.name}, Sector 4 Uttara`}
            src={data.googleMap.embedUrl}
            className="h-[340px] w-full sm:h-[420px] lg:h-full lg:min-h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href={data.googleMap.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="blue-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
        >
          <Navigation className="h-5 w-5" />
          Get Directions
        </a>
        <a
          href={data.googleMap.searchUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-extrabold text-primary transition hover:bg-lightblue"
        >
          Open in Google Maps
          <ExternalLink className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}

export function SocialSection() {
  const facebook = data.social.facebook[0];
  const embedUrl = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(facebook.url)}&tabs=timeline&width=500&height=650&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
  return (
    <section className="bg-softbg">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Social Media"
          title="Follow Lumina Dental on Facebook"
          text="Clinic updates, treatment photos and new-location news - directly from the official Lumina Dental Facebook page."
        />
        <div className="mx-auto mt-10 grid max-w-5xl items-center gap-6 lg:grid-cols-[1fr_500px]">
          <Reveal>
            <article className="rounded-[2rem] border border-borderblue bg-white p-6 shadow-card sm:p-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1877f2] text-white shadow-card">
                <FacebookIcon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-2xl font-bold">Lumina Dental</h3>
              <p className="mt-1 break-all text-sm font-extrabold text-primary">
                facebook.com/luminadentalbd
              </p>
              <p className="mt-4 font-display text-3xl font-extrabold text-heading">
                20,395 followers
              </p>
              <p className="mt-1 text-sm font-bold text-muted">
                100% recommend · 15 reviews
              </p>
              <p className="mt-4 leading-relaxed">
                Follow the page for clinic updates and message the clinic on
                Facebook for appointment information.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={facebook.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1877f2] px-6 py-3 text-sm font-extrabold text-white shadow-card transition"
                >
                  <FacebookIcon className="h-5 w-5" />
                  Follow on Facebook
                </a>
                <a
                  href="https://m.me/luminadentalbd"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#1877f2] px-6 py-3 text-sm font-extrabold text-[#1877f2] transition hover:bg-lightblue"
                >
                  Message Page
                </a>
              </div>
              <p className="mt-5 text-sm font-semibold leading-relaxed text-muted">
                If the Facebook feed does not load here, use the Follow or
                Message button above to open the official page.
              </p>
            </article>
          </Reveal>
          <Reveal>
            <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-[2rem] border border-borderblue bg-white shadow-soft">
              <iframe
                title="Lumina Dental Facebook page"
                src={embedUrl}
                width="500"
                height="650"
                loading="lazy"
                className="block h-[650px] w-full max-w-full border-0"
                style={{ overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
              <p className="border-t border-borderblue px-5 py-4 text-center text-sm font-bold text-muted">
                Feed not showing?{" "}
                <a
                  href={facebook.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-extrabold text-[#1877f2] underline"
                >
                  Open Lumina Dental on Facebook
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
