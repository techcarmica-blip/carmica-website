# schema-injector

## Purpose
Generate production-ready JSON-LD schema markup for Carmica pages.
Output is copy-paste ready — goes directly into the <head> of the page.

## Carmica Base Data (use in all schemas)
```
Business Name: Carmica Auto Detail
Address: [confirm with user if unknown]
City: Pune
State: Maharashtra
Country: IN
Phone: [confirm with user]
Website: [confirm with user]
Services: Ceramic Coating, PPF, Paint Correction, Auto Detailing
Price Range: ₹₹₹
```

## Schema Types

### 1. LocalBusiness (homepage + contact page)
```json
{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Carmica Auto Detail",
  "description": "Premium auto detailing studio in Pune specializing in ceramic coating, paint protection film (PPF), and paint correction.",
  "url": "[WEBSITE_URL]",
  "telephone": "[PHONE]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[ADDRESS]",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "postalCode": "[PINCODE]",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "[LAT]",
    "longitude": "[LNG]"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "09:00",
      "closes": "19:00"
    }
  ],
  "priceRange": "₹₹₹",
  "servesCuisine": null,
  "areaServed": {
    "@type": "City",
    "name": "Pune"
  }
}
```

### 2. Service (each service page)
Fill in [SERVICE_NAME] and [DESCRIPTION] for each page:
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "[SERVICE_NAME]",
  "name": "[SERVICE_NAME] in Pune",
  "description": "[DESCRIPTION]",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Carmica Auto Detail",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Pune",
      "addressRegion": "Maharashtra",
      "addressCountry": "IN"
    }
  },
  "areaServed": {
    "@type": "City",
    "name": "Pune"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "minPrice": "[MIN]",
      "maxPrice": "[MAX]",
      "priceCurrency": "INR"
    }
  }
}
```

### 3. FAQPage (FAQ sections on any page)
Generate from actual Q&A content on the page:
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[QUESTION]",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[ANSWER]"
      }
    }
  ]
}
```

### 4. BreadcrumbList (all pages except homepage)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "[WEBSITE_URL]"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "[PAGE_NAME]",
      "item": "[PAGE_URL]"
    }
  ]
}
```

## Output Format
Return a complete <script> block ready to paste into <head>:

```html
<script type="application/ld+json">
[JSON here]
</script>
```

For pages needing multiple schemas (e.g. service page with FAQ),
output multiple <script> blocks — one per schema type.

## Validation Note
After generating, check:
- All placeholder values ([PHONE], [ADDRESS] etc.) filled in
- Valid JSON (no trailing commas, all strings quoted)
- Correct @type for the page
