import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Car Detailing on Nagar Road, Pune | Ceramic Coating & PPF | Carmica',
    description:
      'Car detailing for Nagar Road corridor residents — Kharadi, Wadgaon Sheri, Viman Nagar, Wagholi. Ceramic coating, graphene, PPF, interior cleaning. Book Carmica today.',
    canonical: '/car-detailing-nagar-road-pune',
  },
  hero: {
    eyebrow: 'Area — Nagar Road, Pune',
    h1: 'Car Detailing on Nagar Road, Pune',
    intro:
      "The Pune-Ahmednagar Road — commonly called Nagar Road — is one of the most demanding daily commute routes for car paint in east Pune. Heavy trucks, constant construction, and stone chip exposure from highway-grade vehicle traffic make proper paint protection a practical necessity for anyone driving this corridor daily.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Nagar Road Is Hard on Car Paint',
      paragraphs: [
        "Nagar Road carries a mix of IT commuter traffic, heavy goods vehicles, buses, and construction vehicles serving the rapidly developing Kharadi-Wagholi belt. That heavy vehicle mix creates two specific paint threats: stone chip exposure from large tyres throwing up road debris, and construction dust that settles on parked and moving cars throughout the day.",
        "IT professionals working at Zensar, WNS, Infosys (Kharadi), and the many mid-size tech offices along the Nagar Road corridor drive this route every working day. A car commuting Nagar Road daily for 2 years without paint protection will accumulate chip damage on the front bonnet and bumper that requires expensive touch-up or refinishing.",
        "Residents in Kharadi, Wadgaon Sheri, Viman Nagar, and Wagholi who park outdoors face the additional problem of construction dust — fine silica particles that bond to paint and cause micro-scratches when dry-wiped. Combined with hard water from apartment tanks, the result is paint that looks noticeably dull and swirled within 12–18 months of daily exposure.",
      ],
    },
    {
      type: 'body',
      heading: 'Our Services for Nagar Road Residents',
      paragraphs: [
        "Graphene Ceramic Coating (Signature Black): Our most recommended service for daily Nagar Road drivers. Graphene's anti-static properties reduce dust attraction significantly, its superior hardness resists fine scratches from dust abrasion, and its water spot resistance handles hard water better than standard ceramic. Rated 5–7 years. From ₹12,999.",
        "PPF on Front End: For anyone driving Nagar Road daily, front PPF on the bonnet, bumper, and fenders is a strong recommendation. PPF absorbs stone chip impact physically — the only product that actually prevents chips from reaching paint. Partial front PPF from ₹9,999.",
        "PPF + Graphene Combination (Platinum): Front PPF for stone chip protection combined with graphene coating on the full car for dust, water, and UV protection. The complete solution for a premium daily driver on Nagar Road. From ₹22,999.",
        "Paint Correction: If your paint already shows swirl marks, chip marks, or water spot etching from months or years of Nagar Road commuting, paint correction restores the surface before coating. We use a glossmeter to measure and confirm gloss improvement.",
        "Interior Deep Clean: Dust entry through AC vents and door seals is a real problem for Nagar Road drivers. Our interior steam clean removes dust embedded in seat fabric, dashboard crevices, and carpet fibres. From ₹2,499.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: "Which coating is best for daily Nagar Road commuters?",
          a: "Graphene coating is our first recommendation for daily Nagar Road commuters. Its anti-static surface repels construction dust better than standard ceramic, its superior hardness resists the fine scratches from dust abrasion that accumulate on this route, and its water spot resistance handles hard water from apartment tanks in Kharadi and Wagholi. For cars above ₹20 lakh, we recommend adding front PPF for stone chip protection on top of the graphene coating.",
        },
        {
          q: "Should I get front PPF if I drive Nagar Road every day?",
          a: "Yes — particularly for cars above ₹15 lakh or if you drive on the outer lanes of Nagar Road where heavy truck traffic is constant. Front bonnet and bumper PPF directly absorbs stone chip impact before it reaches the paint. Without PPF, even a graphene coating will not prevent chips from heavy road debris. The combination of front PPF and graphene coating on the full car is the most comprehensive protection for this route.",
        },
        {
          q: "Which areas near Nagar Road do you serve?",
          a: "We serve residents across the full Nagar Road corridor — Viman Nagar, Wadgaon Sheri, Kharadi, Wagholi, Lonikand, and surrounding areas. Our studio is located in east Pune, making it convenient for customers from across this belt. Drop off in the morning and collect in the evening.",
        },
        {
          q: "My car already has chips on the bonnet from highway driving. What can you do?",
          a: "For existing stone chips, we offer chip touch-up as part of paint correction preparation. Small chips are filled with matching paint and blended before coating or PPF application. PPF applied after chip repair protects the repaired areas and prevents new chips from forming. We assess the condition of your paint before recommending the right service.",
        },
        {
          q: "How long does the full detailing service take?",
          a: "A graphene coating application including preparation typically takes 1.5–2 working days. PPF installation adds another half day depending on the coverage area. We recommend dropping your car off for an overnight service so you can collect it the following evening with everything done. We will send you photos during the process.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Detailing — Nagar Road, Pune',
    whatsappMessage:
      "Hi Carmica, I live near Nagar Road and want to book a detailing or coating service. Can you advise on the right package for my car?",
  },
};

export function CarDetailingNagarRoadPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
