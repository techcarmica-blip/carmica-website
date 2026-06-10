import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Manjri, Pune | Ceramic Coating Near Hadapsar | Carmica',
    description:
      'Professional car detailing in Manjri, Pune. Ceramic coating, foam wash, interior clean near Hadapsar. Doorstep service available. Book Carmica Auto Detail today.',
    canonical: '/car-detailing-manjri-pune',
  },
  hero: {
    eyebrow: 'Manjri — Pune',
    h1: 'Car Detailing in Manjri, Pune',
    intro:
      "Manjri is a developing suburb south of Hadapsar where affordable housing projects have brought thousands of new families and their vehicles into east Pune. As the area continues to grow, demand for professional car care that goes beyond a roadside wash is rising steadily. Carmica Auto Detail serves Manjri customers with the full range of detailing services — from entry-level foam wash to ceramic coating, paint correction, and deep interior cleaning.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Manjri Cars Need Professional Detailing',
      paragraphs: [
        "Manjri's industrial and residential mix creates a specific environmental challenge for car paint. Industrial activity nearby generates fine metallic and chemical particulates that settle on cars parked in the open. These contaminants are more aggressive than ordinary road dust — they bond into clear coat quickly and require proper decontamination to remove. Society washers in Manjri, using basic equipment and tap water, are simply not equipped to handle this level of contamination.",
        "The road infrastructure in and around Manjri includes some stretches under development with exposed aggregate, loose gravel, and uneven surfaces. Cars navigating these roads pick up stone chips and road deposits on the lower panels and sills. Residents commuting to Hadapsar, Solapur Road, or across to the east Pune IT corridor face varied road conditions that progressively damage paint.",
        "Manjri is a first-car-owner area for many families — Tata Punch, Maruti Wagon R, Hyundai Grand i10, and similar value-segment cars are common. These are cars where the owner has made a meaningful investment and wants it to stay looking good. Entry-level ceramic coating starts at ₹4,999 — a small investment relative to the value it preserves over a 4–5 year ownership period.",
      ],
    },
    {
      type: 'body',
      heading: 'Common Detailing Problems in Manjri',
      paragraphs: [
        "Open parking is the norm in Manjri's residential developments. Cars parked in the open face full UV exposure, bird droppings, and dust accumulation. Dark-coloured cars — which are popular in this area — fade visibly under Pune's intense sun within 2–3 years without UV protection. Ceramic coating includes UV inhibitors that slow this fade and keep the colour looking deeper and richer for longer.",
        "Hard water in this area leaves mineral deposits on paint and glass that regular washing cannot remove. Over time, these deposits etch into clear coat and create a rough, hazy texture on the surface. This is often mistaken for paint damage, but it is actually mineral contamination — something our decontamination wash and polish service removes before coating is applied.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Manjri Customers',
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
      heading: 'Getting to Our Studio from Manjri',
      paragraphs: [
        "Our studio is accessible from Manjri via the Hadapsar road — approximately 20–25 minutes in normal traffic. We also offer doorstep foam wash service in Manjri, which is the most convenient option for regular maintenance. For ceramic coating, graphene coating, PPF, and paint correction, we do the work at our studio. WhatsApp us to book an appointment and we will send you the exact location.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'What is the Silver package and is it suitable for Manjri customers?',
          a: 'The Silver package includes a professional foam wash and a light interior clean — vacuum, wipe-down, and glass cleaning. It is an excellent first experience with professional detailing at ₹499. Our team will also assess your paint and make recommendations for any further protection needs.',
        },
        {
          q: 'How far is your studio from Manjri?',
          a: 'Our studio is approximately 20–25 minutes from Manjri via the Hadapsar road. We also offer doorstep foam wash service in Manjri so you do not need to travel for regular maintenance. WhatsApp us for the exact address.',
        },
        {
          q: 'Can I upgrade to coating after starting with the Silver package?',
          a: 'Absolutely. Many Manjri customers start with our Silver package to experience our service quality, then upgrade to a full Gold or graphene coating package on a later visit. We will note your paint condition from the first visit and recommend the right upgrade when you are ready.',
        },
        {
          q: 'Is ceramic coating good value for a budget car in Manjri?',
          a: "Yes. Ceramic coating at ₹4,999 protects any car's paint regardless of its value. For a car you plan to own for 5 years, the coating preserves the paint's appearance and condition — which has real resale value and avoids the cost of paint correction or respray later.",
        },
        {
          q: 'My car has a rough, chalky texture on the paint. What is it and can you fix it?',
          a: "That is likely mineral etching from hard water deposits. Our decontamination wash and clay treatment removes surface contaminants, and machine polishing removes any light etching. After this prep work, we apply coating to prevent the issue from recurring.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Manjri',
    whatsappMessage:
      'Hi Carmica, I am from Manjri and want to book a detailing service. Can you help?',
  },
};

export function CarDetailingManjriPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
