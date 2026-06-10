import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Full Car Detailing Packages in Pune | Pure, Shield & Black Shield+ | Carmica',
    description:
      "Carmica's full car detailing packages in Pune — Pure (wash), Shield (ceramic + polish), Black Shield+ (PPF + graphene + full restoration). Transparent pricing. Book today.",
    canonical: '/full-car-detailing-package-pune',
  },
  hero: {
    eyebrow: 'Detailing Packages — Pune',
    h1: 'Full Car Detailing Packages in Pune — Pure, Shield & Black Shield+',
    intro:
      "We've designed comprehensive packages to cover every car, every budget, and every level of protection need. Whether you want a professional clean and polish or the complete armour of PPF + graphene + interior restoration, Carmica Auto Detail has a package for you.",
  },
  sections: [
    {
      type: 'table',
      heading: 'Package Comparison at a Glance',
      headers: ['Feature', 'Pure — ₹499', 'Shield — ₹9,999', 'Black Shield+ — ₹24,999'],
      rows: [
        ['Snow foam wash', '✅', '✅', '✅'],
        ['Two-bucket contact wash', '✅', '✅', '✅'],
        ['Interior vacuum & wipe', '✅', '✅', '✅'],
        ['Deep interior clean', '❌', '✅', '✅'],
        ['1-step compounding & polish', '❌', '✅', '✅'],
        ['2-step paint correction', '❌', '❌', '✅'],
        ['Ceramic coating', '❌', '✅ (2–3 yr)', '✅'],
        ['Graphene coating', '❌', '❌', '✅ (7+ yr)'],
        ['PPF (partial front)', '❌', '❌', '✅'],
        ['Windshield coating', '❌', '✅', '✅'],
        ['Engine bay cleaning', '❌', '❌', '✅'],
        ['Ozone interior treatment', '❌', '❌', '✅'],
        ['Tyre dressing', '✅', '✅', '✅'],
        ['Time required', '1–2 hrs', '1–2 days', '3–5 days'],
        ['Price', '₹499/visit', '₹9,999/visit', '₹24,999/visit'],
      ],
    },
    {
      type: 'body',
      heading: '',
      paragraphs: [
        'Prices vary by car size. SUVs and luxury cars are priced higher. Contact us via WhatsApp for an exact quote based on your car model and current paint condition.',
      ],
    },
    {
      type: 'body',
      heading: 'Pure — The Foam Wash',
      paragraphs: [
        "Pure (₹499/visit) is Carmica's professional-grade foam wash. It covers everything your car needs to look clean and presentable, done correctly without swirl marks or shortcuts. You get a snow foam pre-wash, two-bucket contact wash, wheel and tyre clean, exterior glass cleaning, interior vacuum and wipe-down, air vent dusting, and tyre dressing.",
        "Ideal car profiles: Any car that needs a regular professional wash every month. Cars with ceramic or graphene coatings that need a safe pH-neutral maintenance wash. People who are trying Carmica for the first time before committing to a larger service.",
      ],
    },
    {
      type: 'body',
      heading: 'Shield — Full Car Ceramic Coating',
      paragraphs: [
        "Shield (₹9,999/visit) is our most popular all-rounder. It transforms a car that looks average or tired into something genuinely stunning — and then locks that finish in with a professional full-car ceramic coating.",
        "What you get: Full foam wash and iron decontamination, clay bar treatment, 1-step machine compounding and polish to remove swirl marks and restore gloss, a deep interior clean (seat shampoo, carpet extraction, dashboard and door panel clean), windshield glass coating for rain repellence, full car ceramic coating, and tyre dressing.",
        'Ideal car profiles: Cars in the ₹10–25 lakh range with 6 months or more of road use. Hyundai Creta, Kia Seltos, Honda City, Maruti Grand Vitara, Mahindra Scorpio-N, Toyota Innova HyCross. New cars that want solid protection without the premium of graphene or PPF.',
      ],
    },
    {
      type: 'body',
      heading: 'Black Shield+ — Graphene + PPF Total Armour',
      paragraphs: [
        "Black Shield+ (₹24,999/visit) is the most comprehensive protection available. It is designed for premium cars where paint repair is expensive and long-term protection is a priority. Includes the Carmica Gloss Certificate — 85 GU guaranteed for 24 months.",
        "What you get: Full foam wash and decontamination, 2-step paint correction to remove 85–95% of all defects, partial front PPF installation on high-impact zones (STEK or Knight Skin), graphene coating on all painted surfaces, windshield coating, full deep interior restoration (seat shampoo, leather conditioning, carpet extraction, ozone treatment), and engine bay cleaning.",
        'Ideal car profiles: BMW 3/5 Series, Mercedes C/E-Class, Audi A4/Q5, Range Rover, Toyota Fortuner, Jeep Meridian. Any car above ₹25 lakh where you want to protect your investment for the long term.',
      ],
    },
    {
      type: 'body',
      heading: 'Can I Customise a Package?',
      paragraphs: [
        "Absolutely. All three packages are starting points, not rigid boxes. We can add paint correction to the Gold package, swap graphene for ceramic on the Platinum, add underbody rust protection or headlight restoration to any package, or create a completely custom quote for your specific car and budget. WhatsApp us a photo of your car and describe what you're looking to achieve — we'll give you an honest recommendation.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Which package is best for a new car?',
          a: "For a brand-new car, we recommend the Gold package at minimum — or our dedicated New Car Protection package. New paint is the ideal canvas for coating. There's no need for heavy correction, which keeps costs down.",
        },
        {
          q: 'How do I know which package my car needs?',
          a: "WhatsApp us a photo of your car and a brief description of its condition and your goals. We'll recommend the right package honestly — we won't upsell you to a Platinum when Silver meets your needs.",
        },
        {
          q: 'Do prices include GST?',
          a: 'Prices shown are exclusive of GST. We provide proper GST invoices for all services.',
        },
        {
          q: 'How long does the Platinum package take?',
          a: 'The Platinum package takes 3–5 days because it combines paint correction, PPF installation (which needs curing time), graphene coating (which also needs curing), and a full deep interior clean. We send you WhatsApp updates at each stage.',
        },
        {
          q: 'Can I book the Silver package regularly for maintenance?',
          a: 'Yes — many of our customers book Silver monthly. We offer priority scheduling for regular customers and can set up a recurring slot for you.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book a Package or Get a Custom Quote',
    whatsappMessage:
      'Hi Carmica, I want to know more about your detailing packages. Can you help me choose the right one for my car?',
  },
};

export function FullCarDetailingPackagePune() {
  return <SEOPageTemplate pageData={pageData} />;
}
