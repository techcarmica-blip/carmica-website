import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'PPF & Car Detailing in Kalyani Nagar, Pune | Carmica Auto Detail',
    description:
      "PPF installation, graphene coating, and premium car detailing in Kalyani Nagar, Pune. Specialist for luxury vehicles. Book Carmica Auto Detail today.",
    canonical: '/ppf-detailing-kalyani-nagar-pune',
  },
  hero: {
    eyebrow: 'Kalyani Nagar — Pune',
    h1: 'PPF & Car Detailing in Kalyani Nagar, Pune',
    intro:
      "Kalyani Nagar is one of Pune's most premium residential addresses — a neighbourhood where Range Rovers, BMWs, Audis, and Fortuners are a common sight in society car parks. The cars here are among the highest-value in the city, and their owners understand that a paint repair on a luxury vehicle is not a trivial expense. Carmica Auto Detail provides the professional-grade PPF, graphene coating, and paint correction that Kalyani Nagar car owners expect.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Kalyani Nagar Cars Need Professional Paint Protection',
      paragraphs: [
        "Kalyani Nagar residents on and near Nagar Road face some of the highest stone chip risk in Pune. The daily commute from Kalyani Nagar to Kharadi, Viman Nagar, or the central Pune business district involves roads with significant truck and bus movement that generates consistent road debris. On a ₹30–60 lakh car, a paint repair bill from stone chip damage can run from ₹15,000 to ₹50,000 depending on the panel. Front PPF eliminates this risk entirely.",
        "The premium residential societies in Kalyani Nagar have shared basement car parks that create specific paint hazards — overhead concrete drips, tight turning radii that cause contact scuffs, and shared washers using rough equipment. Cars parked in these facilities pick up micro-scratches and mineral deposits over time that progressively dull what was once a deep, glossy finish.",
        "Kalyani Nagar car owners are typically discerning buyers who research their purchases carefully. The same standard of diligence applies to how they maintain their vehicles. We see a high proportion of Kalyani Nagar customers choosing our PPF + graphene combination or our Platinum package — the complete exterior and interior protection solution for cars where appearance and resale value matter.",
      ],
    },
    {
      type: 'body',
      heading: 'Paint Protection Challenges in Kalyani Nagar',
      paragraphs: [
        "Despite the upscale character of Kalyani Nagar, society car washers operating in most complexes use the same basic technique as anywhere else in Pune — a rough sponge, strong soap, and a quick wipe-down. On a ₹50 lakh BMW, this creates swirl marks visible in any direct light source. We regularly see new-car customers from Kalyani Nagar who have allowed their society washer to operate on their car for 6–12 months and now need a paint correction before coating.",
        "The Koregaon Park and Kalyani Nagar belt also sees significant valet parking at restaurants, hotels, and events. Valet parking is another significant source of parking lot scuffs, key scratches, and door dings. While PPF cannot prevent all contact damage, it does protect paint surfaces from the minor abrasions and scuffs that are inevitable with frequent valet use.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Kalyani Nagar Customers',
      headers: ['Service', 'Starting Price'],
      rows: [
        ['PPF installation', 'From ₹9,999'],
        ['Graphene coating', 'From ₹9,999'],
        ['PPF + Graphene combined', 'From ₹16,999'],
        ['Ceramic coating', 'From ₹4,999'],
        ['Deep interior clean', 'From ₹2,999'],
        ['Gold package', '₹9,999'],
        ['Platinum package', '₹24,999'],
      ],
    },
    {
      type: 'body',
      heading: 'Getting to Our Studio from Kalyani Nagar',
      paragraphs: [
        "Our studio is approximately 10–15 minutes from Kalyani Nagar via the Mundhwa road to Kharadi. We recommend dropping your car in the morning — for coating and PPF jobs, an overnight stay gives us the time to do the job properly without rushing. We do not offer doorstep coating or PPF; these services require the controlled environment of our studio for a professional result. Doorstep foam wash service is available for Kalyani Nagar residents for regular maintenance.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'What is the difference between PPF and ceramic coating for luxury cars?',
          a: 'PPF is a thick physical film that absorbs stone chip impacts, scratches, and road debris. Ceramic coating is a chemical bond that provides UV protection, hydrophobic self-cleaning, and gloss enhancement. For luxury vehicles in Kalyani Nagar, combining both is the ideal solution — PPF on the front end for physical protection, ceramic or graphene coating on the full car for gloss and UV resistance.',
        },
        {
          q: 'How long does PPF installation take?',
          a: 'A full front PPF installation on a standard sedan or SUV typically takes 1–2 days. Full-car PPF takes 2–3 days. We recommend dropping your car in the morning and collecting the following day after the film has properly settled.',
        },
        {
          q: 'Do you offer custom PPF quotes for luxury cars like BMW and Range Rover?',
          a: 'Yes. For luxury vehicles, we provide a detailed quote based on the specific panels you want covered and the PPF product chosen. Send us photos of your car on WhatsApp and we will give you a clear estimate before you visit.',
        },
        {
          q: 'My new car has swirl marks from the society washer. Can you fix them before coating?',
          a: 'Yes. Paint correction is included in our Gold and Platinum packages, and is available as a standalone service. We use machine polishers to remove swirl marks, minor scratches, and surface haze before applying any coating.',
        },
        {
          q: 'Is graphene coating worth the premium over standard ceramic?',
          a: "For Kalyani Nagar's conditions, yes. Graphene coating is harder, more hydrophobic, and significantly better at resisting water spots than standard ceramic. For a premium car driven daily in Pune, the extra durability and gloss depth make it the right choice.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your PPF & Detailing in Kalyani Nagar',
    whatsappMessage:
      'Hi Carmica, I am from Kalyani Nagar and want to book PPF or graphene coating. Can you share details?',
  },
};

export function PpfDetailingKalyaniNagarPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
