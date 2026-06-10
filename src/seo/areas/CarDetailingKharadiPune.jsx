import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Kharadi, Pune | Ceramic Coating Near EON IT Park | Carmica',
    description:
      'Professional car detailing in Kharadi, Pune. Ceramic coating, graphene coating, PPF, and foam wash near EON IT Park and WTC. Book Carmica Auto Detail today.',
    canonical: '/car-detailing-kharadi-pune',
  },
  hero: {
    eyebrow: 'Kharadi — Pune',
    h1: 'Car Detailing in Kharadi, Pune',
    intro:
      "Kharadi is east Pune's fastest-growing neighbourhood — home to EON IT Park, the World Trade Centre Pune, and thousands of professionals who drive premium cars to work every day. If you live or work in Kharadi, Carmica Auto Detail is your specialist for everything from a professional foam wash to full graphene coating and PPF installation. Our studio is just a short drive away via Nagar Road, making us the most convenient premium detailing option for Kharadi residents.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Kharadi Cars Need Professional Detailing',
      paragraphs: [
        "Kharadi's rapid development means perpetual construction dust — and construction dust is one of the most abrasive contaminants for car paint. The fine silica particles in building dust settle on your car's clear coat and, when wiped off dry, create micro-scratches that gradually dull the finish. Add the constant road traffic near EON IT Park, WTC, and the Kharadi bypass, and cars in this area are under relentless paint stress.",
        "The Nagar Road and Kharadi bypass also see heavy truck and bus movement that generates stone chips and brake dust daily. Cars commuting from Kharadi to other parts of Pune pick up front-end chip damage faster than cars in quieter residential zones. Front PPF on the bonnet, bumper, and fenders is one of the most cost-effective investments for Kharadi daily drivers.",
        "Most Kharadi residents park in open society compounds or multi-level car parks. Open parking means UV exposure, bird dropping acid attacks, and hard water mineral deposits from sprinkler systems. Covered parking brings its own issues — concrete dust, overhead moisture drips, and limited air circulation that encourages mould on rubber seals. Ceramic or graphene coating is particularly beneficial for both scenarios.",
      ],
    },
    {
      type: 'body',
      heading: 'Detailing Problems Specific to Kharadi',
      paragraphs: [
        "Society washers are the number one source of paint damage in Kharadi's residential complexes. Most use hard abrasive sponges or rough cloth that creates swirl marks over repeated washes. Under direct sunlight, these swirl marks become clearly visible as spider-web patterns across the bonnet and roof. Paint correction at our studio removes these swirls before coating — and the coating itself makes the surface significantly more resistant to future wash damage.",
        "Kharadi's municipal water supply is on the harder end of Pune's spectrum, leaving visible white mineral deposits on paint, glass, and trim after every wash if not dried immediately. These deposits etch into clear coat over time and become very difficult to remove without compounding. Graphene coating's superior hydrophobic properties cause water to bead and sheet off far more aggressively than standard ceramic, dramatically reducing water spot formation.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Kharadi Customers',
      headers: ['Service', 'Starting Price'],
      rows: [
        ['Pure (Foam Wash)', '₹499/visit'],
        ['Fresh (Deep Interior + Exterior)', '₹2,499/visit'],
        ['Shield (Ceramic Coating)', '₹9,999/visit'],
        ['Black Shield (Graphene Coating)', '₹14,999/visit'],
        ['Black Shield+ (Graphene + PPF)', '₹24,999/visit'],
        ['PPF installation', 'From ₹9,999'],
      ],
    },
    {
      type: 'body',
      heading: 'Getting to Our Studio from Kharadi',
      paragraphs: [
        "Our studio is located in the Kharadi-Viman Nagar belt — easily accessible from Kharadi via Nagar Road in under 10 minutes during off-peak hours. Drop your car with us in the morning on your way to EON IT Park or WTC, and collect it in the evening. For foam wash and maintenance bookings, we also offer doorstep service directly at your Kharadi residence or office — contact us on WhatsApp to schedule a slot.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you serve Kharadi for doorstep detailing?',
          a: 'Yes, we offer doorstep foam wash and maintenance services in Kharadi. Ceramic coating, graphene coating, PPF, and paint correction are done at our studio for the best results.',
        },
        {
          q: 'Which coating is best for cars parked outdoors in Kharadi?',
          a: "Graphene coating is the best choice. Its anti-static properties actively repel the fine construction dust common in Kharadi, and it offers significantly better water spot resistance than standard ceramic — important given Kharadi's hard water supply.",
        },
        {
          q: 'Is PPF worth it for a car driven daily on the Kharadi bypass?',
          a: 'Absolutely. The Kharadi bypass and Nagar Road see heavy truck and bus movement that throws up stone chips. Front PPF on the bonnet, bumper, and fenders absorbs this impact directly and protects your factory paint for 5–7 years.',
        },
        {
          q: 'My car has swirl marks from the society washer. Can you fix that?',
          a: "Yes. We offer paint correction as a standalone service and as part of our Gold and Platinum packages. Our technicians use machine polishers to remove swirl marks, minor scratches, and oxidation before applying coating — restoring your paint's original gloss.",
        },
        {
          q: 'How long does a full ceramic coating take for a Kharadi customer?',
          a: 'A full ceramic coating job — including decontamination wash, paint inspection, and coating application — typically takes 1 full day. We recommend dropping your car in the morning and collecting the next day after curing is complete.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Kharadi',
    whatsappMessage:
      'Hi Carmica, I am from Kharadi and want to book a detailing service. Can you help?',
  },
};

export function CarDetailingKharadiPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
