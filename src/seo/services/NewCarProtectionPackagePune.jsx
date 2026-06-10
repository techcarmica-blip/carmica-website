import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'New Car Protection Package Pune | Ceramic & PPF on Delivery Day | Carmica',
    description:
      "Just bought a new car? Protect it before the first scratch. New car protection packages in Pune — dealer coat removal, ceramic or PPF on delivery. Book Carmica today.",
    canonical: '/new-car-protection-package-pune',
  },
  hero: {
    eyebrow: 'New Car Protection — Pune',
    h1: "New Car Protection Package in Pune — Protect It Before the First Scratch",
    intro:
      "The best time to protect your new car's paint is before it picks up its first scratch, stone chip, or hard-water spot. Our new car protection packages are designed for cars being protected within the first week of delivery.",
  },
  sections: [
    {
      type: 'body',
      heading: "Why New Cars Still Need Professional Protection",
      paragraphs: [
        "New car paint looks perfect when it comes out of the showroom — but that is exactly why it needs protection immediately. Once your car is in daily use on Pune's roads, it accumulates stone chips from the Nagar Road construction corridor, swirl marks from the first society wash, water spot etching from apartment-building hard water, and UV fading from summer sun. All of this happens within the first few months.",
        "The best time to apply ceramic coating or PPF is before any of this damage occurs. When you coat brand-new, unscratched paint, you lock in a flawless finish permanently. You also avoid the compounding and correction charges that are necessary when the car is older and more defected — which can add ₹3,000–8,000 to the service cost.",
      ],
    },
    {
      type: 'body',
      heading: "What the Dealer's Coating Actually Is",
      paragraphs: [
        "Every dealership in Pune offers a 'ceramic coating' or 'paint protection' package at the time of delivery — typically priced at ₹5,000–15,000. What most of them apply is a spray-on synthetic sealant or a very diluted consumer-grade coating sprayed and wiped by showroom floor staff who are not trained detailers.",
        "These products last 3–6 months at best. They are not professionally prepared coatings applied by a certified technician in a controlled environment. The glass coating applied to your windshield at a dealership is typically a simple rain repellent spray — not a bonded glass coating.",
        "More importantly, the dealer's coating must be removed before a professional coating can be applied. We do this as part of our decontamination prep step. There is no benefit to keeping the dealer coating.",
      ],
    },
    {
      type: 'body',
      heading: 'Our Three New Car Protection Tiers',
      paragraphs: [
        "Option 1 — New Car Ceramic Shield (from ₹4,999): Decontamination wash and dealer coat removal, thorough panel inspection, Essential ceramic coating application. Ideal for hatchbacks and sedans in the ₹8–15 lakh range.",
        "Option 2 — New Car Full Protection (from ₹9,999): Decontamination wash, clay bar treatment, light 1-step polish to maximise gloss on factory paint, 3-year ceramic coating on all surfaces, windshield glass coating. Ideal for compact SUVs like Creta, Seltos, Nexon, and Tata Punch.",
        "Option 3 — New Car Ultimate (from ₹18,999): Full decontamination, clay bar, light polish, partial front PPF (bonnet and front bumper), graphene coating on all painted surfaces, windshield and full glass coating, interior UV protection. Ideal for premium SUVs like Mahindra XUV700, Toyota Fortuner, Jeep Meridian, BMW, Mercedes.",
      ],
    },
    {
      type: 'body',
      heading: 'When Should You Bring the Car In?',
      paragraphs: [
        "Ideally within the first week after delivery — before the car accumulates road grime, its first society wash, or any potential stone chips. The sooner the coating is applied, the less prep work is needed and the better the final result.",
        "If you have already been driving the car for 2–4 weeks, we may need to do a light decontamination wash to remove any early contamination. This is a small additional step — the protection will still be completely effective.",
      ],
    },
    {
      type: 'body',
      heading: 'Popular New Cars We Protect',
      paragraphs: [
        'Hyundai Creta, Kia Seltos, Tata Nexon, Mahindra XUV300, Maruti Grand Vitara, Skoda Slavia, Volkswagen Taigun, Mahindra XUV700, Toyota Fortuner, Jeep Meridian, BMW 3 Series, Mercedes-Benz C-Class.',
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Should I accept the coating offered by the dealership?',
          a: "We recommend declining the dealer's coating — or accepting it and asking for a credit note. Dealer coatings are low-grade products applied without proper preparation. We remove them anyway before applying professional protection. You are better off spending that money at a specialist studio.",
        },
        {
          q: 'How soon after delivery should I bring the car in?',
          a: 'Within the first week is ideal — before the first wash and before the car accumulates road contamination. We can often schedule new car appointments within 2–3 days of your enquiry.',
        },
        {
          q: 'Is paint correction needed for a new car?',
          a: "Usually a light one-step polish is sufficient — new cars sometimes have minor swirl marks from transport, showroom buffing, or PDI (pre-delivery inspection). We inspect the paint under lighting and do only what is needed.",
        },
        {
          q: 'Which option is right for a car costing ₹25 lakh or more?',
          a: "For cars above ₹25 lakh, we recommend Option 3 (New Car Ultimate) with graphene coating and front PPF. The paint on luxury and premium cars is expensive to repair, and front PPF provides irreplaceable stone chip protection from day one.",
        },
        {
          q: 'Can I book for a car that has been used for 6 months?',
          a: "Yes — we have new car protection pricing for cars under one year old. Older cars may need more paint correction prep, which is quoted separately after a paint inspection.",
        },
      ],
    },
  ],
  cta: {
    heading: 'Book New Car Protection in Pune',
    whatsappMessage:
      'Hi Carmica, I just got a new car and want to book a protection package. Can you help?',
  },
};

export function NewCarProtectionPackagePune() {
  return <SEOPageTemplate pageData={pageData} />;
}
