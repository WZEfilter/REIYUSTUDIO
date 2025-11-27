import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';


export default function ProjectCard({ title, category, description, images = [], color, scrollableImage = false, url }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };
  
  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };



  return (
    <Card className="group relative overflow-hidden border-0 bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-500 h-full flex flex-col isolate">
      <a 
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block aspect-[4/3] overflow-hidden relative flex-shrink-0"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}

      >
        {images.length > 0 && (
          <>
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
            <img 
              src={images[currentIndex]} 
              alt={`${title} - Image ${currentIndex + 1}`}
              className={`w-full h-full transition-all duration-700 transform group-hover:scale-105 ${
                scrollableImage 
                  ? 'object-cover object-top' 
                  : 'object-cover'
              }`}
              style={
                scrollableImage && isHovering
                  ? {
                      objectFit: 'cover',
                      objectPosition: 'top',
                      animation: 'scrollDownSlow 15s linear infinite',
                    }
                  : {
                      objectFit: 'cover',
                      objectPosition: 'top'
                    }
              }
              loading="lazy"
            />
            
            <style>{`
              @keyframes scrollDownSlow {
                0% { object-position: top; }
                50% { object-position: bottom; }
                100% { object-position: top; }
              }
            `}</style>
            
            {/* Floating Action Button */}
            <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <div className="bg-white/90 backdrop-blur-md text-[#0D3B3B] p-3 rounded-full shadow-lg">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => { e.preventDefault(); goToPrevious(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white z-20 shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5 text-[#0D3B3B]" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => { e.preventDefault(); goToNext(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white z-20 shadow-lg"
                >
                  <ChevronRight className="w-5 h-5 text-[#0D3B3B]" />
                </Button>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => { e.preventDefault(); goToSlide(index); }}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        index === currentIndex ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </a>
      
      <div className="p-8 flex flex-col flex-grow relative">
        {/* Category Tag */}
        <div className="absolute -top-5 left-8">
          <span className="bg-[#0D3B3B] text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
            {category}
          </span>
        </div>

        <div className="mt-2 mb-4">
          <h3 className="text-2xl font-bold text-[#0D3B3B] mb-2 font-outfit">
            {title}
          </h3>
          <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${color}`} />
        </div>
        
        <p className="text-slate-600 leading-relaxed mb-6 flex-grow font-sans">
          {description}
        </p>
        
        {url && (
          <div className="pt-4 border-t border-slate-100">
            <a 
              href={url}
              target="_blank"
              rel="noopener noreferrer"
      
              className="inline-flex items-center text-[#0D3B3B] font-semibold hover:text-[#1a5252] transition-colors group/link"
            >
              View Live Project
              <ArrowUpRight className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}