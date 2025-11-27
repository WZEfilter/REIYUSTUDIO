import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Sparkles, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function PricingCard({ 
  title, 
  price,
  originalPrice,
  period, 
  description, 
  features = [], 
  buttonText = 'Get Free Preview',
  buttonVariant = 'default',
  popular = false,
  highlight = false
}) {
  const whatsappNumber = '6591752549';
  const whatsappMessage = encodeURIComponent(`Hi, I would like to know about the ${title}`);
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl h-full flex flex-col ${
      popular ? 'border-2 border-[#0D3B3B] shadow-xl scale-105' : 'border border-[#0D3B3B]/20'
    }`}>
      {popular && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#0D3B3B] to-[#1a5252] text-white py-2 px-4 text-center text-sm font-semibold flex items-center justify-center gap-2 z-10">
          <Sparkles className="w-4 h-4" />
          Most Popular Choice
        </div>
      )}
      
      <CardHeader className={`${popular ? 'pt-14' : 'pt-6'} pb-4 flex-shrink-0`}>
        <CardTitle className="text-2xl font-bold text-[#0D3B3B] mb-2">
          {title}
        </CardTitle>
        <div className="mb-3">
          <div className="flex items-baseline gap-1">
            {price.match(/^([^\d]+)([\d,.]+)$/) ? (
              <>
                <span className="text-2xl font-bold text-[#0D3B3B]">{price.match(/^([^\d]+)([\d,.]+)$/)[1]}</span>
                <span className="text-5xl font-bold text-[#0D3B3B]">{price.match(/^([^\d]+)([\d,.]+)$/)[2]}</span>
              </>
            ) : (
              <span className="text-5xl font-bold text-[#0D3B3B]">{price}</span>
            )}
            <span className="text-[#0D3B3B]/60 ml-2">/ {period}</span>
          </div>
          {originalPrice && (
            <div className="mt-2">
              <span className="text-lg text-[#0D3B3B]/50 line-through">{originalPrice}</span>
              <span className="ml-2 text-sm font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                Limited Time Offer
              </span>
            </div>
          )}
        </div>
        <p className="text-[#0D3B3B]/70">
          {description}
        </p>
      </CardHeader>
      
      <CardContent className="flex flex-col flex-grow pt-0">
        <ul className="space-y-4 mb-8 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#0D3B3B]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-[#0D3B3B]" />
              </div>
              <span className="text-[#0D3B3B]/80 leading-relaxed flex items-center gap-2 flex-wrap">
                {typeof feature === 'object' ? (
                  <>
                    {feature.text}
                    {feature.tooltip && (
                      <TooltipProvider>
                        <Tooltip delayDuration={0}>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-[#0D3B3B]/40 hover:text-[#0D3B3B] cursor-help transition-colors" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-[250px] p-3 text-xs bg-[#0D3B3B] text-white border-none leading-relaxed">
                            <p>{feature.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </>
                ) : (
                  feature
                )}
              </span>
            </li>
          ))}
        </ul>
        
        <a 
          href={whatsappURL} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="mt-auto"
        >
          <Button 
            className={`w-full rounded-full py-6 text-base font-semibold transition-all flex items-center justify-center gap-2 ${
              highlight 
                ? 'bg-white text-[#0D3B3B] hover:bg-white/90 shadow-xl hover:shadow-2xl' 
                : 'bg-[#0D3B3B] text-white hover:bg-[#0D3B3B]/90'
            }`}
          >
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
              alt="WhatsApp"
              className="w-6 h-6"
            />
            {buttonText}
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}