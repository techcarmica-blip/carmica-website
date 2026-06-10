import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'CarPro Eraser — Pre-Coating Paint Decontamination Spray India | Carmica',
    description:
      "CarPro Eraser IPA paint prep spray — why it's a non-negotiable step before any ceramic or graphene coating. How Carmica uses Eraser in every coating job. Book today.",
    canonical: '/carpro-eraser-paint-prep-india',
  },
  hero: {
    eyebrow: 'CarPro Eraser — Paint Prep',
    h1: 'CarPro Eraser — The Most Important Step Before Ceramic Coating',
    intro:
      "CarPro Eraser is an IPA-based paint decontamination spray used as the final preparation step before any ceramic or graphene coating application. It is unglamorous, takes less than 10 minutes to apply, and is responsible for the difference between a coating that lasts 3 years and one that starts peeling within 12 months.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Paint Prep Matters More Than the Coating Itself',
      paragraphs: [
        "A ceramic coating bonds to your car's clear coat at a molecular level. But that bond is only as strong as what it is bonding to. If the clear coat surface has residual polishing oils, silicone from spray detailers, wax residue, or any other contaminant — the coating bonds to that layer instead of the bare paint.",
        "The result: premature delamination, uneven curing, visible high spots or streaks in the coating, reduced hydrophobicity, and drastically shortened durability. A coating applied over an improperly prepared surface might feel fine for the first few weeks — but within 6 months you will see it failing.",
        "This is one of the primary reasons why cheap, fast ceramic coating services produce poor results. Correct surface preparation adds 30–60 minutes to the job and uses a product that costs money. Many detailers skip it entirely.",
      ],
    },
    {
      type: 'body',
      heading: 'What CarPro Eraser Does',
      paragraphs: [
        "Eraser is an isopropyl alcohol solution formulated specifically for automotive paint preparation. Unlike a simple IPA wipe, Eraser contains surfactants and cleaning agents that actively dissolve and lift the specific contaminants that resist a standard wash.",
        "Polish and compound oils: After machine polishing, even after a thorough wash, microscopic oil residues from the polishing compound remain in the paint texture. These are invisible — but they are there. Eraser dissolves them completely.",
        "Silicone from spray detailers and quick shine products: Silicone creates a slick surface that prevents ceramic adhesion. It is one of the most common reasons for coating failure when applied over a car that has been regularly treated with consumer spray products.",
        "Wax residue: Even traces of carnauba wax or synthetic sealant will interfere with ceramic bonding. Eraser removes all wax residue before coating.",
        "Applied panel by panel with a fresh microfibre cloth and wiped dry, Eraser leaves the surface genuinely clean — often the cleanest it has ever been.",
      ],
    },
    {
      type: 'body',
      heading: 'How Eraser Differs from Just Washing the Car',
      paragraphs: [
        "A car wash — even a thorough one with foam, clay bar, and two-bucket method — does not fully remove polish oil residues or silicone. Water-based washing chemistry simply does not dissolve these oil-based contaminants effectively. You need an alcohol-based panel wipe to complete the job.",
        "This is why professional coating workshops follow a fixed sequence: decontamination wash, clay bar, polish (if needed), IPA wipe, then coating. Each step removes a different category of contamination. Skipping the IPA wipe is like painting a wall after cleaning it with a damp cloth rather than a proper primer wipe.",
      ],
    },
    {
      type: 'body',
      heading: "Carmica's Approach",
      paragraphs: [
        "At Carmica, every car we coat receives a full Eraser wipe-down as the last step before coating application — panel by panel, using fresh microfibre for each panel to avoid cross-contamination.",
        "We do not combine panels or use the same cloth twice. The cost of a fresh microfibre cloth is negligible. The cost of a coating failure — having to machine polish and recoat a car — is not.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is a CarPro Eraser wipe-down really necessary for every coating?',
          a: "Yes, without exception. Even on a brand-new car that has never been polished, the dealership will have applied a protective wax or spray sealant. Eraser removes this. Skipping the wipe-down is the single most common cause of ceramic coating failure.",
        },
        {
          q: "Can I buy CarPro Eraser and do the prep myself before bringing the car in?",
          a: "You could apply a basic IPA wipe yourself, but professional application requires clean microfibre cloths for each panel and correct technique to avoid recontaminating panels. We include Eraser prep as part of every coating service — there is no need to do it separately.",
        },
        {
          q: "Does Eraser damage paint or clear coat?",
          a: "No. Eraser is formulated for direct application to automotive paint. The IPA concentration is safe for clear coat, plastics, and rubber when used correctly. It evaporates quickly and leaves no residue.",
        },
        {
          q: "My previous detailer said they do not use a panel wipe. Should I be worried?",
          a: "That is a concern. The absence of an IPA prep step in a coating workflow is a significant shortcut. It does not guarantee the coating failed — but it meaningfully increases the probability of premature failure, especially if the car was polished beforehand.",
        },
        {
          q: "Does CarPro Eraser work on plastic trim and glass too?",
          a: "Yes — Eraser can be used on glass, painted plastic, and exterior trim as part of a full surface prep before applying coating to those areas. At Carmica we use it on all painted surfaces including door jams and inner panel edges.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book a Ceramic or Graphene Coating in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book a ceramic coating for my car. Can you share the process and pricing details?',
  },
};

export function CarproEraserPaintPrepIndia() {
  return <SEOPageTemplate pageData={pageData} />;
}
