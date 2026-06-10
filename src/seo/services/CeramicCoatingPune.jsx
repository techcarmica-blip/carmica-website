import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'Ceramic Coating in Pune — Professional Paint Protection',
    description:
      'Professional ceramic coating in Pune starting from ₹4,999. 3–5 year protection, hydrophobic finish, swirl resistance. Serving Kharadi, Viman Nagar, Hadapsar & all east Pune areas. Book now.',
    canonical: '/ceramic-coating-pune',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://carmica.in/ceramic-coating-pune#service',
          'name': 'Ceramic Coating in Pune',
          'description': 'Professional ceramic coating service for cars in Pune. Includes decontamination wash, paint inspection, coating application, and curing. 2–7 year protection with hydrophobic finish.',
          'url': 'https://carmica.in/ceramic-coating-pune',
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
          'serviceType': 'Ceramic Coating',
          'areaServed': {
            '@type': 'City',
            'name': 'Pune',
            'addressCountry': 'IN',
          },
          'offers': [
            {
              '@type': 'Offer',
              'name': 'Shield — Ceramic Coating',
              'price': '9999',
              'priceCurrency': 'INR',
              'description': 'Full car ceramic coating, 2–3 year durability.',
            },
            {
              '@type': 'Offer',
              'name': 'Black Shield — Graphene Coating',
              'price': '14999',
              'priceCurrency': 'INR',
              'description': 'Graphene coating with 85 GU gloss guarantee for 12 months, 5–7 year durability.',
            },
            {
              '@type': 'Offer',
              'name': 'Black Shield+ — Graphene + PPF',
              'price': '24999',
              'priceCurrency': 'INR',
              'description': 'Graphene coating plus PPF on high-impact zones, 85 GU gloss guarantee for 24 months.',
            },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://carmica.in/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Ceramic Coating in Pune', 'item': 'https://carmica.in/ceramic-coating-pune' },
          ],
        },
        {
          '@type': 'FAQPage',
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'How long does ceramic coating last in Pune?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'With professional application and proper maintenance, ceramic coating lasts 2–5 years. Cheaper spray-on coatings sold at car accessories shops last 3–6 months at best.' },
            },
            {
              '@type': 'Question',
              'name': 'Does ceramic coating prevent scratches?',
              'acceptedAnswer': { '@type': 'Answer', 'text': 'It resists light scratches and wash-induced swirl marks. It is not a substitute for PPF (paint protection film) against stone chips and deep scratches.' },
            },
            {
              '@type': 'Question',
              'name': 'Can ceramic coating be applied on a new car?',
              'acceptedAnswer': { '@type': 'Answer', 'text': "Absolutely — it's the ideal time. New car paint is untouched and requires minimal prep. Book our new car protection package." },
            },
          ],
        },
      ],
    },
  },
  hero: {
    eyebrow: 'Ceramic Coating — Pune',
    h1: 'Professional Ceramic Coating for Cars in Pune',
    intro:
      "If you've ever watched water bead and roll off a car like mercury on glass, you've seen ceramic coating at work. At Carmica Auto Detail, we apply professional-grade ceramic coatings that protect your car's paintwork for years — not weeks.",
  },
  sections: [
    {
      type: 'body',
      heading: 'What Is Ceramic Coating?',
      paragraphs: [
        "Ceramic coating is a liquid polymer that chemically bonds to your car's factory paint. Unlike wax, which sits on top of the paint and washes away, ceramic coating forms a semi-permanent layer that repels water, mud, and road grime with a hydrophobic effect, blocks UV rays that cause paint oxidation and fading, resists light scratches and swirl marks, makes the paint easier to clean, and enhances gloss depth with a permanent wet look.",
      ],
    },
    {
      type: 'body',
      heading: 'Why Pune Cars Need Ceramic Coating',
      paragraphs: [
        "Pune's roads are hard on paint. Between the monsoon season (June–September), construction dust on Nagar Road and the Kharadi bypass, hard water deposits from apartment-building washes, and intense summer UV exposure — your car's paint takes a beating every single week. Ceramic coating adds a protective sacrificial layer so your actual paint doesn't have to absorb the damage.",
      ],
    },
    {
      type: 'table',
      heading: 'Our Ceramic Coating Packages',
      headers: ['Package', 'Coverage', 'Durability', 'Price (approx.)'],
      rows: [
        ['Shield', 'Full car ceramic coating', '2–3 years', '₹9,999/visit'],
        ['Black Shield', 'Graphene coating, includes Carmica Gloss Certificate — 85 GU for 12 months', '5–7 years', '₹14,999/visit'],
        ['Black Shield+', 'Graphene + PPF on high-impact zones, 85 GU for 24 months', '7+ years', '₹24,999/visit'],
      ],
    },
    {
      type: 'body',
      heading: '',
      paragraphs: [
        'Prices vary by car size and paint condition. Compounding may be needed before coating.',
      ],
    },
    {
      type: 'steps',
      heading: 'Our Ceramic Coating Process',
      steps: [
        {
          number: 1,
          title: 'Decontamination wash',
          body: 'We foam wash the car, clay bar the paint to remove embedded contaminants, and iron-decontaminate the surface.',
        },
        {
          number: 2,
          title: 'Paint inspection',
          body: 'Our technicians inspect the paint under LED lighting for scratches, swirl marks, and oxidation. If paint correction is needed, we discuss it with you before proceeding.',
        },
        {
          number: 3,
          title: 'Coating application',
          body: 'We apply CarPro Cquartz or equivalent professional-grade ceramic in a climate-controlled bay. Each panel is worked section by section, then levelled precisely.',
        },
        {
          number: 4,
          title: 'Curing',
          body: 'The coating is left to cure for 12–24 hours. We flash-cure panels using an IR lamp where needed.',
        },
        {
          number: 5,
          title: 'Final inspection',
          body: 'Every panel is checked under inspection lighting before handover.',
        },
      ],
    },
    {
      type: 'body',
      heading: 'Which Cars Do We Coat?',
      paragraphs: [
        'We work on all cars priced ₹10 lakh and above, including Hyundai Creta, Kia Seltos, Mahindra XUV700, Toyota Fortuner, BMW, Mercedes-Benz, Audi, and Range Rover.',
      ],
    },
    {
      type: 'body',
      heading: 'Service Areas',
      paragraphs: [
        'We serve all east and central Pune areas including Kharadi, Viman Nagar, Hadapsar, Kalyani Nagar, Koregaon Park, Wagholi, Mundhwa, Magarpatta, and Yerwada.',
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How long does ceramic coating last in Pune?',
          a: 'With professional application and proper maintenance, ceramic coating lasts 2–5 years. Cheaper spray-on coatings sold at car accessories shops last 3–6 months at best.',
        },
        {
          q: 'Does ceramic coating prevent scratches?',
          a: 'It resists light scratches and wash-induced swirl marks. It is not a substitute for PPF (paint protection film) against stone chips and deep scratches.',
        },
        {
          q: 'Can ceramic coating be applied on a new car?',
          a: "Absolutely — it's the ideal time. New car paint is untouched and requires minimal prep. Book our new car protection package.",
        },
        {
          q: 'How do I maintain a ceramic-coated car?',
          a: 'Use a pH-neutral shampoo, avoid automatic car washes with brushes, and do a maintenance wash every 2–3 months. We offer a dedicated maintenance wash package.',
        },
        {
          q: 'Can you apply ceramic coating on top of old wax?',
          a: 'No. All previous wax, sealants, and surface contaminants must be fully removed before coating. Our prep process handles this.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Ceramic Coating in Pune',
    whatsappMessage:
      'Hi Carmica, I want to book a ceramic coating for my car. Can you share package details and availability?',
  },
};

export function CeramicCoatingPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
