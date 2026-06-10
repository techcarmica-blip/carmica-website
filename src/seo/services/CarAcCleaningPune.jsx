import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car AC Cleaning & Sanitisation Pune | Remove Mould & Smell | Carmica',
    description:
      "Car AC vent cleaning and deep sanitisation in Pune. Antibacterial foam treatment, ozone sanitisation, cabin filter check. Eliminate musty smells. From ₹799. Book Carmica.",
    canonical: '/car-ac-cleaning-pune',
  },
  hero: {
    eyebrow: 'AC Cleaning — Pune',
    h1: "Car AC Cleaning & Sanitisation in Pune — Breathe Clean Air",
    intro:
      "If your car's air conditioning blows out a musty or stale smell when first turned on — especially after a long monsoon season — you almost certainly have mould or bacteria growing in the AC evaporator. This is extremely common in Pune and is not fixed by air fresheners.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Car AC Systems Develop Bad Smells',
      paragraphs: [
        "The AC evaporator is a metal heat exchanger that sits inside your dashboard, behind the glove box area. When the air conditioning is running, the evaporator surface gets very cold. Warm, moist cabin air passes over this cold surface, and condensation forms — small amounts of water that collect on the evaporator fins.",
        "In normal operation, this water drains out through a small drain tube under the car. But the evaporator fins and surrounding duct surfaces never fully dry out. Over time — particularly during and after Pune's four-month monsoon season — this persistent moisture creates an ideal environment for mould, bacteria, and other microorganisms to colonise the evaporator fins and the drain tray.",
        "When you turn on the AC, air is forced over this contaminated surface and carries the mould spores and bacterial particles directly into the cabin. The musty smell you notice — particularly in the first 30–60 seconds after switching on the AC — is literally bacteria and mould being blown into the air you breathe.",
      ],
    },
    {
      type: 'body',
      heading: 'The Four Most Common AC Smell Causes in Pune Cars',
      paragraphs: [
        "Monsoon dampness: Cars that sit in waterlogged areas or have wet carpets from window leaks or boot seepage during monsoon develop mould in both the carpet and the AC system simultaneously. The smells combine and are difficult to isolate without addressing both.",
        "Blocked drain tube: If the evaporator drain tube is blocked, water pools in the drain tray rather than draining out. Standing water breeds bacteria rapidly. This is identifiable by water appearing on the front passenger floor mat.",
        "Old cabin air filter: A blocked cabin air filter covered in dust, pollen, and organic material becomes a breeding ground for bacteria. The filter is often inside the cabin air path, so bacteria from the filter are blown directly into the cabin.",
        "Cigarette smoke: Smoke particles permeate the evaporator fins, duct surfaces, and foam lining of the HVAC box. These cannot be removed by air fresheners — they need physical cleaning and ozone treatment.",
      ],
    },
    {
      type: 'steps',
      heading: 'What We Clean and How',
      steps: [
        {
          number: 1,
          title: 'Vent cleaning',
          body: 'Every air vent in the cabin is cleaned with specialised brushes that reach into each slat to remove accumulated dust and debris.',
        },
        {
          number: 2,
          title: 'Cabin air filter inspection and replacement',
          body: "We inspect the cabin air filter and replace it if it is blocked or contaminated. A clean filter is essential — the dirtiest part of the air pathway.",
        },
        {
          number: 3,
          title: 'Evaporator antibacterial foam treatment',
          body: 'An expanding antibacterial foam cleaner is injected through the vent system. The foam expands inside the ducts and coats the evaporator fins and drain tray, killing mould and bacteria on contact. It then collapses and is drained out through the evaporator drain tube.',
        },
        {
          number: 4,
          title: 'Drain tube clearing',
          body: 'We check and clear the evaporator drain tube to ensure water drains freely from the system.',
        },
        {
          number: 5,
          title: 'Ozone sanitisation',
          body: 'An ozone generator is run through the AC system for 15–20 minutes. Ozone (O₃) oxidises and destroys any remaining bacteria, mould spores, and odour compounds throughout the duct system — including areas the foam cannot reach.',
        },
      ],
    },
    {
      type: 'body',
      heading: 'Health Benefits of a Clean AC System',
      paragraphs: [
        "A contaminated AC system introduces airborne mould spores, bacteria, and allergens into the cabin on every journey. For occupants with asthma, allergies, or respiratory sensitivity, this is a genuine health concern. Children and elderly passengers are particularly vulnerable. A clean AC system delivers filtered, sanitised air — which is what the system was designed to provide.",
        "Post-monsoon AC cleaning in October–November is one of the most practical maintenance tasks for Pune car owners. It removes the mould that accumulated during the rains and starts the dry season with a clean system.",
      ],
    },
    {
      type: 'table',
      heading: 'AC Cleaning Options',
      headers: ['Service', 'Includes', 'Price'],
      rows: [
        ['Basic AC clean', 'Vent clean + antibacterial foam treatment', 'From ₹799'],
        ['Full AC sanitisation', 'Vent clean + foam + ozone treatment', 'From ₹1,299'],
        ['AC clean + interior', 'Full AC service + interior vacuum and wipe', 'From ₹2,499'],
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How often should I get the AC cleaned?',
          a: "Once a year is sufficient for most cars. In Pune, October–November after the monsoon is the ideal time. Cars with heavy daily use, smokers, or pets should consider every 6 months.",
        },
        {
          q: "Will AC cleaning remove cigarette smoke smell permanently?",
          a: "The ozone treatment combined with antibacterial foam treatment removes smoke odour very effectively from the AC system and ducts. However, smoke also permeates into seat fabric and carpets — for complete odour elimination, combine AC cleaning with our deep interior clean and odour treatment package.",
        },
        {
          q: 'Is it safe to run ozone through the AC system?',
          a: "Yes — ozone treatment is a standard professional practice for HVAC sanitisation. We ensure the car is unoccupied during the ozone treatment and ventilated before handover. The ozone breaks down quickly into regular oxygen after the treatment.",
        },
        {
          q: "My AC is blowing cold but smells only when I first turn it on. Is that mould?",
          a: "Yes — this is the classic evaporator mould symptom. The smell is strongest at first because you're drawing the dormant bacteria off the cold evaporator surface. An antibacterial treatment and ozone session will eliminate this completely.",
        },
        {
          q: "Does AC cleaning fix the cooling performance of the AC?",
          a: "If your AC is underperforming due to a blocked evaporator (reduced airflow from debris buildup), cleaning can improve cooling. However, if the issue is low refrigerant or a compressor problem, that requires a mechanical AC service, which is outside our scope. We will advise after inspection.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book AC Cleaning in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book car AC cleaning and sanitisation. Can you share details?',
  },
};

export function CarAcCleaningPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
