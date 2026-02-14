import Script from 'next/script';

const JsonLd = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Atherion Technologies",
    "image": "https://atherion.vercel.app/og-image.jpg", // Replace with actual OG image if available
    "description": "Atherion Technologies delivers lightning-fast websites, custom software, and digital growth strategies.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "NO.3 NARAMADHA STREET EXTN RK NAGAR NEMILICHERY CHROMPET",
      "addressLocality": "Chennai",
      "postalCode": "600044",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 12.9516, // Approx format for Chennai, update if precise
      "longitude": 80.1462
    },
    "url": "https://atherion.vercel.app",
    "telephone": "+917603933715",
    "email": "technologiesatherion@gmail.com",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "sameAs": [
       "https://www.instagram.com/atherion_tech", // Example
       "https://www.linkedin.com/company/atherion-tech" // Example
    ]
  };

  return (
    <Script
      id="json-ld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export default JsonLd;
