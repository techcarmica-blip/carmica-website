import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Yerwada, Pune | Ceramic Coating Near Airport | Carmica',
    description:
      'Professional car detailing in Yerwada, Pune. Near Pune airport and Aga Khan Palace. Ceramic coating, PPF, interior clean, and foam wash. Book Carmica Auto Detail today.',
    canonical: '/car-detailing-yerwada-pune',
  },
  hero: {
    eyebrow: 'Yerwada — Pune',
    h1: 'Car Detailing in Yerwada, Pune',
    intro:
      "Yerwada occupies a strategic position in Pune's east-central belt — an area that neighbours the airport, sits adjacent to the heritage Aga Khan Palace grounds, and connects to the premium residential belt of Kalyani Nagar and Koregaon Park. Its mixed character spans affluent residential pockets, government facilities, and growing commercial activity. Carmica Auto Detail serves Yerwada residents with professional ceramic coating, graphene coating, PPF, paint correction, deep interior clean, and doorstep foam wash.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Yerwada Cars Need Professional Detailing',
      paragraphs: [
        "Yerwada's proximity to Pune International Airport means cars parked outdoors here are exposed to aircraft exhaust particulates and aviation fuel residue in the air. These are mildly acidic contaminants that bond into unprotected clear coat over months, causing surface dullness and oxidation. This is one of the less-discussed causes of paint degradation in airport-adjacent residential areas, and it requires a proper decontamination wash before any coating can be applied.",
        "The area around the Aga Khan Palace and the Yerwada central roads sees significant tree cover — beautiful for the neighbourhood, but a consistent source of tree sap, bird droppings, and leaf tannins landing on parked cars. Under Pune's summer heat, a bird dropping left for more than a few hours can etch permanently into bare clear coat. Ceramic coating's sealed surface dramatically slows this etch process.",
        "Yerwada residents who commute toward Kalyani Nagar, Pune airport, or central city use the Bund Garden Road and Nagar Road approaches — routes that carry heavy traffic and generate consistent brake dust and stone chip exposure. Cars on these routes accumulate paint contamination faster than those used only within quiet residential zones.",
      ],
    },
    {
      type: 'body',
      heading: 'Specific Paint Challenges in Yerwada',
      paragraphs: [
        "The government and institutional facilities in Yerwada mean many residents are familiar with vehicle maintenance but use methods that are not paint-safe. Door-to-door washers with buckets are common in this area's older residential layouts, and the dry-wipe technique used by these washers creates swirl marks that progressively dull the paint. Professional foam wash and subsequent coating puts an end to this cycle.",
        "Hard water mineral deposits are a consistent issue across Yerwada, particularly in areas where society sprinklers or tanker water is used for washing. These deposits create a chalky texture on paint and glass that regular washing cannot remove. Our decontamination and polish service removes existing mineral etching, and ceramic coating prevents new deposits from forming as easily.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Yerwada Customers',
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
      heading: 'Getting to Our Studio from Yerwada',
      paragraphs: [
        "Our studio is in east Pune, accessible from Yerwada via the Kalyani Nagar bridge or through the Nagar Road towards Kharadi — approximately 15–20 minutes in normal traffic. The drive from Yerwada to our studio is direct and straightforward. We also offer doorstep foam wash service in Yerwada for regular maintenance visits. For coating, PPF, and correction, visit our studio for the best results. WhatsApp us to book a convenient slot.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you serve Yerwada for car detailing?',
          a: 'Yes. Yerwada customers are welcome at our studio, which is approximately 15–20 minutes away via Kalyani Nagar or Nagar Road. We also offer doorstep foam wash service in Yerwada for maintenance.',
        },
        {
          q: 'What services are most useful for cars parked near Yerwada?',
          a: 'Ceramic or graphene coating is particularly useful because it combats the fine contamination from airport proximity and the tree sap and bird dropping exposure from the Aga Khan Palace area. Our deep interior clean is also popular for older vehicles needing a full refresh.',
        },
        {
          q: 'Can you restore paint on a car that looks faded from UV and contamination?',
          a: 'Yes. Paint correction removes surface oxidation, swirl marks, and light contamination damage through machine polishing. After correction, we apply ceramic or graphene coating to seal the surface and prevent the same deterioration from occurring again.',
        },
        {
          q: 'Does airport proximity really affect my car paint in Yerwada?',
          a: 'Yes — aircraft exhaust and jet fuel particulates are acidic and settle on nearby vehicles over time. A decontamination wash removes these bonded contaminants, and coating seals the surface against further contamination. This is particularly relevant for cars parked in the open near the airport boundary.',
        },
        {
          q: 'How do I book a detailing appointment from Yerwada?',
          a: "WhatsApp us with your car details and preferred date. We'll confirm availability, share our exact address, and prepare the right service recommendation for your car. For foam wash, we can also come to you in Yerwada.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Yerwada',
    whatsappMessage:
      'Hi Carmica, I am from Yerwada and want to book a detailing service. Can you help?',
  },
};

export function CarDetailingYerwadaPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
