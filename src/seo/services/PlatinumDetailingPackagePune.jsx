import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Platinum Car Detailing Package Pune | PPF + Graphene + Interior | Carmica',
    description:
      "Carmica's Platinum package — 2-step paint correction, graphene coating, partial front PPF, full deep interior, ozone treatment, engine bay. Best for luxury cars. Book now.",
    canonical: '/platinum-detailing-package-pune',
  },
  hero: {
    eyebrow: 'Detailing Packages — Pune',
    h1: 'Platinum Detailing Package — Total Car Protection in Pune',
    intro:
      'The Platinum package is for car owners who want the absolute best protection available. If you own a BMW, Mercedes, Audi, Range Rover, Toyota Fortuner, or any vehicle where paint repair costs tens of thousands — this is the package that makes financial sense.',
  },
  sections: [
    {
      type: 'list',
      heading: 'Full Inclusions — Black Shield+ Package',
      items: [
        'Full snow foam wash and complete iron decontamination',
        'Clay bar paint decontamination across all panels',
        '2-step paint correction: heavy compound pass + fine polishing pass (removes 85–95% of defects)',
        'Paint thickness gauge measurement on every panel before polishing',
        'Partial front PPF installation — bonnet, front bumper, front fenders (STEK or Knight Skin)',
        'Graphene coating on all painted surfaces (5-year protection)',
        'Windshield and all-glass coating',
        'Full deep interior clean: seat shampooing, hot-water carpet extraction, leather conditioning',
        'Ozone treatment for interior sanitisation',
        'Engine bay cleaning and dressing',
        'Final multi-point inspection under LED lighting before handover',
      ],
    },
    {
      type: 'body',
      heading: 'Why This Combination Is the Best Value for Premium Cars',
      paragraphs: [
        "Each element of the Platinum package solves a different problem. The 2-step paint correction removes 85–95% of all surface defects before anything else is applied — swirl marks, water spot etching, light scratches, buffer holograms. You start with the best possible surface.",
        "The PPF on the front panels solves the most expensive problem: physical damage from stone chips, gravel impact, and road debris. On Pune's highways and on the Nagar Road construction corridor, stone chips are a constant risk. A single deep chip on a BMW bonnet can cost ₹8,000–15,000 to respray. PPF eliminates this exposure on the most vulnerable panels.",
        "Graphene coating over the PPF and on all other painted surfaces adds UV protection, anti-static dust repellence, a hydrophobic self-cleaning layer, and a deep wet gloss that lasts 5–7 years. In Pune's summer heat, graphene's superior thermal dissipation also protects the coating itself from degrading faster.",
        "The full deep interior restoration with ozone treatment means the inside of the car is as comprehensively protected and cleaned as the outside. The engine bay cleaning rounds off the package — a clean engine bay makes leaks immediately visible during servicing and adds to overall vehicle condition.",
      ],
    },
    {
      type: 'body',
      heading: 'Ideal Cars for the Black Shield+ Package',
      paragraphs: [
        "The Platinum package is designed for cars where protection investment is justified by the asset value. BMW 3 Series and 5 Series, Mercedes-Benz C-Class and E-Class, Audi A4, A6, and Q5, Range Rover and Range Rover Sport, Toyota Fortuner and Legender, Jeep Meridian, Mahindra XUV700 AX7, and any car above ₹30 lakh.",
        "It is also popular for owners who have bought a used premium car in good condition and want to restore it to near-showroom standard — inside and out — before driving it regularly.",
      ],
    },
    {
      type: 'body',
      heading: 'Duration and Process',
      paragraphs: [
        "The Platinum package takes 3–5 days. The 2-step paint correction alone takes a full day on a large SUV. PPF installation requires controlled conditions and 24-hour cure time. Graphene coating needs 12–24 hours to cure before the car can be driven. We keep you updated via WhatsApp at each major stage — paint correction completed, PPF installed, coating applied and cured, interior finished.",
        "We do not rush a Platinum package. The process is methodical and the car stays with us until every element is correct.",
      ],
    },
    {
      type: 'table',
      heading: 'Black Shield+ Package Starting Prices',
      headers: ['Car Type', 'Starting Price'],
      rows: [
        ['Mid-size sedan (Verna, City)', '₹24,999'],
        ['Compact SUV (Creta, Seltos, Q3)', '₹29,999'],
        ['Full-size SUV (Fortuner, XUV700)', '₹34,999'],
        ['Luxury (BMW, Mercedes, Audi, Range Rover)', 'On request'],
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Why graphene instead of ceramic in the Platinum package?',
          a: "Graphene coating outperforms standard ceramic on three important metrics: heat dissipation (critical in Pune's summer), anti-static dust repellence (important in Pune's dusty construction zones), and durability (5–7 years vs 2–3 years). For a premium car, the upgrade is worth it.",
        },
        {
          q: 'Is the PPF included enough, or do I need more coverage?',
          a: 'The partial front PPF in Platinum covers the highest-risk panels — bonnet, front bumper, front fenders. For owners who want full-front or full-body coverage, we can quote the additional panels separately.',
        },
        {
          q: 'Does the Platinum package include a warranty?',
          a: 'The PPF and graphene coating come with manufacturer-backed warranties on defects. We document the installation with photos. Warranty claims are processed through us.',
        },
        {
          q: 'Can I get the Platinum package on a used car?',
          a: "Yes. Used cars often benefit most from Platinum because the 2-step paint correction restores the paint significantly before coating. We assess the paint condition first and give you a realistic expectation of the correction results.",
        },
        {
          q: 'Do you provide a courtesy car or pickup/drop during the 3–5 days?',
          a: 'We do not provide courtesy cars. We recommend booking the package at a time when you can manage without the car for 3–5 days. We offer to arrange drop-off and pick-up coordination via WhatsApp for east Pune customers.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book the Black Shield+ Package in Pune',
    whatsappMessage:
      'Hi Carmica, I want to know more about the Platinum detailing package. Can you share details and pricing?',
  },
};

export function PlatinumDetailingPackagePune() {
  return <SEOPageTemplate pageData={pageData} />;
}
