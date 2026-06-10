import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing in Amanora Park Town, Pune | Ceramic Coating | Carmica',
    description:
      'Car detailing and ceramic coating in Amanora Park Town, Hadapsar, Pune. Protection against basement parking damage and hard water. Doorstep foam wash available. Book Carmica today.',
    canonical: '/car-detailing-amanora-pune',
  },
  hero: {
    eyebrow: 'Amanora Park Town — Pune',
    h1: 'Car Detailing in Amanora Park Town, Pune',
    intro:
      "Amanora Park Town is one of Pune's flagship integrated townships — a self-sufficient community in Hadapsar with premium residential towers, Amanora Mall, schools, and a strong community of high-income families and IT professionals. The cars here reflect that character — a high proportion of premium SUVs and sedans driven by owners who want them maintained to a standard that matches the neighbourhood. Carmica Auto Detail serves Amanora residents with ceramic coating, graphene coating, PPF, paint correction, deep interior clean, and doorstep foam wash.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Amanora Cars Need Professional Detailing',
      paragraphs: [
        "Amanora's premium apartment towers have basement car parks that create specific paint challenges. Like all basement parking in Pune, these facilities have limited ventilation that creates persistent humidity — a condition that promotes oxidation on metal trims and mould growth on rubber seals and felt gaskets. Overhead concrete structures drip mineral-heavy moisture onto cars parked below. These are not dramatic paint events; they are slow, cumulative damage that is easily prevented with ceramic coating.",
        "The township's shared car wash facilities — used by hundreds of residents every morning — are a major source of swirl mark damage. These services use rotating brushes and shared sponges that cross-contaminate abrasive particles between vehicles. After one year of regular use, most Amanora cars have visible swirl marks under direct light. Many residents notice this but attribute it to age rather than wash method. Paint correction followed by coating reverses this damage and prevents it from recurring.",
        "Amanora residents commuting to Hadapsar, the Solapur Road IT corridor, or east Pune face highway driving with significant stone chip exposure. Residents with daily highway commutes who are parking in open lots on weekends face a combination of highway chip damage plus UV exposure — a combination that the PPF + graphene package addresses comprehensively.",
      ],
    },
    {
      type: 'body',
      heading: 'Township-Specific Detailing Problems',
      paragraphs: [
        "Amanora's hard water supply is among the most mineral-heavy in the Hadapsar zone. Cars washed in the morning and parked in the sun without thorough drying develop chalky white spots on the bonnet, roof, and glass. Over months, these deposits etch into clear coat and create a roughness that is clearly felt when you run a hand over the paint. This is the most common first-time customer complaint we receive from Amanora residents.",
        "Township parking density also creates a scuff and ding risk from tight turning radii and close parking bays. While no coating can prevent all contact damage, PPF on the doors and side panels significantly reduces the visual impact of minor scrapes from adjacent car doors and shopping trolleys near the Amanora Mall parking areas.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Amanora Customers',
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
      heading: 'Getting to Our Studio from Amanora',
      paragraphs: [
        "Our studio is in east Pune, approximately 20–25 minutes from Amanora Park Town via the Magarpatta Road towards Kharadi. Our doorstep foam wash service covers Amanora directly — a convenient option for regular maintenance that is safer for your paint than the township car wash facility. For ceramic coating, graphene coating, PPF installation, and paint correction, we do the work at our studio. WhatsApp us to book and we will send you the exact location.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Why is ceramic coating important for cars parked in Amanora basement car parks?',
          a: "Basement parking in Amanora creates mineral drip exposure, persistent humidity, and limited airflow. Ceramic coating's hard hydrophobic layer repels moisture, prevents mineral deposits from bonding, and protects rubber seals from mould formation. It is the single best protection for long-term basement-parked vehicles.",
        },
        {
          q: 'Do you offer doorstep service in Amanora Park Town?',
          a: 'Yes. Our doorstep foam wash service covers Amanora Park Town. For ceramic coating, graphene coating, and PPF installation, we do the work at our studio for the best quality result.',
        },
        {
          q: 'How long will ceramic coating protect my car in Amanora?',
          a: 'A professionally applied ceramic coating lasts 2–3 years with proper maintenance. Avoid brush car washes, use pH-neutral shampoo, and schedule a maintenance foam wash every 3–4 weeks. With these habits, the coating maintains its hydrophobic properties throughout its service life.',
        },
        {
          q: 'My car has chalky water spots that will not wash off. Can they be removed?',
          a: 'Yes. Mineral deposit etching requires a clay decontamination treatment and machine polishing to remove. We include this in the prep work before any coating application. After correction and coating, the hydrophobic surface prevents new deposits from forming at the same rate.',
        },
        {
          q: 'Is the Gold or Platinum package better for an Amanora customer?',
          a: "For newer cars or cars with light paint damage, the Gold package (ceramic coating, polish, interior) is excellent value. The Platinum package is the right choice for cars with significant swirl marks, older paint needing correction, or customers who want graphene coating and a more thorough interior deep clean with steam.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Car Detailing in Amanora',
    whatsappMessage:
      'Hi Carmica, I am from Amanora Park Town and want to book a detailing or coating service. Can you help?',
  },
};

export function CarDetailingAmanoraPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
