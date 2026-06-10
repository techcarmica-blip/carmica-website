import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Ceramic Coating in Magarpatta City, Pune | Car Detailing | Carmica',
    description:
      'Ceramic coating and car detailing in Magarpatta City, Pune. Protect against basement parking damage and township car wash swirl marks. Book Carmica today.',
    canonical: '/ceramic-coating-magarpatta-pune',
  },
  hero: {
    eyebrow: 'Magarpatta City — Pune',
    h1: 'Ceramic Coating in Magarpatta City, Pune',
    intro:
      "Magarpatta City is one of India's pioneering integrated townships — a self-contained community with premium residential towers, IT campuses, schools, and a strong car ownership culture. The cars in Magarpatta face a specific set of paint challenges created by township living: basement parking, shared car wash facilities, and limited access to professional detailing within the complex. Carmica Auto Detail serves Magarpatta residents with ceramic coating, graphene coating, deep interior cleaning, and doorstep foam wash.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Magarpatta Cars Need Ceramic Coating',
      paragraphs: [
        "Magarpatta City's basement car parks are a primary source of paint damage for township residents. Limited ventilation creates persistent humidity that promotes oxidation on metal trims and mould growth on rubber seals. Overhead concrete structures drip mineral-heavy moisture onto cars parked below — moisture that leaves chalky deposits on paint if not cleaned regularly. Ceramic coating creates a sealed hydrophobic layer that repels this moisture and makes the affected surfaces far easier to clean.",
        "Shared car wash facilities within the township use the same brushes and sponges on hundreds of cars every morning. These facilities cross-contaminate paint surfaces with abrasive particles, and the brushes themselves are rarely cleaned between cars. The result is swirl marks that build up progressively with every wash. Under direct sunlight, these swirl marks become clearly visible as a fine web of scratches across the bonnet and roof. Ceramic coating's hardness significantly resists the micro-scratching that brush washes create.",
        "Magarpatta City residents typically include IT professionals with mid-to-premium cars — Hyundai Cretas, Kia Sonet, Honda City, Tata Nexon, and increasingly SUVs in the ₹15–25 lakh range. These are cars where paint protection delivers real value — both in preserved appearance and in better resale prices after 3–5 years of use.",
      ],
    },
    {
      type: 'body',
      heading: 'Common Paint Problems in Magarpatta',
      paragraphs: [
        "Water spot etching is one of the most common issues we see in Magarpatta customers. The township water supply carries high mineral content, and cars washed in the morning and then parked in the sun without proper drying develop mineral spots that harden and etch into clear coat within days. These spots cannot be removed by washing alone — they require machine polishing. Ceramic coating prevents this cycle by repelling water before it can deposit minerals.",
        "Residents who use Magarpatta's basement parking also frequently report paint contamination from overhead drips. Over months, this creates a pattern of concentrated mineral deposits on the roof and bonnet of cars parked in fixed spots. Our decontamination wash removes these deposits before coating, and the coating itself prevents them from reforming at the same rate.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Magarpatta Customers',
      headers: ['Service', 'Starting Price'],
      rows: [
        ['Ceramic coating', 'From ₹4,999'],
        ['Graphene coating', 'From ₹9,999'],
        ['PPF installation', 'From ₹9,999'],
        ['Deep interior clean', 'From ₹2,999'],
        ['Foam wash', 'From ₹999'],
        ['Silver package', '₹499'],
        ['Gold package', '₹9,999'],
        ['Platinum package', '₹24,999'],
      ],
    },
    {
      type: 'body',
      heading: 'Getting to Our Studio from Magarpatta',
      paragraphs: [
        "Our studio is approximately 15–20 minutes from Magarpatta City via the Kharadi road. We also offer doorstep foam wash service within Magarpatta for regular maintenance — a much safer alternative to the township shared car wash. For ceramic coating, graphene coating, PPF installation, and paint correction, we do this at our studio. Drop your car with us and collect it the same day for most services, or the next morning for full coating packages.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Can ceramic coating protect against damage from the township brush car wash?',
          a: "Ceramic coating significantly reduces the damage caused by brush car washes — the coated surface is harder and more resistant to the micro-scratching that brushes create on bare paint. We still recommend switching to our doorstep foam wash after coating to preserve the coating properly.",
        },
        {
          q: 'Does ceramic coating help with basement parking moisture in Magarpatta?',
          a: "Yes. Ceramic coating's hydrophobic surface repels the mineral-heavy moisture drips common in basement car parks. It also protects rubber seals from mould formation and makes cleaning the affected areas significantly easier.",
        },
        {
          q: 'Do you offer doorstep service within Magarpatta?',
          a: "Yes, our doorstep foam wash service covers Magarpatta City. For coating, graphene, PPF, and correction work, we do this at our studio for the best result.",
        },
        {
          q: 'My car has water spots from the basement parking. Can they be removed?',
          a: 'Yes. Light water spot etching can be removed through machine polishing as part of our paint correction service. For more severe mineral deposits, we use a clay decontamination treatment followed by polishing. After correction, we recommend ceramic coating to prevent the issue from recurring.',
        },
        {
          q: 'What is the difference between the Gold and Platinum packages?',
          a: 'The Gold package includes foam wash, light paint correction, ceramic coating, and interior clean. The Platinum package includes a more thorough 2-step paint correction, premium graphene coating, full interior deep clean with steam, and additional finishing work. For newer cars with minor paint issues, Gold is sufficient. For cars with significant swirl marks or older paint, Platinum delivers a noticeably better result.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Ceramic Coating in Magarpatta',
    whatsappMessage:
      'Hi Carmica, I am from Magarpatta City and want to book a ceramic coating. Can you share details?',
  },
};

export function CeramicCoatingMagarpattaPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
