import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Dhanori, Pune | Ceramic Coating Near Viman Nagar | Carmica',
    description:
      'Professional car detailing in Dhanori, Pune. Ceramic coating, foam wash, and interior clean near Viman Nagar. Doorstep service available. Book Carmica today.',
    canonical: '/car-detailing-dhanori-pune',
  },
  hero: {
    eyebrow: 'Dhanori — Pune',
    h1: 'Car Detailing in Dhanori, Pune',
    intro:
      "Dhanori is a growing residential area immediately north of Viman Nagar — its location on the Alandi Road makes it an increasingly popular address for working professionals who want proximity to Kharadi and Viman Nagar without the premium rent. As the area develops rapidly, so does the car-owning population — and with it, the demand for professional detailing that goes well beyond a bucket-and-sponge wash. Carmica Auto Detail serves Dhanori with the full range of detailing, coating, and protection services.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Dhanori Cars Need Professional Detailing',
      paragraphs: [
        "Dhanori is an area in active transition — older residential layouts are being redeveloped alongside new apartment construction. This ongoing construction is a significant source of fine silica and concrete dust that settles on cars parked outdoors. Society washers in Dhanori typically use inadequate equipment for the dusty conditions — dry-wiping or washing with minimal water, which drags abrasive particles across the paint and creates swirl marks over time.",
        "The Alandi Road corridor that Dhanori sits on carries a mix of residential traffic and construction vehicles. Stone chips from heavy vehicles are common on this stretch, particularly for cars driving towards the Nagar Road junction. Residents commuting to Kharadi IT Park or Viman Nagar travel roads with moderate-to-high stone chip risk daily.",
        "Dhanori's car profile is predominantly in the mid-range — Maruti Suzuki, Hyundai, and Tata vehicles driven by first or second car owners who are increasingly aware of paint care. This is a segment where our Silver and Gold packages deliver high perceived value — transforming a car that looks worn from improper washing into one that looks close to new.",
      ],
    },
    {
      type: 'body',
      heading: 'Common Detailing Problems in Dhanori',
      paragraphs: [
        "Hard water is a persistent issue in Dhanori. The area's water supply leaves mineral deposits on paint and glass that build up into a rough, chalky texture if not treated. Cars washed and left to dry in open sunlight develop these deposits quickly. Ceramic coating prevents mineral deposits from adhering by making the surface hydrophobic — water beads and rolls off before the minerals can settle.",
        "UV fade is particularly visible on cars in Dhanori that park in open lots without shade. Dark-coloured cars — black, dark grey, or dark blue — are most affected, losing the deep gloss and colour saturation that made them attractive when new. UV inhibitors in ceramic and graphene coatings slow this fading and help preserve the car's appearance through multiple summers.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Dhanori Customers',
      headers: ['Service', 'Starting Price'],
      rows: [
        ['Foam wash', 'From ₹999'],
        ['Silver package', '₹499'],
        ['Ceramic coating', 'From ₹4,999'],
        ['Deep interior clean', 'From ₹2,999'],
        ['Graphene coating', 'From ₹9,999'],
        ['PPF installation', 'From ₹9,999'],
        ['Gold package', '₹9,999'],
        ['Platinum package', '₹24,999'],
      ],
    },
    {
      type: 'body',
      heading: 'Getting to Our Studio from Dhanori',
      paragraphs: [
        "Our studio is just a short drive from Dhanori — approximately 10 minutes via the Viman Nagar road towards Kharadi. For foam wash and regular maintenance, we offer doorstep service directly in Dhanori — a convenient option for busy professionals who do not want to take time out of their day for a studio visit. For coating, PPF, and paint correction, visit our studio. WhatsApp us to check availability and book a slot.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you offer doorstep detailing in Dhanori?',
          a: 'Yes, our doorstep foam wash service covers Dhanori. For ceramic coating, graphene coating, PPF installation, and paint correction, we do this at our studio.',
        },
        {
          q: 'What is a good starter package for first-time customers from Dhanori?',
          a: 'Our Silver package — professional foam wash and light interior clean — is an excellent starting point. It gives your car a thorough clean and our team will assess your paint for any protection needs going forward.',
        },
        {
          q: 'My car has hard water spots that do not wash off. Can you fix this?',
          a: 'Yes. Hard water mineral deposits that have bonded into the paint require machine polishing to remove. We will include this in the decontamination prep before applying any coating. After coating, the hydrophobic surface prevents new deposits from forming.',
        },
        {
          q: 'How far is your studio from Dhanori?',
          a: 'Our studio is approximately 10 minutes from Dhanori via the Viman Nagar road. WhatsApp us and we will send you the exact address and a Google Maps link.',
        },
        {
          q: 'Is ceramic coating good for a mid-range car in Dhanori?',
          a: "Absolutely. Ceramic coating protects any car's paint — regardless of the vehicle's value. For mid-range cars in Dhanori where construction dust and hard water are daily issues, coating delivers practical value through easier cleaning, better appearance, and preserved paint condition at resale.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Dhanori',
    whatsappMessage:
      'Hi Carmica, I am from Dhanori and want to book a detailing service. Can you help?',
  },
};

export function CarDetailingDhanoriPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
