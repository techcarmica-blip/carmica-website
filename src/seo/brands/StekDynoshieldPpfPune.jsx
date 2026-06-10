import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'STEK DYNOshield PPF Installation in Pune | 8mil Self-Healing | Carmica',
    description:
      "STEK DYNOshield PPF in Pune — 8mil self-healing paint protection film with 10-year warranty. Bonnet, full front, and full-body options. Book Carmica today.",
    canonical: '/stek-dynoshield-ppf-pune',
  },
  hero: {
    eyebrow: 'STEK DYNOshield — Pune',
    h1: 'STEK DYNOshield PPF in Pune — Self-Healing Paint Protection Film',
    intro:
      "STEK DYNOshield is the flagship clear paint protection film from STEK USA — one of the most respected PPF manufacturers in the world. At 8mil thickness with a self-healing topcoat, optically clear finish, and a 10-year manufacturer warranty, it is the benchmark product for premium PPF installation in Pune.",
  },
  sections: [
    {
      type: 'body',
      heading: 'What Makes STEK DYNOshield Stand Out',
      paragraphs: [
        "8mil thickness: STEK DYNOshield is 8 thousandths of an inch thick — the professional standard for premium PPF. This thickness is meaningful: it absorbs impact energy from stone chips, road grit, and minor abrasions before any force reaches the paint. Thinner consumer-grade films at 4–6mil provide noticeably less protection against high-speed stone chips on expressways.",
        "Self-healing top coat: The most impressive feature of DYNOshield is its heat-activated self-healing topcoat. Light surface scratches — swirl marks, nail marks, car park scratches — heal themselves when heat is applied. Sunlight on a warm day is usually sufficient; warm water from a wash speeds the process. The scratch literally disappears as you watch.",
        "Optical clarity: DYNOshield sits nearly flat on the paint with minimal orange-peel texture. On dark cars — black, deep blue, dark grey — inferior PPF films show a noticeable haze or clouding. DYNOshield maintains the depth and gloss of the original paint.",
        "Hydrophobic top coat: The film surface repels water, making the coated panels easy to clean and resistant to water spot mineral deposits.",
        "10-year manufacturer warranty: STEK backs DYNOshield with a 10-year warranty against yellowing, cracking, peeling, and delamination. This warranty is valid through authorised installers.",
      ],
    },
    {
      type: 'body',
      heading: 'Self-Healing Technology Explained',
      paragraphs: [
        "The self-healing property in DYNOshield comes from a polyurethane top coat layer that has elastomeric (shape-memory) properties. When scratched, the polymer chains in the topcoat are displaced. When heat is applied, those chains regain enough energy to return to their original position — effectively filling the scratch from the inside.",
        "This is not a coating or a spray. It is a physical property of the film material itself. The healing happens reliably for the life of the film and does not diminish over time. Deep cuts or stone chip impacts that penetrate through the film do not self-heal — those are sacrificial impacts that saved the paint.",
        "In Pune's climate, where cars can reach 60°C bonnet surface temperature in May and June, self-healing happens naturally from parking in sunlight. Many customers notice their film looks factory-fresh months after installation.",
      ],
    },
    {
      type: 'body',
      heading: 'Why Carmica Uses STEK',
      paragraphs: [
        "We evaluated several PPF brands before committing to STEK as our primary recommendation for premium installations. The deciding factors were optical clarity on dark vehicles, consistency of the self-healing performance, the 10-year warranty structure, and the quality of the plotted pattern database for Indian cars.",
        "STEK film is cut by computer plotter using proprietary pattern data for each car model — no hand cutting on the car's paint. This is critical. Hand cutting on the paint introduces risk of scoring the clear coat. Every car we install DYNOshield on receives computer-plotted panels.",
      ],
    },
    {
      type: 'table',
      heading: 'STEK DYNOshield Coverage Options in Pune',
      headers: ['Coverage', "What's Included", 'Approx. Price'],
      rows: [
        ['Bonnet only', 'Bonnet panel', 'From ₹6,999'],
        ['Bonnet + bumper', 'Front bonnet and bumper', 'From ₹9,999'],
        ['Partial front', 'Bonnet + bumper + fenders', 'From ₹14,999'],
        ['Full front', 'Bonnet + bumper + fenders + mirrors + A-pillars', 'From ₹19,999'],
        ['Full body', 'Entire exterior wrapped', 'From ₹65,000+'],
      ],
    },
    {
      type: 'body',
      heading: 'Installation Process at Carmica',
      paragraphs: [
        "Film installation begins with a thorough decontamination wash of all panels receiving film. Any contamination trapped under the film creates a permanent visible blemish. We wash, clay bar, and dry all surfaces before any film is cut.",
        "Film panels are cut by computer plotter to exact dimensions for your car model. Films are applied wet with a slip solution in our studio, squeegeed to remove all moisture, and heat-gun stretched over edges for a seamless wrap. The car is allowed to cure for 24 hours before handover.",
        "We provide written warranty documentation and a service record on all STEK installations.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How long does STEK DYNOshield last in Pune conditions?',
          a: "STEK DYNOshield is rated for 10 years under the manufacturer warranty. In Indian conditions — UV intensity, heat cycling, monsoon — real-world performance of 7–10 years is typical for properly installed film on well-maintained cars.",
        },
        {
          q: "Does PPF need to be combined with ceramic coating?",
          a: "PPF protects against physical impacts; ceramic coating adds hydrophobicity, UV protection, and gloss. They serve different functions. Many customers coat the PPF film surface with ceramic after installation — this adds water-beading performance on top of the film's existing hydrophobic top coat and makes it easier to clean.",
        },
        {
          q: "Can STEK DYNOshield be removed later?",
          a: "Yes. PPF is designed to be removable. STEK DYNOshield can be removed cleanly without damaging the paint underneath, provided the car's clear coat is in good condition. A professional heat gun is used to soften the adhesive for removal.",
        },
        {
          q: "Why is Carmica's price different from other Pune installers?",
          a: "Price differences reflect film grade (genuine STEK vs substitute brands), pattern quality (computer-plotted vs hand cut), installation environment (clean studio vs open garage), and edge treatment (fully wrapped edges vs exposed cut edges). We only install genuine STEK film with computer-plotted patterns.",
        },
        {
          q: "Is STEK DYNOshield suitable for bikes as well as cars?",
          a: "Yes — PPF is increasingly popular for bikes, particularly on fuel tanks, fairings, and front fenders. We install DYNOshield on premium bikes from ₹1 lakh+. Contact us for bike-specific pricing.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book STEK DYNOshield PPF Installation in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book STEK DYNOshield PPF for my car. Can you share coverage options and pricing?',
  },
};

export function StekDynoshieldPpfPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
