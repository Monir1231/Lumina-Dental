import Hero from '../sections/Hero.jsx';
import { usePageMeta } from '../utils/seo.js';
import {
  AboutSection, AppointmentSection, DoctorsSection, ExteriorStrip, FaqSection, GalleryPreview,
  BlogSection, MapSection, ReviewsSection, ServicesPreview, SmileResultsSection,
  SocialSection, WhyChooseSection,
} from '../sections/HomeSections.jsx';

export default function Home() {
  usePageMeta('', 'Lumina Dental demo concept - dental clinic in Sector 4, Uttara, Dhaka. Root canal, implant, orthodontics, smile design and teeth whitening. Request an appointment online.');
  return (
    <>
      <Hero />
      <ExteriorStrip />
      <AboutSection />
      <ServicesPreview />
      <DoctorsSection />
      <AppointmentSection />
      <WhyChooseSection />
      <SmileResultsSection />
      <GalleryPreview />
      <ReviewsSection />
      <SocialSection />
      <BlogSection />
      <FaqSection limit={4} />
      <MapSection />
    </>
  );
}
