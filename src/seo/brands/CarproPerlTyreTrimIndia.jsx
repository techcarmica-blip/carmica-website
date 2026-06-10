import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'CarPro PERL Tyre and Trim Dressing India — Natural Finish, UV Protection | Carmica',
    description:
      "CarPro PERL tyre and trim dressing review for Indian cars. Non-greasy satin finish, UV protection, low sling. Why it's better than silicone gels. By Carmica Pune.",
    canonical: '/carpro-perl-tyre-trim-india',
  },
  hero: {
    eyebrow: 'CarPro PERL — Tyre & Trim Dressing',
    h1: "CarPro PERL — Tyre and Trim Dressing for Indian Cars",
    intro:
      "CarPro PERL (Properly Enhanced Rubber and Leather) is a concentrated, water-based dressing that gives tyres, exterior rubber trim, plastic arch liners, and black plastic trim a clean, natural satin finish. It protects against UV cracking without the greasy slick of traditional silicone gels — and it stays on the tyre through normal driving.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Tyre Dressing Matters',
      paragraphs: [
        "Tyres are the most overlooked component of a car's exterior appearance — and they are the most exposed to UV radiation, ozone, and road chemicals. Untreated rubber degrades through a process called ozone cracking: small fissures develop in the tyre sidewall surface, giving it a dried, brown-grey, chalky appearance. This is purely cosmetic on the sidewall, but it looks neglected.",
        "More importantly, the same UV and ozone exposure affects exterior black plastic trim — door handles, mirror housings, bumper lower trim, wheel arch moulding. Unfaded black trim looks sharp on any car. Faded grey plastic makes even a clean car look old.",
        "A proper tyre dressing applied regularly protects against UV degradation, keeps rubber supple, and maintains the deep black appearance of both tyres and trim that signals a well-maintained vehicle.",
      ],
    },
    {
      type: 'body',
      heading: 'What Makes CarPro PERL Different from Consumer Tyre Gels',
      paragraphs: [
        "Most consumer tyre dressings in Indian car accessory shops are silicone or petroleum-based. These products create the wet, high-gloss look that looks impressive for the first day — but they have two significant problems. First, they sling off the tyre during driving, spraying greasy spots onto the car's lower bodywork and wheel arches. Second, they attract dust and road grime, meaning the tyre looks dirty again within days.",
        "PERL is water-based. It bonds to the rubber surface rather than sitting on top of it as a film. The result is a satin sheen — not a wet-look shine, but the kind of deep black natural finish that new tyres have from the manufacturer.",
        "Non-sling formula: PERL is formulated to stay on the tyre at speed. No greasy overspray on bodywork.",
        "Dilutable for finish control: PERL can be diluted with water — 1:1 for a deeper satin, 1:3 for a more natural factory-finish look. This gives control over the final appearance.",
        "Long-lasting: Water-based dressing bonds to rubber rather than evaporating quickly. One application typically lasts 4–8 washes.",
      ],
    },
    {
      type: 'body',
      heading: 'What PERL Works On',
      paragraphs: [
        "Tyre sidewalls: The primary use. Apply with a foam applicator to clean, dry tyres for uniform coverage.",
        "Exterior black plastic trim: Door handle bases, mirror housings, bumper lower trim strips, rear diffuser panels, plastic wheel arch cladding. PERL restores and maintains the deep black colour without leaving a greasy surface.",
        "Rubber door and boot seals: Protects seals from drying and cracking, which leads to wind noise and water ingress on older cars.",
        "Engine bay rubber components: Hoses, wiring loom conduit, rubber mounts. PERL cleans and protects these from the heat cycles of the engine compartment.",
        "Some leather surfaces: PERL was originally developed partly for leather — it can be used as a leather conditioner in diluted form, though dedicated leather products are preferable for premium leather.",
      ],
    },
    {
      type: 'body',
      heading: "How Carmica Uses PERL",
      paragraphs: [
        "PERL is part of our standard exterior finishing process on every full wash and detailing service. Applied to tyres and all exterior black plastic trim after the wash and dry stage, it is the final touch that completes the appearance of a freshly detailed car.",
        "The difference between a detailed car with and without proper tyre and trim dressing is significant — dark, well-dressed tyres and trim make the entire vehicle look sharper. It is the detail that car owners notice even if they cannot name exactly what was done.",
        "Book a service including PERL tyre and trim dressing — from ₹1,499.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: "Will PERL give my tyres the wet-look high-gloss finish?",
          a: "No — and that is deliberate. PERL gives a satin, natural finish. The high-gloss wet look from silicone gels looks fake up close and fades quickly. PERL gives the deep black colour of new tyres — which is the finish that professional detailers and car judges consider correct.",
        },
        {
          q: "How long does PERL last on tyres in Indian conditions?",
          a: "Typically 3–6 weeks of good protection before a noticeable reduction in the satin finish. Frequency of washing, parking conditions (outdoors vs garage), and driving frequency all affect durability. We include it in our maintenance wash cycle.",
        },
        {
          q: "Can I use PERL on plastic bumpers and door trim?",
          a: "Yes. PERL is safe and effective on all exterior black plastics — bumpers, mirror housings, door trim, arch liners. It restores faded grey plastic to deep black and protects against future UV greyness. For severely faded plastic, a dedicated plastic restorer may be needed first.",
        },
        {
          q: "Is PERL safe to use on white-lettered or raised-letter tyres?",
          a: "Yes, and it gives particularly good results on raised-letter tyres — the satin finish makes the letters look factory-crisp against the black sidewall. Apply carefully around the letters with a foam applicator.",
        },
        {
          q: "Where can I buy CarPro PERL in India?",
          a: "CarPro PERL is available from professional detailing product distributors online. Prices range from ₹800–₹1,500 for 500ml (highly dilutable, so cost per use is low). At Carmica, we use it as part of our service packages rather than as a standalone retail sale.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book a Detailing Service with PERL Tyre Dressing',
    whatsappMessage:
      'Hi Carmica, I want to book a detailing service. Can you share available packages and pricing?',
  },
};

export function CarproPerlTyreTrimIndia() {
  return <SEOPageTemplate pageData={pageData} />;
}
