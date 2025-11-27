import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../components/LanguageContext';
import { usePricing } from '../components/PricingContext';

export default function BlogPost() {
  const { t, getContent } = useLanguage();
  const { monthly, oneTime, formatPrice } = usePricing();
  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get('id') || 'low-cost-website-guide-2024';
  
  // Get post content from translation context
  const blogData = getContent('blog_data');
  const post = blogData ? blogData[postId] : null;

  // Fallback image if missing in translation data
  const image = post?.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80';

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Reiyu Studio Blog`;
      
      const metaDescription = document.querySelector('meta[name="description"]');
      const description = 'Learn the real difference between one-time payments and monthly subscriptions for websites. Discover which option saves money and makes sense for your business.';
      
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = description;
        document.head.appendChild(meta);
      }
    }

    window.scrollTo(0, 0);
  }, [post]);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* JSON-LD Structured Data for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "author": {
            "@type": "Person",
            "name": post.author,
            "jobTitle": post.authorRole
          },
          "datePublished": "2024-11-16",
          "dateModified": "2024-11-16",
          "publisher": {
            "@type": "Organization",
            "name": "Reiyu Studio",
            "logo": {
              "@type": "ImageObject",
              "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/763d5a017_ChatGPTImageNov11202509_05_29PM.png"
            }
          },
          "description": "A comprehensive guide on getting a professional website without breaking the bank, comparing one-time payments vs monthly subscriptions.",
          "image": image,
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": window.location.href
          }
        })}
      </script>

      {/* Hero Image */}
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src={image} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B3B] to-transparent opacity-60" />
      </div>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-6 -mt-32 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
        >
          {/* Back Button */}
          <Link to={createPageUrl('Blog')}>
            <Button variant="outline" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('blog.backToBlog')}
            </Button>
          </Link>

          {/* Category Badge */}
          <div className="mb-4">
            <span className="bg-[#0D3B3B]/10 text-[#0D3B3B] px-3 py-1 rounded-full text-sm font-semibold">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-[#0D3B3B] mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-[#0D3B3B]/60 mb-8 pb-8 border-b border-[#0D3B3B]/10">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </div>
          </div>

          {/* Author Info */}
          <div className="bg-[#E8E3D8]/30 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-[#0D3B3B] text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
                {post.author.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-bold text-[#0D3B3B] text-lg">{post.author}</p>
                <p className="text-[#0D3B3B]/70 mb-2">{post.authorRole} • {post.country}</p>
                <p className="text-sm text-[#0D3B3B]/60">{post.authorBio}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none prose-headings:text-[#0D3B3B] prose-headings:font-bold prose-p:text-[#0D3B3B]/80 prose-p:leading-relaxed prose-a:text-[#0D3B3B] prose-a:underline prose-strong:text-[#0D3B3B] prose-ul:text-[#0D3B3B]/80 prose-ol:text-[#0D3B3B]/80 prose-li:marker:text-[#0D3B3B]"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* CTA Section */}
          <div className="mt-12 pt-8 border-t border-[#0D3B3B]/10">
            <div className="bg-gradient-to-br from-[#0D3B3B] to-[#1a5252] rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">{t('blog.readyTitle')}</h3>
              <p className="mb-6 text-white/90">
                {t('blog.readySubtitle', { monthlyPrice: formatPrice(monthly), oneTimePrice: formatPrice(oneTime) })}
              </p>
              <a 
                href="https://wa.me/6591752549?text=Hi%2C%20I%20would%20like%20to%20know%20about%20the%20service%20you%20provide%20%3A%29" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button className="bg-white text-[#0D3B3B] hover:bg-white/90 rounded-full px-8 py-6 text-lg font-semibold">
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
                    alt="WhatsApp"
                    className="w-6 h-6 mr-2"
                  />
                  {t('blog.getStartedToday')}
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </article>

      {/* Bottom spacing */}
      <div className="h-24" />
    </div>
  );
}