import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Headlight Restoration in Pune | Yellowed & Foggy Headlights | Carmica',
    description:
      'Professional headlight restoration in Pune. Wet sanding, compound, polish, UV sealant — restores clarity and improves night visibility. From ₹799/pair. Book Carmica.',
    canonical: '/headlight-restoration-pune',
  },
  hero: {
    eyebrow: 'Headlight Restoration — Pune',
    h1: 'Headlight Restoration in Pune — Restore Clarity, Improve Safety',
    intro:
      "Yellowed, foggy headlights are one of the most common and most ignored problems on Indian cars. Beyond looking neglected, oxidised headlights reduce your night driving visibility by up to 80% — a genuine safety risk on Pune's poorly lit roads, highway stretches, and expressway exits.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Headlights Go Yellow — The UV Oxidation Problem',
      paragraphs: [
        "Headlight lenses on virtually all modern cars — since the early 2000s — are made from polycarbonate plastic, not glass. Polycarbonate is lightweight and impact-resistant, but it has one significant weakness: UV sensitivity. The outer surface of each headlight lens is coated with a thin UV-protective lacquer from the factory. Over time — typically 3–5 years in India's sun — that lacquer degrades and peels away.",
        "Once the lacquer is gone, the polycarbonate itself begins to oxidise under UV radiation. The plastic chains in the outer microns of the lens break down, creating a rough, yellowed, hazy surface. Pune's intense summer sun, with UV indices regularly reaching 9–11 between March and May, accelerates this process significantly. A car kept outdoors in Kharadi or Hadapsar may show visible yellowing within two years of ownership.",
        "The yellowing is not cosmetic only. A clear headlight throws a tight, focused beam. A yellowed headlight scatters that beam in multiple directions, dramatically reducing both the reach and intensity of the light output. Studies measuring light transmission through oxidised headlight lenses have found reductions of 60–80% compared to new lenses.",
      ],
    },
    {
      type: 'steps',
      heading: 'The 4-Step Restoration Process',
      steps: [
        {
          number: 1,
          title: 'Progressive wet sanding',
          body: 'We start with a coarser wet sandpaper (400–800 grit) to remove the heavily oxidised outer layer, then progressively move through 1000, 1500, 2000, and finally 3000 grit to refine the surface. The lens looks cloudy at this stage — that is normal.',
        },
        {
          number: 2,
          title: 'Machine compounding',
          body: 'A rotary or DA polisher with a cutting compound removes the fine sanding marks from the previous step and begins restoring transparency to the lens surface.',
        },
        {
          number: 3,
          title: 'Machine polishing',
          body: 'A finer polish with a soft pad brings the lens to near-new optical clarity. At this point the lens should look significantly better than when it came in.',
        },
        {
          number: 4,
          title: 'UV sealant application',
          body: 'A dedicated UV-blocking sealant or a ceramic coating is applied to the restored lens surface. This is the most important step for longevity — without protection, the lens will begin oxidising again within 3–6 months. With a good UV sealant, you get 1–2 years. With a nano-ceramic coating on the lens, 3+ years.',
        },
      ],
    },
    {
      type: 'body',
      heading: 'Before and After — What to Expect',
      paragraphs: [
        "Before restoration: The lens is yellow, hazy, or milky. Viewed at night, the beam is weak and diffuse with poor road illumination. The headlight looks aged and detracts from the overall appearance of the car.",
        "After restoration: The lens is crystal clear, close to factory condition. The beam output is dramatically improved — you will notice the difference on the first drive at night. The car looks significantly better and newer. The improvement in night visibility is not subtle — it is the difference between seeing a pothole 30 metres ahead versus 10 metres.",
      ],
    },
    {
      type: 'body',
      heading: 'Headlight Restoration vs Replacement',
      paragraphs: [
        "Replacing an OEM headlight assembly typically costs ₹4,000–25,000 per side depending on the car model, plus labour. Headlight restoration at Carmica starts from ₹799 per pair for a basic restoration, and ₹1,499 per pair with ceramic coating for long-term protection. For cars where replacement headlights are expensive — BMW, Mercedes, Audi, Hyundai Creta with LED clusters — restoration is an obvious choice.",
        "The only situations where restoration is not the right answer are: cracks in the lens (restoration cannot fix a physically broken lens), internal condensation from a compromised seal (the moisture is inside the housing, not on the outer surface), or extremely deep etching that has penetrated deep into the polycarbonate.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How long does restored headlights stay clear?',
          a: 'With a UV sealant, 12–18 months. With a nano-ceramic coating applied to the lens, 2–3 years. Keeping the car in covered parking extends longevity significantly.',
        },
        {
          q: 'Can you restore headlights that have internal fogging or condensation?',
          a: "External oxidation and yellowing can be fully restored. Internal fogging — which appears as moisture or mist inside the sealed housing — requires lens replacement or resealing of the housing, not surface restoration. We will assess and advise after inspection.",
        },
        {
          q: 'How long does headlight restoration take?',
          a: 'Most cars are done in 1–2 hours. We can often do it while you wait or while we are completing another service on the car.',
        },
        {
          q: 'Is headlight restoration safe — will it damage the lens further?',
          a: "In experienced hands with the correct products, it is completely safe. The sanding and compounding removes only the degraded outer layer and the UV sealant protects what remains. The risk of damage is from inexperienced technique — uneven sanding or over-aggressive compounding.",
        },
        {
          q: 'Do you recommend ceramic coating on headlights?',
          a: "Yes — for cars above ₹15 lakh or for owners who park outdoors year-round in Pune's sun. A ceramic coating on the headlight lens after restoration provides the best long-term protection and is worth the small additional cost.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Headlight Restoration in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book headlight restoration for my car. Can you share pricing?',
  },
};

export function HeadlightRestorationPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
