import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Deep Interior Car Cleaning in Pune | Steam & Shampoo | Carmica',
    description:
      'Professional deep interior car cleaning in Pune. Hot-water extraction, seat shampooing, steam cleaning, AC sanitisation, ozone odour removal. Full cabin restoration. Book Carmica.',
    canonical: '/deep-interior-car-cleaning-pune',
  },
  hero: {
    eyebrow: 'Interior Detailing — Pune',
    h1: 'Deep Interior Car Cleaning in Pune — Full Cabin Restoration',
    intro:
      "The outside of your car gets all the attention — but it's the inside where you actually spend your time. At Carmica Auto Detail, our deep interior cleaning service transforms even the most neglected cabins into a fresh, sanitised, showroom-clean space.",
  },
  sections: [
    {
      type: 'body',
      heading: "What Exactly Happens During a Deep Interior Clean",
      paragraphs: [
        "We start by removing all floor mats, seat covers, and loose items, then vacuum every surface — seats, carpets, boot, and gaps between panels — with a high-power commercial wet-dry vacuum. This removes the first layer of loose debris before any wet work begins.",
        "Fabric seats are shampooed using a hot-water extractor. This machine injects a heated cleaning solution deep into the fabric under pressure, then immediately extracts it along with dissolved dirt, dust mites, allergens, and embedded grime. It's the same technology used in professional carpet cleaning — far beyond what a spray-and-wipe approach can achieve. Leather seats are treated with a pH-safe leather cleaner, then conditioned with a leather cream to restore suppleness and protect against Pune's summer heat cracking the hide.",
        "Floor carpets are removed, beaten, and individually shampooed with the hot-water extractor. The carpet base — where most of the hidden dirt lives — is fully extracted. Dashboard panels, door cards, and console surfaces are cleaned with material-appropriate cleaners: a plastic-safe cleaner for hard trims, a fabric cleaner for soft-touch panels, and a dedicated leather product for leather sections. Every surface gets a UV-protective dressing to prevent fading and cracking.",
        "The roof lining is cleaned by hand using a low-moisture foam method. Saturating a headliner causes it to sag — a common problem with poor-quality interior cleans. We work panel by panel with barely-damp microfibre cloths and an upholstery cleaner to lift stains without soaking the backing. The boot area receives a full vacuum, surface wipe, and carpet extraction. All interior glass — windscreen, side windows, rear glass — is cleaned streak-free with a dedicated glass cleaner.",
        "Air vents are cleaned individually with detailing brushes sized for each slat. The AC evaporator system is treated with an antibacterial foam injected through the vents, which coats and sanitises the evaporator fins where mould and bacteria breed. An ozone treatment is used for cars with persistent musty smells — ozone neutralises odour-causing bacteria at a molecular level rather than masking them.",
      ],
    },
    {
      type: 'body',
      heading: 'How Long Does It Take?',
      paragraphs: [
        "A thorough deep interior clean takes 4–8 hours depending on the size of the car and the condition of the cabin. A Hyundai City or Maruti Grand Vitara in reasonable condition typically takes around 4–5 hours. An older Fortuner or Innova with years of embedded stains can take 7–8 hours. We recommend leaving the car with us for a full day.",
        "Seats and carpets dry within 2–4 hours after extraction, faster in Pune's summer heat. We use industrial air movers to speed drying and ensure the car is completely dry before handover — wet carpets left overnight become a mould risk.",
      ],
    },
    {
      type: 'body',
      heading: 'Deep Clean vs Regular Vacuum — The Difference',
      paragraphs: [
        "A regular vacuum removes surface dust and crumbs. A deep interior clean removes what you cannot see: dust mite colonies in seat fabric, mould spores in carpet fibres, bacteria on the AC evaporator, body oils soaked into leather, and food residues embedded below the surface layer. After a deep clean, the car smells completely different — not perfumed, just genuinely clean.",
        "Most car owners vacuum their car occasionally and wipe the dashboard. But fabric seats can harbour years of sweat, food particles, and skin cells. Pune's monsoon humidity between June and September encourages mould growth in carpet fibres if spills are not extracted properly. Leather that is not conditioned annually cracks within two to three years in the heat. A deep clean addresses all of this in a single session.",
      ],
    },
    {
      type: 'body',
      heading: 'How Often Should You Book?',
      paragraphs: [
        "For most cars, once or twice a year is sufficient. If you have children, pets, or regularly eat inside the car, every four to six months is better. After the monsoon season — October or November — is an excellent time to deep clean and remove any mould or damp that accumulated during the rains. Before selling a car is another natural trigger.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How long does a deep interior clean take?',
          a: 'Typically 4–8 hours depending on car size and cabin condition. We recommend dropping the car off for a full day.',
        },
        {
          q: 'How long until the car is dry after shampooing?',
          a: 'Seats and carpets are generally dry within 2–4 hours after extraction, faster in summer. We use industrial air movers to speed drying and ensure the car is fully dry before handover.',
        },
        {
          q: 'Can you clean leather seats without damaging them?',
          a: 'Yes — we use dedicated pH-safe leather cleaners and avoid harsh solvents. We then condition the leather with a leather cream to restore moisture and prevent cracking.',
        },
        {
          q: 'How often should I get a deep interior clean?',
          a: 'Once or twice a year for most cars. More frequently if you have children, pets, or eat inside the car regularly. Post-monsoon cleaning (October–November) is highly recommended for Pune cars.',
        },
        {
          q: "What's the difference between steam cleaning and shampooing?",
          a: 'Shampooing with a hot-water extractor injects heated cleaning solution and immediately extracts it — best for fabric seats and carpets. Steam cleaning uses dry steam to sanitise hard surfaces, AC vents, and leather without saturating them. We use both methods where appropriate.',
        },
        {
          q: 'Do you remove stubborn stains like ink, coffee, or blood?',
          a: 'We use specialist stain removers for most common stains. Ink, coffee, and food stains respond well. Very old, set stains may be lightened but not always fully removed — we will tell you honestly after inspection.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Deep Interior Clean in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book a deep interior car cleaning. Can you share details and availability?',
  },
};

export function DeepInteriorCarCleaningPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
