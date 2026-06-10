import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'PPF Cost in Pune 2025 — Full Pricing Guide for Paint Protection Film | Carmica',
    description:
      "How much does PPF cost in Pune in 2025? Honest pricing by coverage zone, film brand, and car size. What's included, hidden costs, and what to ask your installer.",
    canonical: '/ppf-cost-pune',
  },
  hero: {
    eyebrow: 'PPF Pricing Guide — Pune 2025',
    h1: 'PPF Cost in Pune — Complete Pricing Guide for 2025',
    intro:
      "Paint protection film pricing in Pune varies widely — from ₹5,999 for a bonnet-only installation to ₹1,50,000+ for a full-body luxury car job. The differences are real and they matter. Here is an honest breakdown of what drives PPF cost, what you should get for your money, and what to watch out for.",
  },
  sections: [
    {
      type: 'table',
      heading: 'PPF Pricing in Pune by Coverage Zone',
      headers: ['Coverage Zone', 'What Is Covered', 'Knight Skin', 'STEK DYNOshield'],
      rows: [
        ['Bonnet only', 'Front bonnet panel', '₹5,999', '₹6,999'],
        ['Bonnet + bumper', 'Most common starter option', '₹9,999', '₹9,999'],
        ['Partial front', 'Bonnet + bumper + front fenders', '₹12,999', '₹14,999'],
        ['Full front', 'Bonnet + bumper + fenders + mirrors + A-pillars', '₹17,999', '₹19,999'],
        ['Full front + rocker panels', 'Full front + lower door sills', '₹22,999', '₹26,999'],
        ['Full body (hatchback)', 'Complete exterior', 'From ₹45,000', 'From ₹65,000'],
        ['Full body (sedan/SUV)', 'Complete exterior', 'From ₹55,000', 'From ₹80,000'],
        ['Full body (luxury)', 'BMW, Mercedes, Audi etc.', 'On inspection', 'From ₹1,00,000'],
      ],
    },
    {
      type: 'body',
      heading: 'Why PPF Prices Vary So Much Between Installers',
      paragraphs: [
        "Film brand and grade: Genuine STEK DYNOshield costs significantly more per square metre than budget films. Budget-branded 'PPF' sold at extremely low prices is often 4–5mil PVC film — not the 8mil self-healing TPU that defines quality PPF. PVC films yellow faster, do not self-heal, and delaminate within 2–3 years.",
        "Pattern cutting method: The single biggest quality differentiator most customers do not see. Professional installers use computer plotters with manufacturer-provided pattern databases for each car model. This produces precise, panel-matching cuts with no hand cutting on the car. Cheaper installers hand-cut on the car — this risks scoring the clear coat with the blade and produces ragged, visible film edges.",
        "Installation environment: PPF installation requires a clean, dust-free environment. Dust contamination under the film is permanent — you will see every particle trapped there for the life of the film. A proper studio with controlled environment is a cost investment that shows in the final result.",
        "Surface preparation: A complete PPF installation includes surface decontamination, washing, drying, and clay bar treatment before any film is applied. Contamination trapped under film is permanent. Cutting this step saves 45 minutes and ruins the job.",
        "Edge treatment: The edges where film wraps around panel edges are the most visible indicator of installation quality. Professional edge wrapping stretches the film cleanly around door edges, bonnet edges, and bumper corners. Cheap edge treatment leaves visible film lines on flat panel surfaces.",
      ],
    },
    {
      type: 'body',
      heading: "Hidden Costs to Ask About",
      paragraphs: [
        "Edge wrapping: Standard pricing often covers panel coverage but not deep-fold edge wrapping. If you want edges to be invisible (film wrapped behind the panel edge so no film line is visible from the front), confirm this is included before committing. Edge wrapping adds 20–30% installation time.",
        "Mirror deletes: Removing door mirrors for installation allows the film to wrap around the mirror base cleanly without visible film edges. This adds labour time and should be agreed upfront.",
        "Paint correction: If the paint has existing swirl marks, water spots, or scratches, these need to be corrected before PPF installation — otherwise they are sealed under the film permanently. This is a separate service cost (machine polishing) but is essential for best results.",
        "Coating over PPF: Many customers add a ceramic coating over the installed PPF for enhanced hydrophobicity and easier cleaning. This is an optional add-on. Ask about the combined package.",
      ],
    },
    {
      type: 'body',
      heading: "What's Included in Carmica's PPF Service",
      paragraphs: [
        "Full surface decontamination wash of all panels receiving film. Clay bar treatment on all covered panels. Computer-plotted film patterns for your specific car model — no hand cutting on paint. Application in our dust-controlled studio. Edge wrapping on all film edges. 24-hour cure period before handover. Written warranty documentation and service record.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: "Why is some PPF in Pune priced at ₹3,999 for a bonnet when you charge more?",
          a: "Pricing significantly below market rates almost always indicates one or more of: a budget PVC film rather than TPU self-healing film, hand cutting on the car rather than computer-plotted patterns, no surface preparation, or no edge wrapping. Each of these shortcuts reduces durability and appearance quality. We are happy to show you our film product and process so you can compare.",
        },
        {
          q: "Is full-body PPF worth the cost in India?",
          a: "For cars above ₹50 lakh, full-body PPF is financially rational — a single panel respray on a luxury car costs ₹20,000–₹50,000, which pays for the PPF investment. For ₹15–30 lakh cars, full front PPF covering the high-impact zones (bonnet, bumpers, fenders) combined with ceramic coating on the rest is the most practical combination.",
        },
        {
          q: "Can I negotiate PPF pricing?",
          a: "PPF pricing is largely driven by material cost and labour time — there is limited flexibility. Be very cautious of installers offering significant discounts from stated prices, especially if they are already below the ranges above. The reduction almost always comes from the film quality or the installation process.",
        },
        {
          q: "How long does PPF installation take?",
          a: "A partial front takes 4–6 hours including preparation. A full front takes 6–8 hours. Full-body installation on a sedan or SUV typically takes 2–3 days. We do not rush installations — cure time before handover is included.",
        },
        {
          q: "What if the PPF gets damaged? Is repair expensive?",
          a: "Individual panels of PPF can be replaced without removing the entire film. A single bonnet panel replacement typically costs ₹3,999–₹6,999 depending on film brand and panel complexity. For minor damage, STEK and similar premium films often self-heal surface marks with heat — avoiding any replacement cost.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Get a PPF Quote for Your Car',
    whatsappMessage:
      'Hi Carmica, I want to get a PPF pricing quote for my car. Can you share coverage options and availability?',
  },
};

export function PpfCostPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
