import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Underbody Rust Protection Coating Pune | Anti-Corrosion | Carmica',
    description:
      'Professional underbody rust protection in Pune. Rubberised anti-corrosion coating — 3–5 year protection against monsoon water, brake dust, and road salt. Book before monsoon.',
    canonical: '/underbody-rust-protection-pune',
  },
  hero: {
    eyebrow: 'Underbody Protection — Pune',
    h1: 'Underbody Rust Protection Coating in Pune',
    intro:
      "Pune's monsoon roads, waterlogged underpasses, and construction mud create the perfect conditions for underbody rust — one of the most expensive and structurally dangerous problems a car can develop.",
  },
  sections: [
    {
      type: 'body',
      heading: "How Rust Starts — The Pune Context",
      paragraphs: [
        "The underside of your car is permanently exposed to everything the road throws at it. In Pune specifically: standing water at flooded traffic signals on Nagar Road and Koregaon Park during monsoon, thick construction mud from the Kharadi bypass and Hadapsar industrial areas, stone chip impacts from highway driving to Mumbai or Nashik, and the prolonged dampness of a four-month monsoon season from June to September.",
        "Rust begins when bare metal is exposed to moisture and oxygen simultaneously. The process is accelerated significantly by brake dust — metallic particles shed from your brake pads every time you brake. Brake dust is slightly acidic and hygroscopic (it absorbs moisture). When it settles on the underbody and gets wet, it creates a micro-corrosion cell that attacks the surrounding steel.",
        "Factory underbody paint is typically a thin wax-injected or spray-applied coating that chips easily under stone impact and gravel strikes. Once bare metal is exposed on a structural chassis member, rust can penetrate 1–2mm within a single monsoon season. Rust on body panels is cosmetic. Rust on chassis rails, subframe mounting points, and brake pipe brackets is a structural safety issue.",
      ],
    },
    {
      type: 'body',
      heading: 'Rubberised Coating vs Standard Wax Underbody Treatment',
      paragraphs: [
        "There are two main categories of underbody protection. Wax-based underbody treatment (common at service centres) is a liquid wax sprayed onto the underbody. It provides basic moisture exclusion for 6–12 months. It is inexpensive but provides minimal protection against stone chip impact and washes away over multiple monsoon seasons.",
        "Rubberised underbody coating — what we apply at Carmica — is a thick, flexible compound applied as a coating. It seals bare metal against moisture and oxygen, absorbs stone chip and gravel impacts without chipping (the rubber flexes on impact rather than cracking), provides sound deadening that reduces road noise audibly, is chemically resistant to diesel, fuel, and road chemicals, and lasts 3–5 years before any reapplication is needed.",
        "The difference is significant: wax underbody coating at a service centre costs ₹500–1,000 and provides seasonal protection. Rubberised coating at Carmica starts from ₹4,999 for the full underbody and provides multi-year structural protection.",
      ],
    },
    {
      type: 'table',
      heading: 'Coverage Options',
      headers: ['Option', 'What Is Covered', 'Starting Price'],
      rows: [
        ['Wheel arches only', 'Front and rear inner wheel arches', 'From ₹2,499'],
        ['Full underbody', 'All underbody panels, chassis rails, and wheel arches', 'From ₹4,999'],
        ['Underbody + arches', 'Full underbody plus inner sill seams', 'From ₹5,999'],
      ],
    },
    {
      type: 'body',
      heading: 'How Long Does It Last?',
      paragraphs: [
        "A correctly applied rubberised underbody coating lasts 3–5 years in normal Pune driving conditions. This means two to three full monsoon seasons of protection without reapplication. We recommend an inspection after 3 years — if the coating is intact, it can continue without treatment. If there are areas of wear or chipping, spot reapplication is inexpensive.",
      ],
    },
    {
      type: 'body',
      heading: 'Best Time to Book',
      paragraphs: [
        "April–May, before the monsoon, is the ideal window. The underbody is dry and clean, making surface preparation easier and the coating more effective. Booking just before the rains arrive means the coating has cured properly before the car is exposed to prolonged wetness. Rust prevention is dramatically cheaper than rust repair — cutting out and repairing rusted chassis sections can cost ₹15,000–50,000.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Does underbody rust protection help with sound deadening?',
          a: "Yes — rubberised underbody coating significantly reduces road noise. The thick compound absorbs vibration from road surface irregularities. Many customers notice a noticeably quieter cabin after underbody treatment, particularly on rough Pune roads.",
        },
        {
          q: "My car already has some surface rust on the underbody. Can you still treat it?",
          a: "Yes — we can treat cars with surface rust. We prep the affected area with a rust converter before applying the coating. This stops the rust from progressing further. For deep structural rust, we will advise the extent of the issue after inspection.",
        },
        {
          q: 'Is this the same as the underbody coating offered at car dealerships?',
          a: "No — dealer underbody treatment is typically a spray-wax applied without proper surface preparation. Our rubberised coating is a professional-grade compound applied after thorough underbody cleaning and, if needed, rust treatment.",
        },
        {
          q: 'Can underbody coating be applied on a new car?',
          a: "Absolutely — and this is the ideal time. Applying protection to a clean, rust-free underbody means maximum adhesion and effectiveness. We recommend combining new car underbody treatment with the New Car Protection package.",
        },
        {
          q: 'How long does it take to apply underbody coating?',
          a: "Full underbody application takes approximately 2–4 hours. The car should be left for at least 4 hours after application before driving to allow the coating to set properly.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Underbody Protection in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book underbody rust protection for my car. Can you share details?',
  },
};

export function UnderbodyRustProtectionPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
