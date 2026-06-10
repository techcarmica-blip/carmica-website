import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Gold Car Detailing Package Pune | Polish + Ceramic Coating | Carmica',
    description:
      'Gold package at Carmica Pune — 1-step machine polish, 2-year ceramic coating, deep interior clean, windshield rain coating. From ₹9,999. Most popular package. Book now.',
    canonical: '/gold-detailing-package-pune',
  },
  hero: {
    eyebrow: 'Detailing Packages — Pune',
    h1: 'Gold Detailing Package — Paint Polish + Ceramic Coating in Pune',
    intro:
      "The Gold package is Carmica's most popular offering — and for good reason. It takes your car from tired or average-looking to genuinely stunning, and then locks that finish in with a professional ceramic coating that lasts two years.",
  },
  sections: [
    {
      type: 'list',
      heading: "Full Inclusions — Shield Package",
      items: [
        'Snow foam pre-wash and full iron decontamination',
        'Clay bar paint decontamination (removes bonded contamination)',
        '1-step machine compounding and polish (removes swirl marks, light scratches, water spots)',
        'Deep interior clean: seat shampooing, carpet hot-water extraction, dashboard and door panel clean',
        'Air vent antibacterial treatment',
        'Windshield rain-repellent coating (hydrophobic glass coat)',
        '2-year professional ceramic coating on all painted surfaces',
        'Tyre dressing and final detail',
      ],
    },
    {
      type: 'body',
      heading: 'Gold vs Silver — Why Upgrade?',
      paragraphs: [
        "The Silver package gives you a professional wash and a clean interior. The Gold package goes three steps further: it removes the swirl marks and water spots that have built up on your paint through machine polishing, deep cleans the entire cabin including seat shampooing, and then applies a professional ceramic coating that protects the paint for two years.",
        "The practical difference: after the Gold package, your car's paint looks significantly better than it did before — more gloss, fewer visible scratches in sunlight — and it stays that way much longer. Water beads and rolls off instead of spreading into water marks. The car is noticeably easier to clean after every wash.",
      ],
    },
    {
      type: 'body',
      heading: 'Before and After — What to Expect',
      paragraphs: [
        "Before the Gold package: Most cars in Pune show swirl marks under direct sunlight or at certain angles. Hard water spots from apartment-building society washes. A dull or hazy look to the paint rather than a deep gloss. Faded or stained interior surfaces.",
        "After the Gold package: The paint has a noticeably deeper, wetter gloss. Swirl marks are removed or significantly reduced. The ceramic coating creates a hydrophobic effect — water beads strongly and rolls off. The interior is fresh and clean. Windshield visibility in monsoon rain is markedly improved.",
      ],
    },
    {
      type: 'body',
      heading: 'Ideal Car Profiles for Gold',
      paragraphs: [
        "The Gold package is best suited for cars in the ₹10–25 lakh range that are 6 months or older. Hyundai Creta, Kia Seltos, Honda City, Maruti Grand Vitara, Mahindra Scorpio-N, Toyota Innova HyCross, Tata Nexon, MG Hector — these are the most common cars we do Gold packages on.",
        "It is also an excellent choice for a new car that just left the showroom. New paint requires minimal correction, so you get the full benefit of the ceramic coating on a flawless surface at a reasonable price. If you are buying a new car above ₹15 lakh, the Gold package within the first week of delivery is one of the smartest investments you can make.",
      ],
    },
    {
      type: 'table',
      heading: 'Shield Package Pricing',
      headers: ['Car Type', 'Starting Price'],
      rows: [
        ['Sedan (City, Verna, Ciaz)', '₹9,999'],
        ['Compact SUV (Creta, Seltos, Nexon)', '₹10,999'],
        ['Full-size SUV (Fortuner, Scorpio-N, XUV700)', '₹13,999'],
        ['Luxury (BMW 3/5 Series, C-Class, A4)', 'On request'],
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Does the Gold package include paint correction?',
          a: '1-step machine compounding and polishing is included, which removes swirl marks and light surface defects. For deeper scratches or heavily defected paint, we recommend upgrading to 2-step correction — we can add this to the Gold package for an additional charge.',
        },
        {
          q: 'How long does the Gold package take?',
          a: 'Typically 1–2 days. The paint correction and deep interior clean each take several hours. We send a WhatsApp update when the car is ready.',
        },
        {
          q: 'How long does the ceramic coating in Gold last?',
          a: "The Gold package includes a 2-year professional ceramic coating. With proper maintenance — pH-neutral washes every 4–6 weeks, no automatic car washes — it performs well for the full two years.",
        },
        {
          q: "What's the difference between Gold and Platinum?",
          a: 'Gold includes ceramic coating and 1-step polish. Platinum adds graphene coating (longer lasting), 2-step paint correction (deeper defect removal), PPF on the front panels, and a more thorough interior restoration with ozone treatment. Platinum is for cars above ₹25 lakh or owners who want the absolute best.',
        },
        {
          q: 'Can I book Gold for a new car?',
          a: 'Absolutely — new paint is the ideal canvas for ceramic coating. We do a light decontamination wash to remove the dealer-applied spray wax and prepare the surface properly before coating.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book the Shield Package in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book the Gold detailing package. Can you share details and availability?',
  },
};

export function GoldDetailingPackagePune() {
  return <SEOPageTemplate pageData={pageData} />;
}
