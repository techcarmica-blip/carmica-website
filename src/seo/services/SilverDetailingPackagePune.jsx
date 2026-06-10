import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Silver Car Detailing Package Pune | Foam Wash + Interior | Carmica',
    description:
      "Carmica's Silver detailing package in Pune — professional foam wash, two-bucket contact wash, interior vacuum, tyre dressing. Safe for coated cars. From ₹499. Book today.",
    canonical: '/silver-detailing-package-pune',
  },
  hero: {
    eyebrow: 'Detailing Packages — Pune',
    h1: 'Silver Detailing Package — Professional Foam Wash + Interior Clean',
    intro:
      "The Silver package is Carmica's professional-grade maintenance service. It's everything your car needs to look clean and presentable — done the right way, without swirl marks, without shortcuts.",
  },
  sections: [
    {
      type: 'list',
      heading: "What's Included in the Pure Package",
      items: [
        'Snow foam pre-wash (foam lance, full car coverage, 3–5 minute dwell)',
        'Two-bucket contact wash with clean wash mitt and grit guards',
        'Wheel and tyre cleaning with dedicated brush and wheel cleaner',
        'Exterior glass cleaning (streak-free)',
        'Interior vacuum — seats, carpets, boot, door pockets',
        'Dashboard and door panel wipe-down with appropriate trim cleaner',
        'Air vent dusting with detailing brushes',
        'Microfibre drying (no chamois that drags on paint)',
        'Tyre dressing (satin water-based finish)',
      ],
    },
    {
      type: 'body',
      heading: "What's NOT Included in Silver",
      paragraphs: [
        "The Silver package is a thorough professional wash and light interior service — it does not include seat shampooing or carpet extraction (that's in Gold and Platinum), paint correction or machine polishing, ceramic or graphene coating, or decontamination clay bar treatment. If your car needs any of those, we can add them individually or upgrade you to the Gold package.",
      ],
    },
    {
      type: 'body',
      heading: 'Who Is the Pure Package For?',
      paragraphs: [
        "The Silver package is ideal as a regular monthly maintenance wash for any car above ₹8 lakh. It is the recommended maintenance service for cars that already have a ceramic or graphene coating — our pH-neutral shampoos are safe for all coating brands and will not strip the coating the way petrol station brushless washes or society washing with harsh detergents can.",
        "It also works well for IT professionals in Kharadi, Viman Nagar, and Hadapsar who want a quick but proper clean without leaving the car for a full day. The Silver package is typically in and out in 60–90 minutes. It is also the right starting point if you are trying Carmica for the first time before committing to a larger coating or protection service.",
      ],
    },
    {
      type: 'body',
      heading: 'The Pure Package Process',
      paragraphs: [
        "We start with wheels and tyres — brake dust is acidic and must be removed first before it migrates to the paint during washing. Snow foam is then applied from the roof down, allowed to dwell, then rinsed to take the bulk of dirt with it. The two-bucket contact wash follows — one bucket of shampoo solution, one bucket of clean rinse water. The wash mitt goes into the rinse bucket after every panel to keep abrasive grit away from the paint.",
        "After drying with large plush microfibre towels, we move to the interior — vacuum, vent brush, dashboard and panel wipe. Tyres get a water-based dressing for a clean, maintained look. We do a final walk-around inspection before handing the car back.",
      ],
    },
    {
      type: 'table',
      heading: 'Pure Package Pricing',
      headers: ['Car Type', 'Starting Price'],
      rows: [
        ['Hatchback (Swift, Baleno, i20)', '₹499'],
        ['Sedan (City, Verna, Ciaz)', '₹499'],
        ['Compact SUV (Creta, Seltos, Venue)', '₹2,499'],
        ['Full-size SUV (Fortuner, Scorpio-N)', '₹2,999'],
        ['Luxury car (BMW, Mercedes, Audi)', '₹2,999+'],
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is the Silver package safe for ceramic-coated cars?',
          a: "Yes — we use pH-neutral shampoos that are safe for all professional coatings. Many of our coating customers book Silver for monthly maintenance.",
        },
        {
          q: 'Can I book Silver regularly? Do you offer a subscription or discount?',
          a: 'We can set up a recurring monthly slot for regular customers and offer priority scheduling. WhatsApp us to discuss a maintenance plan.',
        },
        {
          q: "Can I add-on decontamination or clay bar to Silver?",
          a: 'Yes — iron decontamination and clay bar treatment can be added to any wash. This is recommended every 3–4 months for coated cars and every 2 months in dusty areas like Kharadi or Nagar Road corridor.',
        },
        {
          q: 'How long does the Silver package take?',
          a: 'Approximately 60–90 minutes for a hatchback or sedan. Larger SUVs take 90–120 minutes.',
        },
        {
          q: 'Is the Silver package available as a doorstep service?',
          a: 'Yes — we offer the Silver package as a doorstep service across east Pune. We bring all equipment including water, foam, and microfibre towels.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Pure Package in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book the Silver detailing package. Can you share availability?',
  },
};

export function SilverDetailingPackagePune() {
  return <SEOPageTemplate pageData={pageData} />;
}
