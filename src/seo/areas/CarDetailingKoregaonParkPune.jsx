import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Koregaon Park, Pune | Luxury Car Specialists | Carmica',
    description:
      'Premium car detailing in Koregaon Park, Pune. Graphene coating, PPF, 2-step paint correction for BMWs, Mercedes, Audis, and Range Rovers. Book Carmica Auto Detail today.',
    canonical: '/car-detailing-koregaon-park-pune',
  },
  hero: {
    eyebrow: 'Koregaon Park — Pune',
    h1: 'Car Detailing in Koregaon Park, Pune',
    intro:
      "Koregaon Park is Pune's most iconic upscale neighbourhood — an address recognised across the city as a mark of premium living. The cars parked on its lanes include a disproportionate number of BMWs, Mercedes, Audis, Range Rovers, and Porsches. Their owners do not tolerate swirl marks, water spots, or faded paint. Carmica Auto Detail's premium detailing services are built precisely for this level of vehicle — and this level of expectation.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Koregaon Park Cars Need Premium Detailing',
      paragraphs: [
        "Koregaon Park's tree-lined lanes, while beautiful, are a significant source of paint contamination. Tree sap, bird droppings, and pollen land on cars parked overnight and, under Pune's summer heat, can etch into clear coat within hours. On a premium car with imported paint chemistry, this etching is expensive to correct — often requiring wet sanding and respray on the affected panels. Ceramic or graphene coating dramatically slows the etch rate and makes these contaminants far easier to remove.",
        "Valet parking at KP's restaurants, hotels, and clubs is a known source of paint scuffs, door dings, and micro-scratches. We regularly see Koregaon Park customers with fresh scuffs from parking lots that could have been absorbed by PPF. The investment in full front PPF is consistently cited by our KP customers as one of the most practical protection decisions they have made.",
        "The premium car density in Koregaon Park also creates high exposure to automated car wash systems at nearby petrol stations — systems with spinning brushes that are among the most damaging things you can do to a premium car's paint. After one month of automated wash use, a BMW or Mercedes owner from KP will have more swirl marks on their bonnet than after a year of proper hand washing.",
      ],
    },
    {
      type: 'body',
      heading: 'What Koregaon Park Customers Choose',
      paragraphs: [
        "KP customers predominantly book our Platinum package or request a custom quote — graphene coating, full front PPF, 2-step paint correction, and full interior restoration. These customers typically know what they want, understand the value of professional work, and are not comparing us to the ₹200 roadside wash. They are comparing us to premium detailing studios in Mumbai or Hyderabad.",
        "We also serve a significant number of KP luxury car owners who have relocated from other metros and are used to a certain standard of care for their vehicles. For these customers, we offer the same level of service they received from premium detailing studios in their previous cities — proper paint analysis, documented correction work, and a professional handover when the job is complete.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Koregaon Park Customers',
      headers: ['Service', 'Starting Price'],
      rows: [
        ['Graphene coating', 'From ₹9,999'],
        ['PPF installation', 'From ₹9,999'],
        ['Graphene + PPF combined', 'From ₹16,999'],
        ['2-step paint correction', 'On request'],
        ['Deep interior clean', 'From ₹2,999'],
        ['Platinum package', '₹24,999'],
        ['Custom quote', 'On request'],
      ],
    },
    {
      type: 'body',
      heading: 'Getting to Our Studio from Koregaon Park',
      paragraphs: [
        "Our studio is located in east Pune, approximately 15–20 minutes from Koregaon Park via the Mundhwa-Kharadi route or via the Kalyani Nagar bridge. For Platinum and custom packages, we recommend dropping your car on a weekday morning and allowing 2 full days for comprehensive work. We do not rush coating and PPF jobs. Doorstep foam wash service is available for Koregaon Park residents for maintenance between studio visits.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you service luxury cars like BMW, Mercedes, Porsche, and Range Rover?',
          a: 'Yes — a significant proportion of our customers bring luxury vehicles. Our technicians are trained on the specific paint chemistries, panel configurations, and finishing requirements of European and premium Japanese vehicles.',
        },
        {
          q: 'What is 2-step paint correction and does my car need it?',
          a: '2-step paint correction involves machine compounding to remove swirl marks, scratches, and oxidation, followed by machine polishing to refine the surface to a high gloss. Any car receiving premium graphene coating should have paint correction first — coating amplifies what is already on the paint, including defects.',
        },
        {
          q: 'Can you maintain my car on a regular schedule?',
          a: "Yes. We offer maintenance packages for customers who want their car serviced on a regular schedule — foam wash, inspection, and minor touch-ups. Contact us on WhatsApp to discuss a schedule that works for your car's needs.",
        },
        {
          q: 'Tree sap has been landing on my car in KP. Is there a way to prevent the damage?',
          a: "Ceramic or graphene coating creates a sealed surface that significantly slows tree sap etching. Sap that would etch into bare paint in hours may sit safely on a coated surface for 24–48 hours. This gives you enough time to rinse it off before damage occurs.",
        },
        {
          q: 'Is there a difference between your Platinum package and a custom quote?',
          a: 'The Platinum package covers our standard full-car exterior and interior service. A custom quote is for customers with specific requirements — additional paint correction stages, full-car PPF, specific interior restoration materials, or multi-vehicle fleet care. We are happy to scope out a custom quote on WhatsApp.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Luxury Car Detailing in Koregaon Park',
    whatsappMessage:
      'Hi Carmica, I am from Koregaon Park and want to book a premium detailing package. Can you share details?',
  },
};

export function CarDetailingKoregaonParkPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
