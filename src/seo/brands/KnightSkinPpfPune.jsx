import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Knight Skin PPF in Pune — Indian Brand Paint Protection Film | Carmica',
    description:
      "Knight Skin PPF installation in Pune. Indian-made self-healing paint protection film — good value option for cars ₹10–20L. Coverage, pricing and specs. Book Carmica.",
    canonical: '/knight-skin-ppf-pune',
  },
  hero: {
    eyebrow: 'Knight Skin PPF — Pune',
    h1: 'Knight Skin Paint Protection Film in Pune — Good Value PPF',
    intro:
      "Knight Skin is a paint protection film brand from NV Global, distributed and supported across India. It has built a reputation as a solid entry-level to mid-range PPF choice — designed for Indian road conditions, priced for Indian car owners, and backed by a local support network. At Carmica, we install Knight Skin as our value-tier PPF option.",
  },
  sections: [
    {
      type: 'body',
      heading: 'About Knight Skin PPF',
      paragraphs: [
        "Knight Skin PPF is a TPU (thermoplastic polyurethane) self-healing film manufactured and distributed by NV Global in India. Unlike imported brands that rely on international shipping chains, Knight Skin has a domestic supply chain — this keeps prices accessible and availability consistent.",
        "The film is designed for Indian conditions: it handles stone chips from highway driving on expressways like NH48, road tar and bitumen from Indian construction zones, UV radiation from India's high solar intensity, and monsoon moisture cycling. These are demanding conditions that generic films fail prematurely under.",
        "Thickness: Knight Skin is available in different grades; the standard product used at Carmica is in the 6–7.5mil range — good protection for city and highway driving on the car's high-impact zones.",
      ],
    },
    {
      type: 'body',
      heading: 'Knight Skin Specs at a Glance',
      paragraphs: [
        "Self-healing: Yes — heat-activated topcoat heals light surface scratches. Sunlight on a warm day triggers healing for minor swirls and light marks.",
        "Hydrophobic: Yes — water beads off the film surface. Not as advanced as STEK's SiO2 topcoat but functional for everyday conditions.",
        "Warranty: 5–7 years depending on coverage and installation. Valid through authorised installers.",
        "Yellowing resistance: Good for Indian UV exposure, though the resistance timeline is shorter than 10-year premium films.",
        "Adhesive: Pressure-sensitive adhesive that bonds without heat. Repositionable during installation for alignment.",
      ],
    },
    {
      type: 'body',
      heading: 'Who Should Choose Knight Skin',
      paragraphs: [
        "Knight Skin is the right choice when reliable stone chip and scratch protection is the goal and the budget does not justify a premium international film. For cars in the ₹8–20 lakh range — Maruti Brezza, Hyundai i20, Honda City, Tata Nexon — the protection level Knight Skin provides is proportionate to the car's value.",
        "It is also a practical choice for those wanting partial front protection (bonnet + bumper) at a price point that makes the decision easy. Starting from under ₹9,000 for bonnet and bumper, it removes the barrier to getting meaningful paint protection on a car that takes daily punishment.",
      ],
    },
    {
      type: 'table',
      heading: 'Knight Skin Coverage Options at Carmica',
      headers: ['Coverage', 'Price (approx.)'],
      rows: [
        ['Bonnet only', 'From ₹5,999'],
        ['Bonnet + bumper', 'From ₹9,999'],
        ['Partial front', 'From ₹12,999'],
        ['Full front', 'From ₹17,999'],
        ['Full body', 'Quoted on inspection'],
      ],
    },
    {
      type: 'body',
      heading: 'Knight Skin vs STEK: When to Choose Which',
      paragraphs: [
        "Choose Knight Skin when: your car is in the ₹8–20 lakh range, you want bonnet and bumper protection at a value price, or you are buying PPF for the first time and want to understand the product before committing to a premium tier.",
        "Choose STEK DYNOshield when: your car is ₹20 lakh+, optical clarity on dark paint is important, you want the maximum 10-year warranty backing, or expressway driving at speed means chip resistance is a daily priority.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is Knight Skin PPF genuinely self-healing?',
          a: "Yes. The self-healing property is in the topcoat of the film. Light surface scratches and minor swirls heal when exposed to warmth — sunlight on a Pune summer day is enough. Deep cuts or stone chip penetrations through the film do not self-heal, but they protected the paint underneath.",
        },
        {
          q: "How does Knight Skin compare to STEK for stone chip protection?",
          a: "Both Knight Skin and STEK provide meaningful stone chip protection — the primary function of PPF. STEK's 8mil thickness gives it an edge in extreme conditions (high-speed expressway stone chips from trucks). For city driving and normal highway use, Knight Skin provides solid protection.",
        },
        {
          q: "What warranty does Knight Skin PPF carry?",
          a: "Knight Skin comes with a 5–7 year warranty against yellowing, cracking, and delamination when installed by an authorised installer like Carmica. We provide written warranty documentation with every installation.",
        },
        {
          q: "Can Knight Skin be installed on the full car body?",
          a: "Yes. Full-body Knight Skin installation is available. For full-body on luxury cars above ₹30 lakh, we typically recommend STEK DYNOshield for the optical performance advantage. For mid-range cars, full-body Knight Skin is a strong value choice.",
        },
        {
          q: "Is installation quality the same for Knight Skin and STEK at Carmica?",
          a: "Yes. Both are installed using computer-plotted patterns, in our clean studio environment, with the same surface preparation and edge treatment. The only difference is the film material itself.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Knight Skin PPF Installation in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book Knight Skin PPF for my car. Can you share coverage options and pricing?',
  },
};

export function KnightSkinPpfPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
