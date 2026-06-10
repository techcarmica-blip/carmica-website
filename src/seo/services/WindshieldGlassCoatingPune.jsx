import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Windshield & Glass Coating in Pune | Rain Repellent | Carmica',
    description:
      'Professional windshield glass coating in Pune. Hydrophobic rain repellent for better monsoon visibility. Lasts 12–18 months. From ₹1,499. Book Carmica Auto Detail.',
    canonical: '/windshield-glass-coating-pune',
  },
  hero: {
    eyebrow: 'Glass Coating — Pune',
    h1: 'Windshield & Glass Coating in Pune — Rain Repellent That Works',
    intro:
      "A windshield glass coating is one of the most practical safety upgrades you can make to your car in Pune — especially before the monsoon. It takes 30 minutes and makes a noticeable difference every time it rains.",
  },
  sections: [
    {
      type: 'body',
      heading: 'The Science Behind Rain-Repellent Glass Coating',
      paragraphs: [
        "A hydrophobic glass coating works by dramatically changing the contact angle of water droplets on glass. Untreated glass has a contact angle of around 20–30 degrees — water spreads out into a flat sheet and streaks across the windshield. A professionally applied glass coating raises that contact angle to 100–110 degrees, causing water to form tight beads rather than spreading.",
        "At driving speeds above 60–70 km/h, those beads are blown off the glass almost immediately by wind pressure. You can drive through moderate rain without touching your wipers. In heavy monsoon rain, your wipers work far more effectively because they are clearing smaller, rounder droplets rather than pushing a sheet of water.",
        "This is not a new idea — aircraft cockpits and high-speed train windows use the same principle. The chemistry is straightforward: SiO2 (silicon dioxide) nanoparticles bond to the glass surface at a molecular level, filling microscopic pores in the glass and creating an ultra-smooth, hydrophobic layer.",
      ],
    },
    {
      type: 'body',
      heading: "How It's Different From Rain-X and Spray Products",
      paragraphs: [
        "Rain-X and similar consumer spray products are wax-based coatings that sit on the glass surface without chemically bonding to it. They work for 3–4 weeks before washing away. A professionally applied glass coating bonds to the glass surface at a molecular level — it cannot be wiped off with a wash. Durability is 12–18 months with normal wiper use.",
        "The application also matters: professional coating requires a thoroughly clean, decontaminated glass surface. Any water spots, silicone residue, or wiper marks on the glass will prevent the coating from bonding evenly. We prep the glass before application — polishing out water spots and cleaning it with a dedicated glass cleaner and IPA.",
      ],
    },
    {
      type: 'body',
      heading: 'Additional Benefits Beyond Rain Repellence',
      paragraphs: [
        "Reduced glare from oncoming headlights at night — water on an uncoated windshield scatters light, creating a halo effect around approaching headlights that reduces visibility significantly. On coated glass, rain beads rather than spreading, so this glare is substantially reduced.",
        "Hard water spot prevention — hard water from Pune's municipal supply and apartment building water tanks leaves calcium and mineral deposits on glass that etch into the surface over time and are very difficult to remove. A glass coating prevents those minerals from bonding to the glass surface.",
        "Easier cleaning — insects, bird droppings, and dust wipe off coated glass more easily. The glass stays cleaner between washes.",
      ],
    },
    {
      type: 'table',
      heading: 'Glass Coating Coverage Options',
      headers: ['Option', 'Coverage', 'Price'],
      rows: [
        ['Windshield only', 'Front windscreen', 'From ₹1,499'],
        ['Front + rear', 'Windscreen and rear glass', '₹499'],
        ['Full glass', 'All windows, both windscreens', 'From ₹2,999'],
        ['Full glass + mirrors', 'All glass + wing mirrors', 'From ₹3,499'],
      ],
    },
    {
      type: 'body',
      heading: 'Best Time to Book in Pune',
      paragraphs: [
        "April–May, before the monsoon arrives, is the best time to get your windshield coated. The coating bonds best to a thoroughly clean, dry glass surface — and you will immediately feel the benefit as soon as the rains start. We can apply windshield coating as a standalone 30-minute appointment or as part of any of our detailing packages.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Does glass coating replace windshield wipers?',
          a: "No — wipers are still necessary in heavy rain. But you'll use them at a lower speed, less frequently, and the wipers last longer because they're clearing smaller, rounder water droplets instead of a sheet of water.",
        },
        {
          q: 'Is it safe to coat the side and rear windows?',
          a: 'Yes — the coating is completely transparent and does not affect visibility, tint quality, or window tinting if present.',
        },
        {
          q: 'How long does the coating last?',
          a: '12–18 months with normal wiper use. Heavy daily wiper use in monsoon season will reduce durability slightly. We recommend reapplication before each monsoon season.',
        },
        {
          q: 'Can glass coating be applied on a car that already has ceramic paint coating?',
          a: 'Yes — the glass coating is an entirely separate product formulated for glass. It is actually a standard add-on to our ceramic and graphene coating packages.',
        },
        {
          q: 'Will it remove existing water spots and mineral deposits from my windshield?',
          a: "If your windshield already has etched water spots, we polish the glass first before applying the coating. The polishing step removes existing deposits and creates a clean surface for proper bonding.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Glass Coating in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book a windshield glass coating. Can you share pricing and availability?',
  },
};

export function WindshieldGlassCoatingPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
