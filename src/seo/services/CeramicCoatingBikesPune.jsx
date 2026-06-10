import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Bike Ceramic Coating in Pune — Gloss & Protection',
    description:
      'Professional ceramic coating for bikes in Pune. 2–5 year protection, swirl-free gloss, hydrophobic finish. All bikes ₹1L+. Studio in New Kalyani Nagar. Book on WhatsApp.',
    canonical: '/ceramic-coating-bikes-pune',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://carmica.in/ceramic-coating-bikes-pune#service',
          'name': 'Bike Ceramic Coating in Pune',
          'description': 'Professional ceramic coating for motorcycles and bikes in Pune. Hydrophobic finish, UV protection, swirl resistance, and deep gloss. Serving all east Pune areas.',
          'url': 'https://carmica.in/ceramic-coating-bikes-pune',
          'provider': {
            '@type': 'LocalBusiness',
            '@id': 'https://carmica.in/#business',
            'name': 'Carmica Auto Detail',
            'url': 'https://carmica.in',
            'telephone': '+919156490923',
            'priceRange': '₹₹',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': 'Near Bramha Sun City, New Kalyani Nagar',
              'addressLocality': 'Pune',
              'addressRegion': 'Maharashtra',
              'postalCode': '411014',
              'addressCountry': 'IN',
            },
            'geo': {
              '@type': 'GeoCoordinates',
              'latitude': 18.5530,
              'longitude': 73.9172,
            },
            'areaServed': [
              'Kharadi', 'Viman Nagar', 'Hadapsar', 'Kalyani Nagar',
              'Koregaon Park', 'Wagholi', 'Yerwada', 'Pune'
            ],
          },
          'serviceType': 'Bike Ceramic Coating',
          'areaServed': {
            '@type': 'City',
            'name': 'Pune',
            'addressCountry': 'IN',
          },
          'offers': [
            {
              '@type': 'Offer',
              'name': 'Bike Ceramic Coating — Single Session',
              'price': '3999',
              'priceCurrency': 'INR',
              'description': 'Full bike ceramic coating. 2–3 year durability, hydrophobic finish.',
            },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://carmica.in/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Bike Ceramic Coating in Pune', 'item': 'https://carmica.in/ceramic-coating-bikes-pune' },
          ],
        },
        {
          '@type': 'FAQPage',
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'How much does bike ceramic coating cost in Pune?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'Bike ceramic coating at Carmica starts from ₹3,999 for a single session. Price varies slightly by bike size and paint condition. Contact us on WhatsApp for a quick quote.' },
            },
            {
              '@type': 'Question',
              'name': 'How long does ceramic coating last on a bike?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'Professional ceramic coating lasts 2–5 years on bikes with proper maintenance. Avoid automatic brush washes and use pH-neutral shampoo to maintain the hydrophobic effect.' },
            },
            {
              '@type': 'Question',
              'name': 'Which bikes can get ceramic coating?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'We coat all bikes priced ₹1 lakh and above — sport bikes, cruisers, adventure bikes, naked bikes, and scooters. From KTM and Royal Enfield to BMW and Kawasaki.' },
            },
            {
              '@type': 'Question',
              'name': 'Is ceramic coating better than wax for a bike?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'Yes. Wax lasts 4–8 weeks and degrades in monsoon and UV. Ceramic coating chemically bonds to the paint, lasts 2–5 years, resists hard water, and gives a permanent wet gloss that wax cannot match.' },
            },
          ],
        },
      ],
    },
  },
  hero: {
    eyebrow: 'Bike Ceramic Coating — Pune',
    h1: 'Ceramic Coating for Bikes in Pune',
    intro:
      'Your bike deserves the same protection as a premium car. At Carmica Auto Detail, we apply professional ceramic coating to motorcycles and scooters — giving your bike a deep, swirl-free gloss that holds through Pune monsoons, hard water, and road dust for 2–5 years.',
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Bikes Need Ceramic Coating in Pune',
      paragraphs: [
        "Pune's conditions are especially harsh on bike paint. Society washers and auto-wash centres use hard water and abrasive cloth — both cause micro-scratches and swirl marks that kill gloss. Add monsoon rain, construction dust on Nagar Road and Kharadi Bypass, and intense summer UV, and your bike's paint fades and oxidises faster than you expect.",
        "Ceramic coating puts a semi-permanent protective layer between your paint and all of this. Water beads and rolls off. Dust doesn't stick. Your paint stays glossy and clean for years with far less effort.",
      ],
    },
    {
      type: 'table',
      heading: 'What Ceramic Coating Gives Your Bike',
      headers: ['Benefit', 'Without Coating', 'With Ceramic Coating'],
      rows: [
        ['Gloss retention', 'Fades in 3–6 months', 'Deep gloss for 2–5 years'],
        ['Water behaviour', 'Water sheets and leaves marks', 'Water beads and rolls off'],
        ['Swirl marks', 'Accumulate with every wash', 'Wash-resistant surface'],
        ['UV protection', 'Paint oxidises over time', 'UV-blocked sacrificial layer'],
        ['Cleaning effort', 'Heavy scrubbing needed', 'Rinse and wipe — done'],
      ],
    },
    {
      type: 'steps',
      heading: 'Our Bike Coating Process',
      steps: [
        {
          number: 1,
          title: 'Decontamination wash',
          body: 'We hand-wash the bike using a pH-neutral foam wash and clay bar the painted panels to remove bonded contaminants before coating.',
        },
        {
          number: 2,
          title: 'Paint inspection',
          body: 'Each panel is checked under LED lighting for swirl marks and scratches. If paint correction is needed before coating, we discuss it with you.',
        },
        {
          number: 3,
          title: 'Coating application',
          body: 'Professional-grade SiO2 ceramic is applied panel by panel. We work on frames, fairings, tank, and wheels — every painted and metal surface that benefits from protection.',
        },
        {
          number: 4,
          title: 'Curing and handover',
          body: 'The bike cures in our climate-controlled studio. We do a final inspection before handover and give you care instructions for the first 7 days.',
        },
      ],
    },
    {
      type: 'body',
      heading: 'Which Bikes Do We Coat?',
      paragraphs: [
        'We work on all bikes priced ₹1 lakh and above: KTM Duke and RC, Royal Enfield (all variants), Bajaj Dominar, Honda CB and CBR, Kawasaki, BMW G310, Triumph, Harley-Davidson, and premium scooters like Honda Activa H-Smart, TVS NTorq, and Vespa.',
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How much does bike ceramic coating cost in Pune?',
          a: 'Bike ceramic coating at Carmica starts from ₹3,999. Price varies slightly by bike size and paint condition. Contact us on WhatsApp for a quick quote.',
        },
        {
          q: 'How long does ceramic coating last on a bike?',
          a: 'Professional ceramic coating lasts 2–5 years with proper maintenance. Avoid automatic brush washes and use pH-neutral shampoo.',
        },
        {
          q: 'Which bikes can get ceramic coating?',
          a: 'All bikes ₹1 lakh and above — sport bikes, cruisers, adventure bikes, naked bikes, and scooters.',
        },
        {
          q: 'Is ceramic coating better than wax for a bike?',
          a: 'Yes. Wax lasts 4–8 weeks. Ceramic coating lasts 2–5 years and gives a permanent wet gloss that wax cannot match.',
        },
        {
          q: 'Do you offer pickup and drop for bike ceramic coating?',
          a: 'Yes — complimentary pickup and drop is available for bike coating sessions across east Pune areas including Kharadi, Hadapsar, Viman Nagar, and Koregaon Park.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Bike Ceramic Coating in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book ceramic coating for my bike. Can you share details and availability?',
  },
};

export function CeramicCoatingBikesPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
