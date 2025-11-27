
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function ServiceCard({ icon: Icon, title, description, features, cta, highlight }) {
  const whatsappNumber = '+6586010795'; // Updated WhatsApp number
  const whatsappMessage = encodeURIComponent(`Hi, I would like to know about the ${title}`);
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl border-2 ${
      highlight 
        ? 'border-[#0D3B3B] bg-gradient-to-br from-[#0D3B3B] to-[#1a5252] text-white' 
        : 'border-[#0D3B3B]/20 hover:border-[#0D3B3B]/40'
    }`}>
      {highlight && (
        <div className="absolute top-4 right-4 bg-white text-[#0D3B3B] px-3 py-1 rounded-full text-xs font-semibold">
          Popular
        </div>
      )}
      
      <CardHeader className="pb-4">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
          highlight ? 'bg-white/20' : 'bg-[#0D3B3B]/10'
        }`}>
          <Icon className={`w-7 h-7 ${highlight ? 'text-white' : 'text-[#0D3B3B]'}`} />
        </div>
        <CardTitle className={`text-2xl font-bold ${highlight ? 'text-white' : 'text-[#0D3B3B]'}`}>
          {title}
        </CardTitle>
        <p className={`mt-2 ${highlight ? 'text-white/80' : 'text-[#0D3B3B]/70'}`}>
          {description}
        </p>
      </CardHeader>
      
      <CardContent>
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                highlight ? 'text-white' : 'text-[#0D3B3B]'
              }`} />
              <span className={highlight ? 'text-white/90' : 'text-[#0D3B3B]/80'}>
                {feature}
              </span>
            </li>
          ))}
        </ul>
        
        <a href={whatsappURL} target="_blank" rel="noopener noreferrer">
          <Button 
            className={`w-full rounded-full py-6 text-base font-semibold transition-all ${
              highlight 
                ? 'bg-white text-[#0D3B3B] hover:bg-white/90 shadow-xl hover:shadow-2xl' 
                : 'bg-[#0D3B3B] text-white hover:bg-[#0D3B3B]/90'
            }`}
          >
            {cta}
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}
