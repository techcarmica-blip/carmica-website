import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Odour Removal in Pune | Ozone Treatment | Carmica Auto Detail',
    description:
      "Eliminate car odours permanently with ozone treatment in Pune — not masking. Cigarette smoke, mildew, food, pet smell. From ₹499. Book Carmica Auto Detail today.",
    canonical: '/car-odour-removal-pune',
  },
  hero: {
    eyebrow: 'Odour Removal — Pune',
    h1: 'Car Odour Removal in Pune — Eliminate Persistent Smells',
    intro:
      "Some car smells can't be fixed with an air freshener. Cigarette smoke, pet odour, mildew from monsoon moisture, and old food spills penetrate deep into fabric fibres and HVAC systems. They come back every time the car warms up — until the source is physically removed and the bacteria causing them are destroyed.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Air Fresheners Never Work for Serious Odours',
      paragraphs: [
        "Air fresheners mask smells temporarily by overwhelming your nose with a stronger scent. The moment the freshener fades — usually within a day or two — the original odour returns. This is because the source of the smell is still present: bacteria colonies in the seat fabric, mould in the carpet, smoke residue on every surface in the cabin, or food decomposition in hard-to-reach areas.",
        "The only way to permanently eliminate a serious car odour is to physically remove the source (deep cleaning) and then destroy any remaining odour-causing bacteria at a molecular level. Ozone treatment does exactly that.",
      ],
    },
    {
      type: 'body',
      heading: 'The Science of Ozone Treatment',
      paragraphs: [
        "Ozone (O₃) is an unstable oxygen molecule with a third oxygen atom that breaks away easily and reacts with almost anything it contacts. When ozone reacts with organic compounds — bacterial cell walls, mould spores, smoke residue molecules, pet dander proteins, food decomposition compounds — it oxidises them completely. The odour-causing compound is destroyed at a molecular level, not masked.",
        "After the reaction, ozone breaks down into regular oxygen (O₂). There is no chemical residue left behind. The cabin smells completely neutral — not like a perfume, not like a chemical, just clean air. This is why hospitals, hotels, and professional cleaning services use ozone machines for deep sanitisation.",
      ],
    },
    {
      type: 'body',
      heading: 'The Four Most Common Odour Sources in Pune Cars',
      paragraphs: [
        "Food and beverage spills: Spilled chai, coffee, food crumbs, or takeaway containers that were not fully cleaned can ferment inside seat cushions, under mats, and in seat track gaps. The odour intensifies in summer heat.",
        "Cigarette smoke: Smoke molecules are oily and sticky — they coat every soft surface in the cabin including the headliner, seat fabric, carpet, and HVAC ducting. This is the most persistent odour type and requires ozone treatment plus deep interior cleaning for complete removal.",
        "Monsoon water seepage: Cars in Pune commonly develop water ingress at the windshield seal, door rubbers, or boot seal during heavy monsoon rains. Water that seeps into carpet and seat foam without being extracted quickly leads to mould growth within 48–72 hours in Pune's humidity. Mould smell cannot be removed by surface cleaning alone.",
        "AC evaporator bacteria: The car's HVAC evaporator develops mould and bacterial colonies over the monsoon season. These bacteria are blown into the cabin every time the AC runs, creating a persistent musty smell that is unrelated to the interior surfaces. This requires AC-specific ozone treatment or antibacterial foam treatment.",
      ],
    },
    {
      type: 'steps',
      heading: 'Our Odour Elimination Process',
      steps: [
        {
          number: 1,
          title: 'Source identification',
          body: 'We identify the primary odour source — whether it is in the fabric, carpet, AC system, or a structural issue. Different sources require different treatment approaches.',
        },
        {
          number: 2,
          title: 'Deep clean first',
          body: 'Physical removal of the odour source is always the first step. We vacuum, extract, and shampoo the affected surfaces to remove as much of the organic material as possible before ozone treatment.',
        },
        {
          number: 3,
          title: 'Ozone generator placement',
          body: 'An ozone generator is placed inside the closed vehicle. AC is set to recirculation mode so ozone is pulled through the HVAC system as well as filling the cabin.',
        },
        {
          number: 4,
          title: 'Ozone treatment cycle',
          body: 'Ozone is generated and circulated for 30–90 minutes depending on the severity of the odour. Severe smoke or mould cases may need two cycles.',
        },
        {
          number: 5,
          title: 'Ventilation and handover',
          body: "The car is ventilated for 30 minutes after treatment. Ozone breaks down into oxygen rapidly, so there is no residual chemical smell. The car is checked before handover.",
        },
      ],
    },
    {
      type: 'table',
      heading: 'Odour Removal Pricing',
      headers: ['Service', 'Best For', 'Price'],
      rows: [
        ['Ozone treatment only', 'Mild smells, AC bacteria', 'From ₹499'],
        ['Ozone + interior vacuum', 'General mustiness, light food odour', 'From ₹1,499'],
        ['Ozone + deep interior clean', 'Smoke, mould, serious food smell, pet odour', 'From ₹3,999'],
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is ozone treatment safe for car interiors?',
          a: "Yes — the car is unoccupied during treatment and ventilated before handover. Ozone at high concentration is harmful to breathe, which is why we ensure no one is in the vehicle during treatment. After ventilation, the ozone has fully broken down into regular oxygen.",
        },
        {
          q: 'Will ozone treatment completely remove cigarette smoke smell?',
          a: "Ozone is very effective on cigarette smoke. For severe long-term smoking, we recommend combining ozone treatment with a full deep interior clean — physically removing the smoke-coated fabric and surfaces before the ozone treatment gives the best result.",
        },
        {
          q: 'How long does ozone treatment take?',
          a: "The ozone generation cycle takes 30–90 minutes depending on severity. Including prep and ventilation, allow 2–3 hours for the full service.",
        },
        {
          q: 'Can ozone remove the smell of flooded or water-damaged interiors?',
          a: "Ozone can kill the mould causing the smell. However, if the foam in the seats or the carpet backing is still saturated with moisture, the mould will return. We recommend a full deep interior clean with hot-water extraction to dry the affected materials before ozone treatment.",
        },
        {
          q: 'Is one ozone treatment enough for severe odours?',
          a: "For mild to moderate odours, yes. For severe cigarette smoke, chronic pet smell, or long-term mould, a second treatment 48 hours after the first is sometimes needed. We will advise after the initial treatment.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Odour Removal in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book car odour removal (ozone treatment). Can you share details?',
  },
};

export function CarOdourRemovalPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
