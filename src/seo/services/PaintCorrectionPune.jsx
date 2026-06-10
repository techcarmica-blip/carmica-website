import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Paint Correction in Pune | Swirl Mark & Scratch Removal | Carmica',
    description:
      'Professional 1-step, 2-step, and 3-step paint correction in Pune. Machine polishing, paint thickness gauge use, swirl mark removal. Pre-coating prep specialists. Book Carmica.',
    canonical: '/paint-correction-pune',
  },
  hero: {
    eyebrow: 'Paint Correction — Pune',
    h1: "Paint Correction in Pune — Restore Your Car's True Gloss",
    intro:
      "Paint correction is the process of mechanically removing surface defects from your car's clear coat using an abrasive compound and machine polisher. Done correctly, it transforms dull, scratched paint into a deep, mirror-like gloss that looks better than the day the car left the showroom.",
  },
  sections: [
    {
      type: 'body',
      heading: 'What Paint Correction Fixes',
      paragraphs: [
        "Swirl marks are the most common defect — fine circular scratches left by improper washing, automatic car washes with brushes, dry wiping a dusty car, or using a dirty wash mitt. In direct sunlight they look like a spider web pattern all over the paint. Hard water spot etching is extremely common in Pune because society washing often uses municipal hard water with high calcium and mineral content. The water evaporates and leaves mineral deposits that etch into the clear coat over repeated cycles.",
        "Light scratches from car park incidents, shopping trolley contact, or keyline marks, buffer holograms from previous bad polishing jobs (high-speed rotary polishers in the wrong hands leave hologram patterns in the paint), oxidation and fading on older paint that has been exposed to years of Pune UV and monsoon — all of these are surface or near-surface defects that paint correction can address.",
      ],
    },
    {
      type: 'body',
      heading: '1-Step vs 2-Step vs 3-Step Paint Correction — Explained',
      paragraphs: [
        "1-Step Enhancement (from ₹5,999): A single polishing pass using a fine compound or polish on a machine polisher. Maximises gloss and removes light swirl marks and minor surface defects. Improves the paint significantly but does not address deeper defects. Best for newer cars in good condition, or cars with light swirling that need a gloss boost before a show or sale.",
        "2-Step Full Correction (from ₹9,999): A heavy compound pass to remove 80–95% of all paint defects, followed by a fine polishing pass to remove the compound marks left by step one and refine the surface to maximum clarity. This is the standard pre-coating preparation step. If you are getting ceramic or graphene coating applied, 2-step correction before the coating is the single most important investment for the long-term result.",
        "3-Step Intensive Correction (from ₹14,999): Three machine polishing passes with progressively finer products and pads. Reserved for severely defected, oxidised, or heavily neglected paintwork — older cars, ex-fleet vehicles, or paint that has suffered years of automatic car wash damage. On a full-size SUV, this can take two full days. The result is the maximum possible gloss that the paint can achieve.",
      ],
    },
    {
      type: 'body',
      heading: 'Paint Thickness Gauge — Why We Use It',
      paragraphs: [
        "Every paint correction job at Carmica begins with a paint thickness measurement on every panel using an electronic paint depth gauge. Clear coat is typically 40–80 microns thick. Every polishing pass removes 2–5 microns of clear coat. This sounds small, but if a previous owner has already had the car compounded several times, or if a bad polisher has spent too long on one panel, the remaining clear coat can be dangerously thin.",
        "Polishing paint that is below safe operating limits thins it further, eventually cutting through to the base coat. A panel cut through to base coat requires a full respray. We measure before we begin and work within safe limits — this is non-negotiable at our studio.",
      ],
    },
    {
      type: 'body',
      heading: 'When Is Paint Correction Too Late?',
      paragraphs: [
        "Paint correction cannot fix damage that has penetrated below the clear coat. Deep scratches that show a white or grey line when viewed at an angle have cut through to the base coat or primer — these require touch-up paint or a respray, not polishing. Paint that is already paper-thin from previous over-polishing cannot be corrected further without cut-through risk — we will advise after measuring.",
        "Very deep water spot etching that has penetrated the clear coat fully is another situation where correction may not give the expected result. In these cases, we will tell you honestly what is achievable before we begin.",
      ],
    },
    {
      type: 'body',
      heading: 'Before and After Gloss Improvement',
      paragraphs: [
        "We use a glossmeter before and after paint correction to measure the change quantitatively. A car arriving with heavy swirls typically reads 70–80 GU (gloss units) on a panel. After 2-step correction, the same panel can read 95–100 GU — a measurable, documented improvement. For black and dark-coloured cars, where swirl marks are most visible, the transformation under direct sunlight is dramatic.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do I need paint correction before ceramic or graphene coating?',
          a: "For the best result, yes. Ceramic and graphene coatings are semi-permanent — they lock in whatever defects exist under them. Coating over swirled paint means the swirl marks are permanently visible under the gloss layer and cannot be corrected without removing the coating first.",
        },
        {
          q: "What's the difference between 1-step and 2-step correction?",
          a: "1-step uses a fine polish to maximise gloss and remove light surface marks. 2-step uses a heavy compound first to remove deep defects, then a fine polish to refine the surface. 2-step removes significantly more defects but is more time-intensive and removes slightly more clear coat.",
        },
        {
          q: 'How long does paint correction take?',
          a: "1-step: half a day for most sedans. 2-step: 1 full day for a sedan, 1.5–2 days for a large SUV. 3-step: 2 full days minimum for any car.",
        },
        {
          q: 'Will paint correction fix deep scratches?',
          a: "Paint correction removes surface defects in the clear coat. Scratches that catch your fingernail and have clearly cut through to the base coat are below what polishing can reach. We assess every scratch during the initial inspection and tell you what is fixable versus what needs touch-up paint.",
        },
        {
          q: 'Is paint correction safe for all car colours?',
          a: "Yes — but technique and product selection differ by colour. Black and dark cars require lighter polishing pressure to avoid hologramming. Silver and light metallic cars are more forgiving. White cars can get cloudy if over-compounded. Our technicians adjust their approach for each car.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Paint Correction in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book paint correction for my car. Can you share pricing and availability?',
  },
};

export function PaintCorrectionPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
