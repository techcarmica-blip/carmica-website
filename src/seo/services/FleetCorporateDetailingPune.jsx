import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Fleet & Corporate Car Detailing Pune | Volume Pricing + GST | Carmica',
    description:
      "Fleet and corporate car detailing contracts in Pune. IT parks, cab fleets, delivery companies. Monthly maintenance, volume pricing, GST invoicing. Serving east Pune. Call Carmica.",
    canonical: '/fleet-corporate-detailing-pune',
  },
  hero: {
    eyebrow: 'Fleet Detailing — Pune',
    h1: 'Fleet & Corporate Car Detailing in Pune — Volume Contracts Available',
    intro:
      "Your company vehicles are a visible extension of your brand. Clean, well-maintained fleet cars create a professional impression for clients, employees, and partners. Carmica Auto Detail offers dedicated fleet detailing contracts to businesses across east Pune's IT and commercial districts.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Which Pune Businesses Use Fleet Detailing',
      paragraphs: [
        "IT companies and tech parks in Kharadi (World Trade Centre, EON IT Park), Hadapsar (Magarpatta City, SP Infocity), and Viman Nagar (Shivaji Nagar, Lunkad Sky Lounge area) operate fleets of executive cars for senior management, client pickups, and inter-campus transfers. These cars need to be in presentable condition at all times — a dirty car picking up a client or carrying your senior management makes the wrong impression.",
        "Cab aggregator operators and chauffeur companies running premium cabs — Ola Prime, Uber Black, or private corporate cab contracts — need regular interior cleaning and exterior maintenance for their driver-partner vehicles. Interior sanitisation, odour removal, and regular foam washes keep cars in the condition their premium service promises.",
        "Corporate car rental companies and self-drive rental operators need cars cleaned between rentals, with interior sanitisation as a baseline standard. Delivery companies operating white-label logistics for ecommerce or food delivery have utility vehicles and bikes that need periodic exterior cleaning for brand presentation.",
        "Car dealers needing pre-delivery inspection (PDI) cleaning, bulk used-car preparation, or trade-in vehicle valeting also work with us on volume arrangements.",
      ],
    },
    {
      type: 'body',
      heading: 'Fleet Detailing Services Available',
      paragraphs: [
        "Regular exterior foam wash and interior clean — weekly, fortnightly, or monthly schedules available. Interior sanitisation and ozone treatment for cab and rental fleets where hygiene standards matter for passengers. Ceramic coating for the entire fleet — a one-time investment that makes every subsequent wash faster, reduces ongoing maintenance time, and keeps cars looking newer longer. Pre-sale preparation for fleet vehicle disposal — bulk preparation for Cars24, Mahindra First Choice, or private sale listings. Underbody rust protection for delivery and logistics vehicles exposed to heavy monsoon conditions.",
      ],
    },
    {
      type: 'body',
      heading: 'Commercial Advantages of Working with Carmica',
      paragraphs: [
        "Volume pricing: per-car rates reduce as fleet size increases. We structure contracts that make per-vehicle detailing cost predictable and budget-friendly. GST invoices are provided for all services — input tax credit eligible for registered businesses.",
        "Flexible scheduling: we work around your operations schedule. Early morning, evenings, or weekend batches are available to avoid disrupting vehicle availability during business hours. We can handle 10–30 cars in a batch with advance scheduling.",
        "Dedicated contact: corporate fleet accounts get a single WhatsApp contact point for all booking, billing, and service queries — no need to call a general line or deal with different staff each time.",
      ],
    },
    {
      type: 'table',
      heading: 'Fleet Package Overview',
      headers: ['Service', 'Frequency', 'Best For'],
      rows: [
        ['Exterior foam wash + interior vacuum', 'Weekly / fortnightly', 'Cab fleets, executive cars'],
        ['Full interior sanitisation + ozone', 'Monthly', 'Cab aggregators, rental cars'],
        ['Ceramic coating (one-time)', 'Annual contract', 'IT company fleets, premium cabs'],
        ['Pre-sale preparation', 'Per vehicle at disposal', 'Fleet turnover at 2–3 year mark'],
        ['Underbody rust protection', 'Annual (pre-monsoon)', 'Delivery vans, logistics vehicles'],
      ],
    },
    {
      type: 'body',
      heading: 'Minimum Fleet Size and Pricing',
      paragraphs: [
        "Fleet contracts are available from 5 vehicles upward. Per-car pricing for regular maintenance washes starts from ₹1,499 per vehicle for fleets of 10 or more cars. Larger fleets (30+ vehicles) are quoted on a custom contract basis. All contracts include GST invoices and a monthly service report for your procurement or admin team.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you provide GST invoices for all fleet services?',
          a: 'Yes — all services are invoiced with GST. We can structure monthly consolidated invoices for your accounts team rather than per-visit billing if that works better for your procurement process.',
        },
        {
          q: 'Can you service our fleet at our office location in Kharadi or Hadapsar?',
          a: 'Yes — for regular wash and interior cleaning, we can operate at your parking facility with our own equipment including water supply. For coating and paint correction services, vehicles need to come to our studio.',
        },
        {
          q: 'We have 50 vehicles. Can you handle that volume?',
          a: 'We can schedule batches of 10–15 vehicles per day with advance notice. For large fleets (30+ cars), we work out a rolling schedule spread across the month. Contact us to discuss capacity and timeline.',
        },
        {
          q: 'Do you offer ceramic coating for entire fleets?',
          a: "Yes — and we offer a volume discount for fleet ceramic coating. A coated fleet is significantly easier and faster to wash, which reduces ongoing maintenance costs over the 2–3 year coating life.",
        },
        {
          q: 'Can we get a trial service for 3–5 cars before committing to a contract?',
          a: 'Absolutely. We encourage a trial batch before a formal contract. WhatsApp us with your vehicle count, type, and what service you need — we will plan a trial session.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Contact Us for a Fleet Quote',
    whatsappMessage:
      'Hi Carmica, I want to discuss fleet detailing for our company vehicles. Can you share pricing and details?',
  },
};

export function FleetCorporateDetailingPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
