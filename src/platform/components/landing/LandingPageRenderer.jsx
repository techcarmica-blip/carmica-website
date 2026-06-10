import { Helmet } from 'react-helmet-async';
import HeroSection from './sections/HeroSection';
import ProblemSection from './sections/ProblemSection';
import FeaturesSection from './sections/FeaturesSection';
import StepsSection from './sections/StepsSection';
import TestimonialsSection from './sections/TestimonialsSection';
import PricingSection from './sections/PricingSection';
import FAQSection from './sections/FAQSection';
import CTABannerSection from './sections/CTABannerSection';
import { SITE_URL } from '../../../constants/site';

const SECTION_MAP = {
  hero: HeroSection,
  problem: ProblemSection,
  features: FeaturesSection,
  steps: StepsSection,
  testimonials: TestimonialsSection,
  pricing: PricingSection,
  faq: FAQSection,
  cta_banner: CTABannerSection,
};

export default function LandingPageRenderer({ page }) {
  const { meta, sections = [] } = page;

  return (
    <>
      <Helmet>
        <title>{meta.seoTitle || meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.noindex && <meta name="robots" content="noindex" />}
        {meta.canonical && (
          <link rel="canonical" href={`${SITE_URL}${meta.canonical}`} />
        )}
      </Helmet>

      <div className="min-h-screen">
        {sections.map((section, i) => {
          const SectionComponent = SECTION_MAP[section.type];
          if (!SectionComponent) return null;
          return <SectionComponent key={i} section={section} />;
        })}
      </div>
    </>
  );
}
