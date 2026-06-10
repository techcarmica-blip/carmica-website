import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'

const Section = ({ title, links }) => (
  <div>
    <h2 className="text-xs uppercase tracking-widest font-mono font-medium text-[#C9A84C] mb-4 pb-2 border-b border-[#C9A84C]/20">
      {title}
    </h2>
    <ul className="space-y-2">
      {links.map(({ label, href }) => (
        <li key={href}>
          <Link
            to={href}
            className="text-sm text-[#8A8A8A] hover:text-[#F5F0E8] transition-colors flex items-center gap-2 group"
          >
            <span className="w-1 h-1 rounded-full bg-[#C9A84C]/40 group-hover:bg-[#C9A84C] transition-colors flex-shrink-0" />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
)

const corePages = [
  { label: 'Home', href: '/' },
  { label: 'Plans & Pricing', href: '/plans' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Our Studio', href: '/studio' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const servicePages = [
  { label: 'Ceramic Coating', href: '/services/ceramic-coating-pune' },
  { label: 'Car Detailing', href: '/services/car-detailing-pune' },
  { label: 'Car Wash Top-Up', href: '/services/car-wash-top-up-pune' },
  { label: 'Paint Protection', href: '/services/paint-protection-pune' },
]

const areaPages = [
  { label: 'Kalyani Nagar', href: '/areas/kalyani-nagar' },
  { label: 'Koregaon Park', href: '/areas/koregaon-park' },
  { label: 'Viman Nagar', href: '/areas/viman-nagar' },
  { label: 'Kharadi', href: '/areas/kharadi' },
  { label: 'Wagholi', href: '/areas/wagholi' },
  { label: 'Hadapsar', href: '/areas/hadapsar' },
  { label: 'Magarpatta', href: '/areas/magarpatta' },
  { label: 'Camp', href: '/areas/camp' },
]

const landingPages = [
  { label: 'Signature Package — Landing', href: '/lp/signature' },
  { label: 'Signature Black — Landing', href: '/lp/signature-black' },
  { label: 'Ceramic Coating Pune — Ad Page', href: '/lp/ceramic-coating-pune' },
]

const contentPages = [
  { label: 'Blog', href: '/blog' },
  { label: 'Articles', href: '/articles' },
]

const seoServices = [
  { label: 'Ceramic Coating Pune', href: '/ceramic-coating-pune' },
  { label: 'Graphene Coating Pune', href: '/graphene-coating-pune' },
  { label: 'PPF Paint Protection Film Pune', href: '/ppf-paint-protection-film-pune' },
  { label: 'Deep Interior Car Cleaning Pune', href: '/deep-interior-car-cleaning-pune' },
  { label: 'Foam Wash Car Detailing Pune', href: '/foam-wash-car-detailing-pune' },
  { label: 'Full Car Detailing Package Pune', href: '/full-car-detailing-package-pune' },
  { label: 'Silver Detailing Package Pune', href: '/silver-detailing-package-pune' },
  { label: 'Gold Detailing Package Pune', href: '/gold-detailing-package-pune' },
  { label: 'Platinum Detailing Package Pune', href: '/platinum-detailing-package-pune' },
  { label: 'New Car Protection Package Pune', href: '/new-car-protection-package-pune' },
  { label: 'Monsoon Car Protection Pune', href: '/monsoon-car-protection-pune' },
  { label: 'Windshield Glass Coating Pune', href: '/windshield-glass-coating-pune' },
  { label: 'Headlight Restoration Pune', href: '/headlight-restoration-pune' },
  { label: 'Engine Bay Cleaning Pune', href: '/engine-bay-cleaning-pune' },
  { label: 'Underbody Rust Protection Pune', href: '/underbody-rust-protection-pune' },
  { label: 'Car AC Cleaning Pune', href: '/car-ac-cleaning-pune' },
  { label: 'Paint Correction Pune', href: '/paint-correction-pune' },
  { label: 'Car Odour Removal Pune', href: '/car-odour-removal-pune' },
  { label: 'Pre-Sale Car Detailing Pune', href: '/pre-sale-car-detailing-pune' },
  { label: 'Fleet & Corporate Detailing Pune', href: '/fleet-corporate-detailing-pune' },
  { label: 'Luxury SUV Detailing Pune', href: '/luxury-suv-detailing-pune' },
  { label: 'Doorstep Car Detailing Pune', href: '/doorstep-car-detailing-pune' },
  { label: 'Bike Detailing Pune', href: '/bike-detailing-pune' },
]

const seoModels = [
  { label: 'Hyundai Creta — Ceramic Coating', href: '/hyundai-creta-ceramic-coating-pune' },
  { label: 'Kia Seltos — PPF & Detailing', href: '/kia-seltos-ppf-detailing-pune' },
  { label: 'Mahindra XUV700 — Ceramic Coating', href: '/mahindra-xuv700-ceramic-coating-pune' },
  { label: 'Tata Nexon — Detailing', href: '/tata-nexon-detailing-pune' },
  { label: 'Toyota Innova HyCross — Detailing', href: '/toyota-innova-hycross-detailing-pune' },
  { label: 'Mahindra Scorpio N — Detailing', href: '/mahindra-scorpio-n-detailing-pune' },
  { label: 'Tata Harrier — Detailing', href: '/tata-harrier-detailing-pune' },
  { label: 'Maruti Grand Vitara — Detailing', href: '/maruti-grand-vitara-detailing-pune' },
  { label: 'Honda City — Detailing', href: '/honda-city-detailing-pune' },
  { label: 'VW Taigun — Detailing', href: '/vw-taigun-detailing-pune' },
  { label: 'Skoda Kushaq — Detailing', href: '/skoda-kushaq-detailing-pune' },
  { label: 'Toyota Fortuner — Detailing', href: '/toyota-fortuner-detailing-pune' },
  { label: 'Mahindra Thar Roxx — Detailing', href: '/mahindra-thar-roxx-detailing-pune' },
  { label: 'MG Hector — Detailing', href: '/mg-hector-detailing-pune' },
  { label: 'Jeep Compass — Detailing', href: '/jeep-compass-detailing-pune' },
  { label: 'Hyundai Tucson — Detailing', href: '/hyundai-tucson-detailing-pune' },
  { label: 'BMW — Detailing Pune', href: '/bmw-detailing-pune' },
  { label: 'Mercedes-Benz — Detailing Pune', href: '/mercedes-benz-detailing-pune' },
  { label: 'Audi — Detailing Pune', href: '/audi-detailing-pune' },
  { label: 'Range Rover — Detailing Pune', href: '/range-rover-detailing-pune' },
  { label: 'Tata Sierra — Detailing', href: '/tata-sierra-detailing-pune' },
  { label: 'Mahindra XUV 3XO — Detailing', href: '/mahindra-xuv3xo-detailing-pune' },
  { label: 'Kia Carens — Detailing', href: '/kia-carens-detailing-pune' },
  { label: 'Hyundai Alcazar — Detailing', href: '/hyundai-alcazar-detailing-pune' },
  { label: 'Toyota Camry / Vellfire — Detailing', href: '/toyota-camry-vellfire-detailing-pune' },
  { label: 'Maruti Fronx — Detailing', href: '/maruti-fronx-detailing-pune' },
  { label: 'Tata Nexon EV — Detailing', href: '/tata-nexon-ev-detailing-pune' },
  { label: 'Supercar Detailing Pune', href: '/supercar-detailing-pune' },
  { label: 'Royal Enfield & KTM — Detailing', href: '/royal-enfield-ktm-detailing-pune' },
  { label: 'Volvo — Detailing Pune', href: '/volvo-detailing-pune' },
]

const seoLocalities = [
  { label: 'Car Detailing — Kharadi', href: '/car-detailing-kharadi-pune' },
  { label: 'Ceramic Coating — Viman Nagar', href: '/ceramic-coating-viman-nagar-pune' },
  { label: 'Car Detailing — Hadapsar', href: '/car-detailing-hadapsar-pune' },
  { label: 'PPF Detailing — Kalyani Nagar', href: '/ppf-detailing-kalyani-nagar-pune' },
  { label: 'Car Detailing — Koregaon Park', href: '/car-detailing-koregaon-park-pune' },
  { label: 'Graphene Coating — Wagholi', href: '/graphene-coating-wagholi-pune' },
  { label: 'Car Detailing — Mundhwa', href: '/car-detailing-mundhwa-pune' },
  { label: 'Ceramic Coating — Magarpatta', href: '/ceramic-coating-magarpatta-pune' },
  { label: 'Car Detailing — Lohegaon', href: '/car-detailing-lohegaon-pune' },
  { label: 'Car Detailing — Dhanori', href: '/car-detailing-dhanori-pune' },
  { label: 'Car Detailing — Keshav Nagar', href: '/car-detailing-keshav-nagar-pune' },
  { label: 'PPF Detailing — Wadgaon Sheri', href: '/ppf-detailing-wadgaon-sheri-pune' },
  { label: 'Car Detailing — Manjri', href: '/car-detailing-manjri-pune' },
  { label: 'Car Detailing — Wanwadi', href: '/car-detailing-wanwadi-pune' },
  { label: 'Car Detailing — Ghorpadi', href: '/car-detailing-ghorpadi-pune' },
  { label: 'Car Detailing — Yerwada', href: '/car-detailing-yerwada-pune' },
  { label: 'Car Detailing — Amanora', href: '/car-detailing-amanora-pune' },
  { label: 'Car Detailing — Vishrantwadi', href: '/car-detailing-vishrantwadi-pune' },
  { label: 'Car Detailing — Nagar Road', href: '/car-detailing-nagar-road-pune' },
  { label: 'PPF Detailing — Phursungi', href: '/ppf-detailing-phursungi-pune' },
]

const seoBrands = [
  { label: 'CarPro CQuartz — Ceramic Coating', href: '/carpro-cquartz-ceramic-coating-pune' },
  { label: 'CarPro Hydro2 — Review India', href: '/carpro-hydro2-review-india' },
  { label: 'CarPro Eraser — Paint Prep India', href: '/carpro-eraser-paint-prep-india' },
  { label: 'STEK DYNOshield PPF — Pune', href: '/stek-dynoshield-ppf-pune' },
  { label: 'STEK DYNOmatte PPF — Pune', href: '/stek-dynomatte-ppf-pune' },
  { label: 'STEK vs 3M PPF — India', href: '/stek-vs-3m-ppf-india' },
  { label: 'Knight Skin PPF — Pune', href: '/knight-skin-ppf-pune' },
  { label: 'Knight Skin vs STEK PPF', href: '/knight-skin-vs-stek-ppf' },
  { label: 'Detailmax Products — Pune', href: '/detailmax-products-pune' },
  { label: 'Best Ceramic Coating Brands India', href: '/best-ceramic-coating-brands-india' },
  { label: 'CarPro Perl — Tyre & Trim India', href: '/carpro-perl-tyre-trim-india' },
]

const seoEducation = [
  { label: 'Compounding & Polishing Pune', href: '/compounding-polishing-pune' },
  { label: 'Ceramic vs Graphene Coating Pune', href: '/ceramic-vs-graphene-coating-pune' },
  { label: 'Graphene vs Ceramic Coating India', href: '/graphene-vs-ceramic-coating-india' },
  { label: 'What Is Ceramic Coating? India', href: '/what-is-ceramic-coating-india' },
  { label: 'What Is Graphene Coating? India', href: '/what-is-graphene-coating-india' },
  { label: 'Ceramic Coating vs PPF India', href: '/ceramic-coating-vs-ppf-india' },
  { label: 'Ceramic Coating Cost Pune 2025', href: '/ceramic-coating-cost-pune-2025' },
  { label: 'PPF Cost Pune', href: '/ppf-cost-pune' },
  { label: 'Car Protection — Monsoon Pune', href: '/car-protection-monsoon-pune' },
  { label: 'Monsoon Car Protection Package', href: '/monsoon-car-protection-pune' },
  { label: 'What Is Paint Compounding? India', href: '/what-is-paint-compounding-india' },
  { label: 'Is Ceramic Coating Worth It? India', href: '/is-ceramic-coating-worth-it-india' },
  { label: 'Maintain Ceramic Coated Car India', href: '/maintain-ceramic-coated-car-india' },
  { label: 'Automatic vs Hand Wash India', href: '/automatic-vs-hand-wash-india' },
  { label: 'Remove Water Spots — Car Paint Pune', href: '/remove-water-spots-car-paint-pune' },
  { label: 'New Car Detailing Guide India', href: '/new-car-detailing-guide-india' },
  { label: 'Car Detailing & Resale Value India', href: '/car-detailing-resale-value-india' },
]

export default function SiteLinks() {
  return (
    <>
      <SEOHead
        title="All Pages — Carmica Auto Detail Pune | Site Index"
        description="Complete index of all Carmica Auto Detail pages — services, car model guides, Pune localities, brand comparisons, and detailing education."
        canonical="/site-links"
      />

      <main className="min-h-screen bg-[#0A0A0A] text-[#F5F0E8]">
        <section className="section-wrapper section-padding pt-20 md:pt-28">
          <div className="max-w-6xl mx-auto">
            <p className="text-[#C9A84C] text-sm font-mono uppercase tracking-widest mb-4">Site Index</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight">All Pages</h1>
            <p className="text-[#8A8A8A] text-lg mb-12 max-w-2xl">
              Every page on the Carmica website — core pages, service guides, car model pages, locality pages, brand comparisons, and educational content.
            </p>

            {/* Core + Services grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
              <Section title="Core Pages" links={corePages} />
              <Section title="Service Pages" links={servicePages} />
              <Section title="Areas We Serve" links={areaPages} />
              <div className="space-y-10">
                <Section title="Landing Pages" links={landingPages} />
                <Section title="Blog & Articles" links={contentPages} />
              </div>
            </div>

            <div className="border-t border-[#C9A84C]/15 pt-12 mb-14">
              <p className="text-[#C9A84C] text-xs font-mono uppercase tracking-widest mb-8">SEO Content Pages — 100 Pages</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                <Section title={`Services (${seoServices.length})`} links={seoServices} />
                <Section title={`Car Models (${seoModels.length})`} links={seoModels} />
                <div className="space-y-10">
                  <Section title={`Localities (${seoLocalities.length})`} links={seoLocalities} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pb-16">
              <Section title={`Brand & Product Pages (${seoBrands.length})`} links={seoBrands} />
              <Section title={`Education & Guides (${seoEducation.length})`} links={seoEducation} />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
