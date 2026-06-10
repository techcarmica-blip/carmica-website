import SEOPageTemplate from '../SEOPageTemplate';

const pageData = {
  meta: {
    title: 'PPF & Car Detailing in Wadgaon Sheri, Pune | Carmica Auto Detail',
    description:
      'PPF installation, ceramic coating, and car detailing in Wadgaon Sheri, Pune. On Nagar Road near Viman Nagar. Protect your paint from stone chips and dust. Book Carmica today.',
    canonical: '/ppf-detailing-wadgaon-sheri-pune',
  },
  hero: {
    eyebrow: 'Wadgaon Sheri — Pune',
    h1: 'PPF & Car Detailing in Wadgaon Sheri, Pune',
    intro:
      "Wadgaon Sheri sits on the Nagar Road between Viman Nagar and the city, sharing the premium character of its neighbour while retaining a more residential feel. The Nagar Road corridor that Wadgaon Sheri residents drive daily is one of Pune's highest stone chip risk roads — a key reason PPF is particularly relevant here. Carmica Auto Detail serves Wadgaon Sheri with PPF installation, ceramic coating, graphene coating, paint correction, and doorstep foam wash.",
  },
  sections: [
    {
      type: 'body',
      heading: 'Why Wadgaon Sheri Cars Need PPF and Coating',
      paragraphs: [
        "Nagar Road is the daily reality for most Wadgaon Sheri residents — and it is one of the most demanding roads for car paint in Pune. The road carries significant truck and bus traffic moving between the city, Kharadi IT Park, and the Nagar highway. This heavy commercial vehicle presence generates consistent stone chips and road debris that hit the front end of passenger cars at speed. Front PPF on the bonnet, bumper, and fenders is the most direct solution to this specific problem.",
        "Wadgaon Sheri's residential character means most cars park in open society compounds rather than covered basements. Open parking in Pune means full UV exposure, bird droppings, and the hard water mineral deposits left by society sprinkler systems. Each of these is a source of progressive paint damage that compounds over time. Ceramic coating provides a sealed layer that slows UV fade, makes bird dropping cleaning quick, and prevents hard water minerals from bonding.",
        "The Vishrantwadi-Viman Nagar-Wadgaon Sheri corridor sees significant construction activity in its peripheral areas. Fine construction dust mixed with highway dust creates a combination that settles on cars and requires careful washing — not the bucket-and-sponge approach of a society washer. Our doorstep foam wash service addresses this safely, and our coatings make the surface more resistant to abrasion from the washing process itself.",
      ],
    },
    {
      type: 'body',
      heading: 'Common Paint Problems in Wadgaon Sheri',
      paragraphs: [
        "Stone chip damage on the bonnet and bumper is the most visible paint issue we see in cars from Wadgaon Sheri. The Nagar Road daily drive leaves small chips that, if left untreated, become rust points within months. Front PPF eliminates this problem by absorbing the impact in a replaceable film rather than the factory paint. For cars already showing chips, paint touch-up before PPF installation is included in our assessment.",
        "Swirl marks are the second most common issue. Society washers operating in Wadgaon Sheri's apartments use rough equipment that creates fine circular scratches across the entire car surface. Under bright sunlight or a torch, these are clearly visible as a web of scratches on the bonnet and roof. Our paint correction service removes these before any coating is applied, giving the car a fresh surface that the coating can properly bond to.",
      ],
    },
    {
      type: 'table',
      heading: 'Services and Starting Prices for Wadgaon Sheri Customers',
      headers: ['Service', 'Starting Price'],
      rows: [
        ['Foam wash', 'From ₹999'],
        ['Silver package', '₹499'],
        ['Ceramic coating', 'From ₹4,999'],
        ['Deep interior clean', 'From ₹2,999'],
        ['PPF installation', 'From ₹9,999'],
        ['Graphene coating', 'From ₹9,999'],
        ['Gold package', '₹9,999'],
        ['Platinum package', '₹24,999'],
      ],
    },
    {
      type: 'body',
      heading: 'Getting to Our Studio from Wadgaon Sheri',
      paragraphs: [
        "Our studio is in east Pune, approximately 5–10 minutes from Wadgaon Sheri via the Nagar Road towards Kharadi — one of the most convenient locations possible for Wadgaon Sheri residents. Drop your car with us on the way to work and collect it on the way back for same-day services like foam wash and interior clean. For coating and PPF, we recommend an overnight stay. Doorstep foam wash service is also available directly in Wadgaon Sheri.",
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is PPF necessary if I already have ceramic coating on my car?',
          a: 'Ceramic coating protects against UV, water spots, and minor abrasion. PPF adds physical protection against stone chips, deep scratches, and road debris. For Wadgaon Sheri residents who drive Nagar Road daily, combining front PPF with ceramic or graphene coating gives you the most comprehensive protection.',
        },
        {
          q: 'What does the Gold package include?',
          a: 'The Gold package includes a professional foam wash, light paint correction or polish, ceramic coating on all paint surfaces, and a deep interior clean. It is our most popular all-in-one package for cars needing a full refresh.',
        },
        {
          q: 'Do you offer doorstep service in Wadgaon Sheri?',
          a: 'Yes, our doorstep foam wash service covers Wadgaon Sheri. For Gold package, PPF installation, and paint correction, we do the work at our studio.',
        },
        {
          q: 'My car has stone chips on the bonnet from Nagar Road. Can you fix them before PPF?',
          a: 'Yes. We assess existing chip damage before PPF installation. Minor chips can be touched up with paint filler before the film is applied to prevent rust and ensure a clean base for the PPF to adhere to.',
        },
        {
          q: 'How long does front PPF last on a car driven daily on Nagar Road?',
          a: 'A quality PPF installation typically lasts 5–7 years on the front end, depending on the driving conditions and care. Nagar Road driving is harder on PPF than quiet residential driving, but the film is designed exactly for these conditions — it absorbs the impacts so your paint does not.',
        },
      ],
    },
  ],
  cta: {
    heading: 'Book Your Detailing in Wadgaon Sheri',
    whatsappMessage:
      'Hi Carmica, I am from Wadgaon Sheri and want to book a detailing or PPF service. Can you help?',
  },
};

export function PpfDetailingWadgaonSheriPune() {
  return <SEOPageTemplate pageData={pageData} />;
}
