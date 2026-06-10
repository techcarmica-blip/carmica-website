import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Engine Bay Cleaning in Pune | Professional Degreasing | Carmica',
    description:
      'Safe engine bay cleaning in Pune. Low-moisture degreasing, brush agitation, dressing applied. Electronics protected throughout. From ₹1,499. Book Carmica Auto Detail.',
    canonical: '/engine-bay-cleaning-pune',
  },
  hero: {
    eyebrow: 'Engine Bay Cleaning — Pune',
    h1: 'Engine Bay Cleaning in Pune — Professional & Safe',
    intro:
      "A clean engine bay isn't just about aesthetics — it makes leaks immediately visible, gives a strong impression when selling, and makes your car easier to service. At Carmica, we clean engine bays using a careful, controlled process that protects every sensitive component.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Engine Bays Accumulate Grease and Dust',
      paragraphs: [
        "Every car's engine bay is exposed to heat, road dust, and oil vapour throughout its life. The heat cycles cause oil seals and gasket materials to slowly weep micro-amounts of oil. Road dust from Pune's construction zones — particularly on the Nagar Road corridor, Kharadi bypass, and Wagholi areas — infiltrates through the bonnet gaps and settles on every surface. Over time, dust and oil combine into a baked-on black crust that is impossible to remove without professional degreasing.",
        "Monsoon humidity adds moisture to this mix. Damp, oily engine bays can encourage corrosion on exposed metal components, deterioration of rubber hoses and seals, and — in severe cases — electrical connector corrosion. A clean engine bay is a maintained engine bay.",
      ],
    },
    {
      type: 'steps',
      heading: 'Our Engine Bay Cleaning Process',
      steps: [
        {
          number: 1,
          title: 'Cool-down and assessment',
          body: 'The engine must be cool before we begin. We assess the level of contamination, identify any areas with active leaks, and note any exposed connectors or damaged insulation that require extra care.',
        },
        {
          number: 2,
          title: 'Cover sensitive electronics',
          body: 'Alternator, fuse box, battery terminals, air intake filter, ECU, and any exposed connectors are wrapped with plastic sheeting or bags. This is non-negotiable for modern cars with complex engine management electronics.',
        },
        {
          number: 3,
          title: 'Degrease',
          body: 'A professional engine bay degreaser is applied to oil-caked surfaces — engine block, valve cover, firewall, inner wings, and underside of bonnet. It is allowed to dwell for 5–10 minutes to penetrate the grease.',
        },
        {
          number: 4,
          title: 'Agitate with detailing brushes',
          body: 'Multiple detailing brushes of different sizes work the degreaser into vents, around hoses, under wiring looms, and into every crevice. This physical agitation breaks up stubborn grease deposits.',
        },
        {
          number: 5,
          title: 'Low-moisture rinse or steam',
          body: 'Controlled moisture removal — not a high-pressure jet wash. We use either a low-pressure water rinse directed away from electronics, or a dry steam cleaner that cleans without saturating the bay. On modern cars with dense electronics, steam is often the safer choice.',
        },
        {
          number: 6,
          title: 'Dry and dress',
          body: 'The engine bay is dried with compressed air and/or microfibre towels. A matte engine bay dressing is then applied to all plastic and rubber surfaces — it restores a factory-fresh look without the greasy wet shine that attracts dust.',
        },
      ],
    },
    {
      type: 'body',
      heading: 'Which Parts Are Protected During Cleaning',
      paragraphs: [
        "We take extra care with: the alternator (water damage causes winding failure), the fuse box (moisture causes fuse corrosion), the battery terminals (water bridges cause shorts), the air intake filter (water ingestion can cause hydro-lock), any exposed wiring connectors, and the power steering reservoir if it is an older hydraulic system.",
        "On modern turbocharged cars (like the Kia Seltos turbo or Hyundai Creta N), the turbo intercooler piping and boost pipes are given careful attention — clean surfaces make boost leaks easier to detect.",
      ],
    },
    {
      type: 'body',
      heading: 'How Often Should You Clean the Engine Bay?',
      paragraphs: [
        "For most cars in Pune, once a year is sufficient — ideally timed with the pre-monsoon period in April–May. Cars that are driven heavily on dusty roads (Nagar Road, Wagholi, Hadapsar industrial area) benefit from twice-yearly cleaning. Pre-sale preparation always includes an engine bay clean — a clean engine bay significantly increases buyer confidence during inspection.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is engine bay cleaning safe for modern cars with lots of electronics?',
          a: "Yes — when done by professionals who cover all sensitive electronics before applying any moisture. We use a low-moisture steam method on cars with dense electronics like BMW, Audi, and latest-generation Hyundai and Tata models.",
        },
        {
          q: 'Will cleaning the engine bay void my warranty?',
          a: "Engine bay cleaning done correctly does not affect your warranty. We do not tamper with any components — we only clean external surfaces. If there is active water ingestion into electronics, that is a pre-existing condition, not caused by the cleaning.",
        },
        {
          q: 'How long does engine bay cleaning take?',
          a: 'Approximately 2–3 hours for most cars. Severely contaminated engine bays — where grease is heavily baked on — may take longer.',
        },
        {
          q: 'Can I drive immediately after engine bay cleaning?',
          a: "We recommend waiting 30–60 minutes after cleaning for any residual moisture to evaporate before driving. On a warm day this happens quickly. We will tell you when the car is ready to drive.",
        },
        {
          q: 'What does the engine bay look like after cleaning?',
          a: "The black grease and dust buildup is removed. Plastic covers, hoses, and the firewall are clean. Rubber surfaces have a factory-matte finish from the dressing. Metal surfaces are clean and any existing surface rust is visible. Overall, it looks significantly better — more like a car that has been maintained.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Engine Bay Cleaning in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book engine bay cleaning for my car. Can you share pricing and availability?',
  },
};

export function EngineBayCleaningPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
