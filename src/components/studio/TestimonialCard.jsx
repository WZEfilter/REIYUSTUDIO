import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Quote, Star } from 'lucide-react';

export default function TestimonialCard({ name, business, image, quote }) {
  return (
    <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1 h-full flex flex-col overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Quote className="w-24 h-24 text-white rotate-12" />
      </div>
      
      <CardContent className="p-8 flex flex-col h-full relative z-10">
        <div className="flex gap-1 mb-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        <p className="text-white/90 mb-8 text-lg leading-relaxed flex-grow font-outfit font-light italic">
          "{quote}"
        </p>
        
        <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10">
          <div>
            <div className="font-bold text-white text-lg font-outfit">
              {name}
            </div>
            <div className="text-sm text-white/60 font-medium">
              {business}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}