import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Ghorpadi, Pune | Ceramic Coating Near Cantonment | Carmica',
    description:
      'Car detailing in Ghorpadi, Pune. Near Pune Cantonment. Ceramic coating, graphene coating, PPF, and foam wash for defence and civilian residents. Book Carmica today.',
    canonical: '/car-detailing-ghorpadi-pune',
  },
  hero: {
    eyebrow: 'Ghorpadi — Pune',
    h1: 'Car Detailing in Ghorpadi, Pune',
    intro:
      "Ghorpadi is a cantonment-adjacent area in central Pune — a stable, established neighbourhood with a significant presence of defence personnel, government officials, and long-term civilian residents. Its proximity to the Pune-Solapur highway corridor and central Pune makes it a daily commute area with moderate-to-high paint exposure risk. Carmica Auto Detail provides ceramic coating, graphene coating, PPF, paint correction, deep interior cleaning, and foam wash for Ghorpadi residents.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Ghorpadi Cars Need Professional Detailing',
      paragraphs: [
        "Ghorpadi residents commuting towards the east Pune IT corridor or into central Pune regularly use the Pune-Solapur highway approach roads. These roads carry heavy commercial vehicle traffic — trucks and buses that generate significant stone chips and road debris. The bonnet, bumper, and lower fenders of cars taking this route are the most exposed panels, and they show chip damage fastest without proper protection.",
        "Cantonment areas in Pune have a culture of vehicle maintenance that often includes regular washing. However, the washing methods used — bucket and cloth in many cases, or automated rollers at petrol stations — are among the most damaging to clear coat. Cantonment personnel are often surprised to learn that their diligently washed car has significantly more swirl marks than a car washed less frequently with proper technique.",
        "The residential character of Ghorpadi means many cars are parked in open areas for extended periods. Government and defence residential colonies typically have open surface parking where cars are exposed to UV, bird droppings from large trees, and the general dust accumulation of a central Pune environment. All three are addressed directly by ceramic coating.",
      ],
    },
    {
      type: 'body',
      heading: 'Common Paint Damage in Ghorpadi',
      paragraphs: [
        "The Pune-Solapur highway is one of the highest-risk roads in Pune for front-end paint damage. Ghorpadi residents who commute on this route will see noticeable chip accumulation on the bonnet and front bumper within 12–18 months. PPF on the front end is the most cost-effective response — it absorbs the chips in a replaceable film and can be removed or replaced after 5–7 years without touching the factory paint underneath.",
        "Large trees in Ghorpadi's cantonment and residential areas create bird dropping exposure that is disproportionately high compared to open areas. Bird dropping acid etches into unprotected paint within hours under summer sun, creating permanent marks that require polishing to remove. Ceramic coating provides a sealed surface that slows this etch rate and makes dropping residue much easier to wipe off before damage can occur.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Ghorpadi Customers',
      headers: ['Service', 'Starting Price'],
      rows: [
        ['Foam wash', 'From ₹999'],
        ['Silver package', '₹499'],
        ['Ceramic coating', 'From ₹4,999'],
        ['Deep interior clean', 'From ₹2,999'],
        ['Graphene coating', 'From ₹9,999'],
        ['PPF installation', 'From ₹9,999'],
        ['Gold package', '₹9,999'],
        ['Platinum package', '₹24,999'],
      ],
    },
    {
      type: 'body',
      heading: 'Getting to Our Studio from Ghorpadi',
      paragraphs: [
        "Our studio is in east Pune, accessible from Ghorpadi via the Kalyani Nagar bridge or through Mundhwa — approximately 20–25 minutes in normal traffic. We offer doorstep foam wash service for Ghorpadi residents for regular maintenance. For ceramic coating, PPF, and correction work, visit our studio. WhatsApp us to confirm an appointment and get exact directions.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you serve Ghorpadi for car detailing?',
          a: 'Yes — Ghorpadi customers are welcome at our studio. We also offer doorstep foam wash service in the area for regular maintenance. WhatsApp us to check availability.',
        },
        {
          q: 'Is ceramic coating recommended for cars driven on the Pune-Solapur highway?',
          a: "Ceramic coating, combined with front PPF, is the ideal solution for highway commuters from Ghorpadi. Ceramic coating handles UV, contamination, and minor abrasion. PPF directly absorbs the stone chip impact on the bonnet and bumper that highway driving generates.",
        },
        {
          q: 'What should defence personnel know about professional car detailing?',
          a: "Defence personnel often maintain their vehicles carefully but use wash methods that cause swirl marks over time. Professional foam wash and ceramic coating is a one-time investment that makes maintenance easier, protects the paint properly, and keeps the vehicle looking well-maintained with minimal ongoing effort.",
        },
        {
          q: 'My car has bird dropping marks that left marks on the paint. Can they be removed?',
          a: 'Yes. Bird dropping etching that has affected the clear coat can be polished out with machine correction in most cases. For severe etching, wet sanding may be needed. After correction, we recommend coating to prevent the issue from recurring at the same rate.',
        },
        {
          q: 'How long does a professional ceramic coating last?',
          a: 'A professionally applied ceramic coating lasts 2–3 years with proper care — avoiding brush car washes, using pH-neutral shampoo, and doing a proper foam wash every 3–4 weeks. With these habits, the coating maintains its hydrophobic and protective properties throughout its service life.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Ghorpadi',
    whatsappMessage:
      'Hi Carmica, I am from Ghorpadi and want to book a detailing service. Can you help?',
  },
};

export function CarDetailingGhorpadiPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
