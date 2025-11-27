import React from 'react';
import { useLanguage } from './LanguageContext';
import { usePricing } from './PricingContext';

export default function SchemaMarkup() {
  const { getContent } = useLanguage();
  const { monthly, oneTime, formatPrice, currency } = usePricing();

  const pricingParams = {
    monthlyPrice: formatPrice(monthly),
    oneTimePrice: formatPrice(oneTime),
    extraPagePrice: formatPrice(usePricing().extraPage)
  };

  const faqs = getContent('faqs_data', pricingParams) || [];
  
  // Generate Schema Data
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Reiyu Studio",
    "alternateName": "Reiyu Web Design Singapore",
    "url": "https://reiyu.studio",
    "logo": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/763d5a017_ChatGPTImageNov11202509_05_29PM.png",
    "description": "Professional website design agency in Singapore offering affordable, mobile-responsive websites. Custom web design for startups and small businesses.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SG",
      "addressLocality": "Singapore"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+65 9175 2549",
      "contactType": "Customer Service",
      "availableLanguage": ["English", "Chinese", "Malay"]
    },
    "sameAs": [
      "https://wa.me/6591752549"
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Reiyu Studio Web Design",
    "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/763d5a017_ChatGPTImageNov11202509_05_29PM.png",
    "priceRange": `${formatPrice(monthly)} - ${formatPrice(oneTime)}`,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SG",
      "addressLocality": "Singapore"
    },
    "telephone": "+6591752549",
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
    "offers": [
      {
        "@type": "Offer",
        "name": "Monthly Hosting Plan",
        "description": "Professional website with hosting and ongoing support",
        "price": String(monthly),
        "priceCurrency": currency || 'USD',
        "billingIncrement": "monthly"
      },
      {
        "@type": "Offer",
        "name": "One-Time Website Package",
        "description": "Own your website outright with complete source code",
        "price": String(oneTime),
        "priceCurrency": currency || 'USD'
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(serviceSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
    </>
  );
}