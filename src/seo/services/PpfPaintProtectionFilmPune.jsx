import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Paint Protection Film (PPF) in Pune — Stone Chip Protection',
    description:
      'PPF installation in Pune by trained technicians. STEK & Knight Skin films. Full-body, partial, and bonnet-only options. Protects against stone chips, scratches & UV. Book today.',
    canonical: '/ppf-paint-protection-film-pune',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://carmica.in/ppf-paint-protection-film-pune#service',
          'name': 'Paint Protection Film (PPF) in Pune',
          'description': 'Professional PPF installation in Pune using STEK DYNOshield and Knight Skin films. Protects against stone chips, deep scratches, UV damage, and insect staining. Full-body, partial, and bonnet-only options.',
          'url': 'https://carmica.in/ppf-paint-protection-film-pune',
          'provider': {
            '@type': 'LocalBusiness',
            '@id': 'https://carmica.in/#business',
            'name': 'Carmica Auto Detail',
            'url': 'https://carmica.in',
            'telephone': '+919156490923',
            'priceRange': '₹₹₹',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': 'Near Bramha Sun City, New Kalyani Nagar',
              'addressLocality': 'Pune',
              'addressRegion': 'Maharashtra',
              'postalCode': '411014',
              'addressCountry': 'IN',
            },
            'areaServed': [
              'Kharadi', 'Viman Nagar', 'Hadapsar', 'Kalyani Nagar',
              'Koregaon Park', 'Wagholi', 'Yerwada', 'Pune'
            ],
          },
          'serviceType': 'Paint Protection Film Installation',
          'areaServed': {
            '@type': 'City',
            'name': 'Pune',
            'addressCountry': 'IN',
          },
          'offers': [
            {
              '@type': 'Offer',
              'name': 'Bonnet + Bumper PPF',
              'description': 'Front bonnet and full front bumper. Best for highway drivers and stone chip protection.',
              'priceCurrency': 'INR',
            },
            {
              '@type': 'Offer',
              'name': 'Partial Front PPF',
              'description': 'Bonnet + bumper + front fenders + mirrors. Most popular option.',
              'priceCurrency': 'INR',
            },
            {
              '@type': 'Offer',
              'name': 'Full Body PPF',
              'description': 'Entire car wrapped in PPF. For luxury and supercar owners.',
              'priceCurrency': 'INR',
            },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://carmica.in/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'PPF in Pune', 'item': 'https://carmica.in/ppf-paint-protection-film-pune' },
          ],
        },
        {
          '@type': 'FAQPage',
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'How long does PPF last?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'Quality PPF from STEK or Knight Skin lasts 7–10 years with proper care.' },
            },
            {
              '@type': 'Question',
              'name': 'Will PPF change the look of my car?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'Gloss PPF is nearly invisible. Matte PPF (like STEK DYNOmatte) gives your car a satin finish and protects simultaneously.' },
            },
            {
              '@type': 'Question',
              'name': 'What is the cost of PPF in Pune?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'Cost depends on coverage area and film brand. Contact us for a personalised quote based on your car and chosen coverage.' },
            },
          ],
        },
      ],
    },
  },
  hero: {
    eyebrow: 'PPF — Paint Protection Film Pune',
    h1: 'Paint Protection Film (PPF) in Pune — Stone Chip & Scratch Protection',
    intro:
      "Paint protection film is the strongest physical barrier you can put between your car's paint and the real world. At Carmica Auto Detail, we install premium PPF from STEK and Knight Skin — brands trusted by car enthusiasts and luxury car owners across India.",
  },
  sections: [
    {
      type: 'list',
      heading: 'What Is PPF?',
      items: [
        'Stone chips from highways and poorly maintained roads',
        'Deep scratches from keys, car park incidents, and bush contact',
        'Insect stains and bird droppings that etch into clear coat',
        'UV damage and oxidation',
        'Light abrasions from wiping a dusty car',
      ],
    },
    {
      type: 'body',
      heading: '',
      paragraphs: [
        "Paint protection film is a clear, self-healing thermoplastic urethane (TPU) film applied directly to your car's paint surface. It is virtually invisible and creates a physical shield against the damage types listed above.",
        'The "self-healing" property means light surface scratches on the film disappear on their own when exposed to heat — either sunlight or warm water.',
      ],
    },
    {
      type: 'body',
      heading: 'PPF vs Ceramic Coating — Key Difference',
      paragraphs: [
        'Ceramic coating is a chemical shield (hardness and hydrophobics). PPF is a physical shield (impact absorption and scratch resistance). For maximum protection, many car owners combine both: PPF for physical protection, ceramic coating on top of the PPF for hydrophobic properties and gloss.',
      ],
    },
    {
      type: 'table',
      heading: 'PPF Coverage Options',
      headers: ['Coverage', "What's Included", 'Best For'],
      rows: [
        ['Bonnet + bumper', 'Front bonnet and full front bumper', 'Highway drivers, stone chip protection'],
        ['Partial front', 'Bonnet + bumper + front fenders + mirrors', 'Most popular option'],
        ['Full front', 'All of the above + A-pillars + rocker panels', 'Enthusiasts and premium car owners'],
        ['Full body', 'Entire car wrapped in PPF', 'Luxury and supercar owners'],
        ['Roof only', 'Roof panel', 'Convertibles, sunroof areas'],
      ],
    },
    {
      type: 'body',
      heading: 'Brands We Use',
      paragraphs: [
        'STEK DYNOshield — a premium self-healing PPF with exceptional clarity and edge sealing. Available in gloss and matte finishes.',
        'Knight Skin — a high-durability film popular among Indian car owners for its toughness in Indian road and weather conditions.',
      ],
    },
    {
      type: 'steps',
      heading: 'Our PPF Installation Process',
      steps: [
        {
          number: 1,
          title: 'Surface prep',
          body: 'Full foam wash, clay bar treatment, and iron decontamination.',
        },
        {
          number: 2,
          title: 'Paint correction (if needed)',
          body: 'Remove scratches before applying film — defects trapped under PPF cannot be fixed later.',
        },
        {
          number: 3,
          title: 'Pattern cutting',
          body: 'Film is precision-cut using a computer plotter for exact fit on every panel.',
        },
        {
          number: 4,
          title: 'Application',
          body: 'Applied wet in a dust-controlled environment, squeegeed and edge-sealed.',
        },
        {
          number: 5,
          title: 'Curing & inspection',
          body: '24-hour cure, full inspection under lighting before handover.',
        },
      ],
    },
    {
      type: 'body',
      heading: 'Which Cars Benefit Most from PPF?',
      paragraphs: [
        'PPF is most valuable on cars where the paint is expensive to repair. We particularly recommend it for BMW, Mercedes, Audi, Range Rover, Toyota Fortuner, Jeep Compass, Kia Seltos, Mahindra XUV700 — and any car that regularly drives on the Pune–Mumbai expressway or Nagar Road.',
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How long does PPF last?',
          a: 'Quality PPF from STEK or Knight Skin lasts 7–10 years with proper care.',
        },
        {
          q: 'Will PPF change the look of my car?',
          a: 'Gloss PPF is nearly invisible. Matte PPF (like STEK DYNOmatte) gives your car a satin finish and protects simultaneously.',
        },
        {
          q: 'Can PPF be removed?',
          a: 'Yes. PPF can be safely removed without damaging the original paint underneath, provided it was installed correctly.',
        },
        {
          q: 'What is the cost of PPF in Pune?',
          a: 'Cost depends on coverage area and film brand. Contact us for a personalised quote based on your car and chosen coverage.',
        },
        {
          q: 'Can I add ceramic coating on top of PPF?',
          a: 'Absolutely — and we recommend it. Ceramic on PPF gives you the best of both worlds: physical protection plus hydrophobic self-cleaning.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your PPF Installation in Pune',
    whatsappMessage:
      'Hi Carmica, I want to know about PPF installation for my car. Can you share coverage options and pricing?',
  },
};

export function PpfPaintProtectionFilmPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
