import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Pre-Sale Car Detailing in Pune | Maximise Resale Value | Carmica',
    description:
      "Selling your car in Pune? Professional pre-sale detailing adds ₹15,000–30,000 to your resale price. Paint correction, interior clean, engine bay. From ₹3,999. Book Carmica.",
    canonical: '/pre-sale-car-detailing-pune',
  },
  hero: {
    eyebrow: 'Pre-Sale Detailing — Pune',
    h1: 'Pre-Sale Car Detailing in Pune — Get More When You Sell',
    intro:
      "First impressions determine offers. When a buyer walks up to your car, they form a judgement within the first 30 seconds. A professionally detailed car gets more serious enquiries, fewer lowball offers, and sells faster — consistently.",
  },
  sections: [
    {
      type: 'body',
      heading: 'The ROI Argument — Why Detailing Before Selling Makes Financial Sense',
      paragraphs: [
        "On a car listed for ₹8–15 lakh, a professional detail costing ₹3,999–6,999 can improve the negotiated final price by ₹15,000–30,000. This is not a theory — it reflects real buyer psychology. A buyer who sees a clean, polished car with a fresh interior assumes the car has been looked after throughout its life. They negotiate less aggressively. They are more likely to close quickly rather than walking away and comparing listings.",
        "A buyer who sees swirl marks in the paint, a dusty dashboard, stained seats, and a musty interior immediately starts calculating how much the 'problems' will cost to fix. That calculation is always inflated and comes off the offered price. Every visible imperfection costs you more than it would cost to fix.",
        "The maths are straightforward: spend ₹3,999 on pre-sale detailing, realistically recover ₹15,000–25,000 more on a ₹10 lakh car. That is a 4–6x return on investment in the time it takes your car to sit at the studio for a day.",
      ],
    },
    {
      type: 'body',
      heading: 'What Buyers Look For — Interior vs Exterior Priority',
      paragraphs: [
        "Exterior condition creates the first impression. A car with good paint gloss, clean wheels, and dressed tyres looks well maintained before the buyer even opens a door. Paint defects — scratches, deep swirls, water spots — are the primary price negotiation leverage point for buyers. Addressing these with a 1-step paint correction removes the negotiation ammunition.",
        "Interior condition seals the deal. Once a buyer gets inside, the interior smell and cleanliness drives the emotional component of the purchase decision. A fresh, clean-smelling interior with no visible stains signals that the car was owned by someone who cared. A stained seat or persistent AC smell signals the opposite and creates doubt about the car's overall maintenance history.",
        "Prioritise both, but if you have to choose: interior odour removal and cleaning has a higher impact per rupee than exterior for most buyers of cars in the ₹6–15 lakh segment.",
      ],
    },
    {
      type: 'body',
      heading: 'What Pre-Sale Detailing Includes',
      paragraphs: [
        "Exterior: Full foam wash and iron decontamination, 1-step machine polish to remove swirl marks and restore gloss, tyre cleaning and dressing, headlight restoration if lenses are yellowed, engine bay light clean.",
        "Interior: Full vacuum — seats, carpets, boot, door pockets, seat tracks. Seat shampoo or leather clean and condition depending on material. Carpet hot-water extraction. Dashboard and door panel cleaning and UV dressing. Interior glass cleaning. Odour treatment with ozone if needed.",
      ],
    },
    {
      type: 'body',
      heading: 'When to Book — Timing Before Listing',
      paragraphs: [
        "Book the pre-sale detail 1–2 weeks before you plan to list the car. This gives you time to take high-quality photographs of the freshly detailed car in good lighting, which dramatically improve the click-through rate on OLX, Cars24, or CarDekho listings. Cars photographed immediately after a professional detail look significantly better online than cars photographed in daily driving condition.",
        "Do not book pre-sale detailing and then drive the car daily for a week before the buyer visits — road dust, a single society wash, or a rain shower can undo some of the work. If you are listing immediately, book the detail 2–3 days before the buyer visits.",
      ],
    },
    {
      type: 'table',
      heading: 'Pre-Sale Detailing Packages',
      headers: ['Package', 'Includes', 'Starting Price'],
      rows: [
        ['Exterior only', 'Foam wash + 1-step polish + tyre dressing', 'From ₹3,999'],
        ['Interior only', 'Seat shampoo + carpet extraction + odour removal', 'From ₹2,999'],
        ['Full pre-sale', 'Complete exterior + interior + engine bay', 'From ₹5,999'],
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: "I'm selling through Cars24 or Spinny. Does pre-sale detailing help for evaluation pricing?",
          a: "Yes — evaluation experts at aggregator platforms assess the car's condition visually as part of their pricing algorithm. A clean, polished car with a fresh interior consistently scores better in condition assessments than an identical car in daily use condition.",
        },
        {
          q: 'Should I fix minor dents before detailing?',
          a: "Small dents (door dings, minor panel dents) are often better fixed with PDR (paintless dent repair) before the detail. We can refer you to a PDR specialist. For dents that would require body filler and paint, the cost is usually too high to recoup in the resale price — we will give you an honest recommendation.",
        },
        {
          q: 'How long before selling should I book the detail?',
          a: "1–2 weeks before you plan to list. This gives time to photograph the car properly for listings while the detail is still fresh.",
        },
        {
          q: "Do you provide a service record or receipt that I can show the buyer?",
          a: "Yes — we provide a detailed GST invoice of all services performed, which you can show to the buyer as evidence of recent professional maintenance. This adds credibility to your sale.",
        },
        {
          q: 'Is it worth detailing a car I am selling for under ₹5 lakh?',
          a: "For cars under ₹5 lakh, we recommend the Silver package (₹499) plus an ozone odour treatment (₹499) rather than the full pre-sale package. The investment is proportionate to the sale price, and a clean, fresh-smelling car still sells faster at any price point.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Pre-Sale Detailing in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book pre-sale detailing before selling my car. Can you share details?',
  },
};

export function PreSaleCarDetailingPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
