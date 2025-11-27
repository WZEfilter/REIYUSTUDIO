import React, { createContext, useState, useEffect, useContext } from 'react';

const PricingContext = createContext();

export const PRICING_CONFIG = {
  default: {
    currency: 'USD',
    symbol: 'US$',
    monthly: 49,
    oneTime: 599,
    extraPage: 120,
    monthlyOriginal: 67,
    oneTimeOriginal: 899,
    extraPageMonthly: 10,
    hostingRenewal: 5
    },
    SG: {
    currency: 'SGD',
    symbol: 'S$',
    monthly: 49,
    oneTime: 599,
    extraPage: 120,
    monthlyOriginal: 67,
    oneTimeOriginal: 899,
    extraPageMonthly: 10,
    hostingRenewal: 5
    },
    MY: {
    currency: 'MYR',
    symbol: 'RM',
    monthly: 125,
    oneTime: 1299,
    extraPage: 299,
    monthlyOriginal: 189, // Estimated based on discount ratio
    oneTimeOriginal: 1899, // Estimated based on discount ratio
    extraPageMonthly: 35,
    hostingRenewal: 15
    }
};

export function PricingProvider({ children }) {
  const [pricing, setPricing] = useState(PRICING_CONFIG.default);
  const [loading, setLoading] = useState(true);
  const [countryCode, setCountryCode] = useState('US');

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        // Check if we have stored preference first? 
        // Maybe not, always check IP for location-based pricing unless explicitly overridden (not implementing override for now)
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        if (data.country_code) {
          setCountryCode(data.country_code);
          if (data.country_code === 'SG') {
            setPricing(PRICING_CONFIG.SG);
          } else if (data.country_code === 'MY' || data.country_code === 'ID') {
            setPricing(PRICING_CONFIG.MY);
          } else {
            setPricing(PRICING_CONFIG.default);
          }
        }
      } catch (error) {
        console.error('Failed to fetch location:', error);
        // Default to USD is already set
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
  }, []);

  const formatPrice = (amount) => {
    return `${pricing.symbol}${amount}`;
  };

  return (
    <PricingContext.Provider value={{ ...pricing, loading, countryCode, formatPrice }}>
      {children}
    </PricingContext.Provider>
  );
}

export const usePricing = () => useContext(PricingContext);