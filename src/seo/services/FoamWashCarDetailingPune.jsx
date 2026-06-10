import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Foam Wash & Car Detailing in Pune | Safe Paint Wash | Carmica',
    description:
      'Professional snow foam wash and exterior car detailing in Pune. 7-step safe wash process, no swirl marks, decontamination, tyre dressing. Ideal for coated cars. Book Carmica.',
    canonical: '/foam-wash-car-detailing-pune',
  },
  hero: {
    eyebrow: 'Exterior Detailing — Pune',
    h1: 'Foam Wash & Exterior Car Detailing in Pune',
    intro:
      "A standard car wash leaves swirl marks. Our professional foam wash and exterior detailing service doesn't — because we use a process designed to be safe for your paint at every single step.",
  },
  sections: [
    {
      type: 'body',
      heading: 'What Is a Snow Foam Wash?',
      paragraphs: [
        "Snow foam is a thick, clinging pre-wash foam applied to the entire car before any physical contact. It is dispensed through a foam lance attached to a pressure washer, which creates a dense white blanket that clings to all surfaces — vertical panels, wheel arches, lower door sills, and bumpers.",
        "The foam's surfactants get to work on the paint surface during a 3–5 minute dwell time. They chemically loosen and encapsulate dust, dried mud, traffic film, and road grime. By the time the foam is rinsed off, the majority of the surface contamination has been lifted away without any mitt or cloth touching the paint. This is critical because it is contact washing — dragging grit across paint with a mitt — that creates the fine scratches and swirl marks you see on most Indian cars.",
      ],
    },
    {
      type: 'steps',
      heading: 'Our 7-Step Exterior Wash Process',
      steps: [
        {
          number: 1,
          title: 'Wheel and tyre pre-clean',
          body: 'Wheels are cleaned first with a dedicated pH-appropriate wheel cleaner and wheel brushes. Brake dust is acidic and must be removed before it migrates to the paint during washing.',
        },
        {
          number: 2,
          title: 'Snow foam pre-wash',
          body: 'Thick foam applied with a foam lance from the roof down. Allowed to dwell for 3–5 minutes, then fully rinsed to remove the bulk of surface dirt.',
        },
        {
          number: 3,
          title: 'Two-bucket contact wash',
          body: 'One bucket holds clean shampoo solution. A second bucket holds plain rinse water with a grit guard at the bottom. The wash mitt is rinsed in the rinse bucket after every panel pass — this keeps the dirt out of the shampoo bucket and off the paint.',
        },
        {
          number: 4,
          title: 'Iron decontamination (on request)',
          body: 'Iron fallout remover is sprayed onto the paint. It reacts with embedded brake dust particles, turning purple, then is rinsed away. This removes contamination that foam and washing cannot touch.',
        },
        {
          number: 5,
          title: 'Clay bar decontamination (on request)',
          body: 'A detailing clay bar glides across lubricated paint and physically pulls out any remaining embedded contaminants. The paint feels glass-smooth after claying.',
        },
        {
          number: 6,
          title: 'Microfibre drying',
          body: 'Panel-by-panel drying with large, plush waffle-weave drying towels. Never a chamois or synthetic towel that drags across paint.',
        },
        {
          number: 7,
          title: 'Tyre dressing and glass clean',
          body: 'A water-based satin tyre dressing is applied for a clean, well-maintained look. Exterior glass is cleaned with a dedicated glass cleaner for a streak-free finish.',
        },
      ],
    },
    {
      type: 'body',
      heading: 'Why Automatic Car Washes Damage Your Paint',
      paragraphs: [
        "Automatic car washes with rotating brushes are one of the leading causes of swirl marks on Indian cars. The same brushes that washed a dusty construction vehicle on Nagar Road will wash your car next. The brushes accumulate abrasive particles from every car and drag them across your paint at high speed. A single automatic wash can put hundreds of fine scratches in your clear coat.",
        "Touchless automatic washes are safer but use highly alkaline chemicals at high concentration to compensate for the lack of physical contact. These chemicals strip any wax or coating you have on the car and can dull paint over repeated use. Our foam wash and two-bucket contact method is the safest way to wash a car — bar none.",
      ],
    },
    {
      type: 'body',
      heading: 'Who Should Book the Foam Wash?',
      paragraphs: [
        "Anyone with a ceramic or graphene coated car should use a professional foam wash for maintenance — our shampoos are pH-neutral and safe for coated surfaces. The foam wash is also ideal as a monthly maintenance wash for cars above ₹10 lakh, as a safe wash before a polishing or coating appointment, and for IT professionals in Kharadi and Viman Nagar who want a quick professional clean without leaving the car for a full day.",
        "The foam wash is the foundation of our Silver package and can be booked standalone. We also pair it with our decontamination add-on for cars that have not been properly cleaned in several months.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How often should I get a professional foam wash?',
          a: 'Every 4–6 weeks is ideal for maintaining paint protection and keeping coatings performing well. Monthly washes are better for coated cars in dusty east Pune areas.',
        },
        {
          q: 'Is foam washing safe for ceramic-coated cars?',
          a: 'Yes — our foam shampoos are pH-neutral and safe for ceramic and graphene coated surfaces. We also offer a specific maintenance wash for coated cars that includes a quick coat boost spray.',
        },
        {
          q: 'How long does a foam wash take?',
          a: 'A standalone foam wash with drying and tyre dressing takes approximately 60–90 minutes. Adding decontamination or clay bar extends the time.',
        },
        {
          q: 'Do you wash bikes as well?',
          a: 'Yes — we offer foam wash for two-wheelers as well. See our bike detailing service page for details.',
        },
        {
          q: 'Can I book a foam wash as a doorstep service?',
          a: 'Yes — our foam wash is available as a doorstep service across east Pune areas including Kharadi, Viman Nagar, Hadapsar, Wagholi, and Mundhwa.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book a Foam Wash in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book a foam wash and exterior detailing. Can you share availability?',
  },
};

export function FoamWashCarDetailingPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
