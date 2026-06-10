import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Wanwadi, Pune | Ceramic Coating & PPF | Carmica',
    description:
      'Professional car detailing in Wanwadi, Pune. Central location near cantonment. Ceramic coating, PPF, deep interior clean, and foam wash. Book Carmica Auto Detail today.',
    canonical: '/car-detailing-wanwadi-pune',
  },
  hero: {
    eyebrow: 'Wanwadi — Pune',
    h1: 'Car Detailing in Wanwadi, Pune',
    intro:
      "Wanwadi sits in central-south Pune — a mixed neighbourhood of residential apartments, older bungalow layouts, government offices, and defence-adjacent areas near the army cantonment. Its central location gives residents quick access to both old Pune and the east Pune tech corridor, making Wanwadi a well-connected address with a diverse car-owning population. Carmica Auto Detail serves Wanwadi customers with ceramic coating, graphene coating, PPF, paint correction, deep interior clean, and doorstep foam wash.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Wanwadi Cars Need Professional Detailing',
      paragraphs: [
        "Wanwadi's central Pune location means residents navigate some of the most congested roads in the city. High traffic density generates significant brake dust and exhaust particulates that settle on car surfaces. In slow-moving traffic, cars also accumulate stone chips and road grime at low speed from the surrounding vehicle movement — a different kind of exposure than highway driving, but equally damaging over time.",
        "The older residential character of much of Wanwadi means many cars here are parked on open roads, in older society compounds without covered parking, or under trees. Tree sap, bird droppings, and leaf tannins are consistent paint threats in this environment. These organic contaminants are acidic and etch into unprotected clear coat within hours under Pune's heat. A ceramic coating significantly slows the etch rate and makes these contaminants easy to rinse off before damage occurs.",
        "Wanwadi has a meaningful defence and government officer population who tend to keep their vehicles to a high standard. These car owners — often driving premium or near-premium vehicles — are familiar with professional maintenance standards and appreciate the difference between proper detailing and a roadside wash.",
      ],
    },
    {
      type: 'body',
      heading: 'Specific Detailing Needs in Wanwadi',
      paragraphs: [
        "Old-school car washing is still very common in Wanwadi. Many older residential areas rely on independent washers who come door-to-door with a bucket and cloth — the most damaging washing technique for paint. These washers create swirl marks from dry or near-dry wiping and rarely use safe chemicals. After years of this treatment, cars in older Wanwadi residential areas often have heavy swirl mark damage that requires machine polishing before any coating can be applied.",
        "UV exposure is a significant concern for Wanwadi cars parked on open roads or in uncovered lots. The intense Pune summer sun fades and oxidises clear coat progressively. Cars from Wanwadi that come to us for the first time often need a paint correction to remove oxidation before coating — restoring the original depth and gloss before sealing the surface for protection.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Wanwadi Customers',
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
      heading: 'Getting to Our Studio from Wanwadi',
      paragraphs: [
        "Our studio is in east Pune, accessible from Wanwadi via the central corridors towards Kalyani Nagar or Mundhwa — approximately 20–25 minutes in normal traffic. Wanwadi's central location means there are multiple route options depending on traffic. We offer doorstep foam wash service for Wanwadi residents for regular maintenance. For ceramic coating, PPF, and correction work, visit our studio. WhatsApp us to book a convenient time.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Which services are available for Wanwadi customers?',
          a: 'Our full range — ceramic coating, graphene coating, PPF installation, paint correction, deep interior clean, and foam wash packages — is available for Wanwadi customers. Visit our studio or book doorstep foam wash for maintenance.',
        },
        {
          q: 'How long does a full ceramic coating take?',
          a: 'A full ceramic coating job — decontamination wash, paint inspection, correction if needed, and coating application — typically takes 1 full day. We recommend dropping your car in the morning and collecting the next day after proper curing time.',
        },
        {
          q: 'Do you offer doorstep detailing in Wanwadi?',
          a: 'Yes, our doorstep foam wash service covers central Pune including Wanwadi. For ceramic coating, PPF, and correction work, we do this at our studio for the best results.',
        },
        {
          q: 'My car has been parked under a tree and has sap and bird dropping marks. Can you remove them?',
          a: 'Yes. Tree sap and bird dropping residue that has not fully etched can be removed with our decontamination wash and clay treatment. For marks that have etched into the clear coat, machine polishing is needed. After removal and correction, coating protects the surface against future damage.',
        },
        {
          q: 'Is ceramic coating worth it for older cars in Wanwadi?',
          a: "Ceramic coating on an older car is most effective after paint correction — we first restore the paint's condition through polishing, then seal it with coating. The result is a significantly fresher-looking car with a protected surface that is far easier to clean and maintain going forward.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Wanwadi',
    whatsappMessage:
      'Hi Carmica, I am from Wanwadi and want to book a detailing service. Can you help?',
  },
};

export function CarDetailingWanwadiPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
