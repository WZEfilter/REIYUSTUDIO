import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../components/LanguageContext';

export default function Blog() {
  const { t, getContent } = useLanguage();
  // Get blog posts from the current language data
  const blogPostsData = getContent('blog_data');
  const blogPosts = blogPostsData ? Object.keys(blogPostsData).map(key => ({
    id: key,
    ...blogPostsData[key],
    // Ensure image exists if not in translation data (it is in my write_file)
    image: blogPostsData[key].image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
  })) : [];

  useEffect(() => {
    document.title = "Blog - Website Design Tips & Guides | Reiyu Studio";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Expert insights on website design, development costs, and digital strategy. Learn how to get a professional website for your business without overspending.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Expert insights on website design, development costs, and digital strategy. Learn how to get a professional website for your business without overspending.';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header className="bg-[#0D3B3B] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border-2 border-white rounded-full" />
          <div className="absolute bottom-20 right-20 w-32 h-32 border border-white rounded-3xl rotate-12" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to={createPageUrl('Home')}>
              <Button variant="outline" className="mb-6 border-white/20 text-white hover:bg-white/10">
                {t('blog.backToHome')}
              </Button>
            </Link>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{t('blog.title')}</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              {t('blog.subtitle')}
            </p>
          </motion.div>
        </div>
      </header>

      {/* Blog Posts */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
            >
              <Link to={createPageUrl('BlogPost') + '?id=' + post.id}>
                <div className="grid md:grid-cols-5 gap-6">
                  <div className="md:col-span-2 relative overflow-hidden h-64 md:h-auto">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#0D3B3B] text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-sm text-[#0D3B3B]/60 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-bold text-[#0D3B3B] mb-3 group-hover:text-[#1a5252] transition-colors">
                      {post.title}
                    </h2>
                    
                    <p className="text-[#0D3B3B]/70 mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-[#0D3B3B]">{post.author}</p>
                        <p className="text-sm text-[#0D3B3B]/60">{post.authorRole} • {post.country}</p>
                      </div>
                      
                      <div className="flex items-center gap-2 text-[#0D3B3B] font-semibold group-hover:gap-3 transition-all">
                        {t('blog.readMore')} <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}