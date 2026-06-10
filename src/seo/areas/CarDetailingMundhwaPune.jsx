import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Mundhwa, Pune | Ceramic Coating & PPF | Carmica',
    description:
      'Professional car detailing in Mundhwa, Pune. Between Koregaon Park and Kharadi. Ceramic coating, graphene coating, PPF, and foam wash. Book Carmica today.',
    canonical: '/car-detailing-mundhwa-pune',
  },
  hero: {
    eyebrow: 'Mundhwa — Pune',
    h1: 'Car Detailing in Mundhwa, Pune',
    intro:
      "Mundhwa sits at the confluence of east Pune's premium belt — bordered by Koregaon Park to the west, Kharadi to the north, and Magarpatta to the south. This location makes it a sought-after address for mid-to-premium residential development, with a car-owning population that demands professional care. Carmica Auto Detail is easily accessible from Mundhwa and serves residents with the full range of detailing services — from doorstep foam wash to graphene coating and PPF.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Mundhwa Cars Need Professional Detailing',
      paragraphs: [
        "Mundhwa residents frequently commute to the Kharadi IT corridor or through the Pune Ring Road — two of the most stone chip-intensive routes in east Pune. The Ring Road in particular sees heavy construction vehicle traffic that throws up debris at speed. Cars making this commute daily without any front-end protection accumulate chip damage on the bonnet and bumper that eventually requires a respray.",
        "Mundhwa's residential development is relatively recent and ongoing — meaning construction dust is a constant presence in the air. This fine dust settles on parked cars overnight and, when wiped off without proper foam pre-wash, creates micro-scratches across the paintwork. Ceramic or graphene coating adds hardness to the surface that resists this abrasion and makes proper cleaning far more effective.",
        "The area's car profile reflects its position between premium KP and working-class industrial zones. You will find everything from Maruti Swifts to BMWs and Fortuners in Mundhwa's society car parks. Regardless of car value, the paint problems are the same: hard water deposits, swirl marks from rough washing, and UV oxidation from open parking. Our packages are designed to address all of these at entry through premium price points.",
      ],
    },
    {
      type: 'body',
      heading: 'Detailing Problems Specific to Mundhwa',
      paragraphs: [
        "Mundhwa's water supply tends toward the harder side of Pune's spectrum, leaving mineral deposits on paint and glass after washing. Cars parked in open society parking and washed with this water, then left to dry in the sun, develop water spot etching over time. This is one of the most common issues we see in first-time customers from this area — and it is entirely preventable with proper coating and washing technique.",
        "Society car washers in Mundhwa use the same rough equipment as anywhere else in Pune. The close proximity of construction activity means these washers are also often washing dust-laden cars with insufficient pre-rinse, dragging abrasive particles across the paint. Our doorstep foam wash service replaces this destructive routine with a safe, pH-neutral foam wash that lifts and rinses contaminants before contact.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Mundhwa Customers',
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
      heading: 'Getting to Our Studio from Mundhwa',
      paragraphs: [
        "Our studio is approximately 10 minutes from Mundhwa via the Kharadi road. You can also reach us via Koregaon Park and the Mundhwa bridge. For foam wash and maintenance, we offer doorstep service directly in Mundhwa — no need to drive anywhere. For coating, PPF, and correction work, we do this at our studio where we have professional lighting and controlled conditions. WhatsApp us to book a convenient slot.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you offer doorstep foam wash service in Mundhwa?',
          a: 'Yes, our doorstep foam wash service covers Mundhwa. For ceramic coating, graphene coating, PPF, and paint correction, we do this at our studio where we have the right equipment and lighting.',
        },
        {
          q: 'What is the most popular package for Mundhwa customers?',
          a: 'Our Gold package — ceramic coating, light polish, and interior clean — is the most popular all-in-one service for Mundhwa residents. It covers the key protection and aesthetics needs in a single studio visit.',
        },
        {
          q: 'How do I get to your studio from Mundhwa?',
          a: 'Our studio is approximately 10 minutes from Mundhwa via the Kharadi road. WhatsApp us for the exact address and we will also send you a Google Maps link.',
        },
        {
          q: 'Is graphene coating worth it for a car in Mundhwa?',
          a: "For Mundhwa's conditions — construction dust, hard water, Ring Road commuting — graphene coating is a smart upgrade over standard ceramic. Its anti-static properties reduce dust accumulation and its water spot resistance handles the hard water issue significantly better.",
        },
        {
          q: 'How long does paint correction take if my car has swirl marks?',
          a: 'Paint correction for a standard passenger car with moderate swirl marks typically takes 4–6 hours as a standalone service, or is included within a full-day Gold or Platinum package visit. We will assess your paint and give you a clear estimate.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Mundhwa',
    whatsappMessage:
      'Hi Carmica, I am from Mundhwa and want to book a detailing service. Can you help?',
  },
};

export function CarDetailingMundhwaPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
