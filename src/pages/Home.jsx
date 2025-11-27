import React, { useEffect, useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Check, Zap, Heart, ArrowRight, Menu, X, Sparkles, Globe, DollarSign, Palette, HelpCircle, Mail } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import ProjectCard from '../components/studio/ProjectCard';
import TestimonialCard from '../components/studio/TestimonialCard';
import PricingCard from '../components/studio/PricingCard';
import { useLanguage } from '../components/LanguageContext';
import { usePricing } from '../components/PricingContext';
import PageSEO from '../components/PageSEO';
import SchemaMarkup from '../components/SchemaMarkup';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

// Animated section wrapper component
const AnimatedSection = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Easing function - easeInOutCubic
const easeInOutCubic = (t) => {
  return t < 0.5 
    ? 4 * t * t * t 
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { t, getContent } = useLanguage();
  const { monthly, oneTime, extraPage, monthlyOriginal, oneTimeOriginal, extraPageMonthly, hostingRenewal, formatPrice, loading, currency } = usePricing();

  const pricingParams = {
    monthlyPrice: formatPrice(monthly),
    oneTimePrice: formatPrice(oneTime),
    extraPagePrice: formatPrice(extraPage),
    extraPageMonthlyPrice: formatPrice(extraPageMonthly),
    hostingRenewalPrice: formatPrice(hostingRenewal)
  };

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Load Fonts (Outfit & Plus Jakarta Sans)
  // SEO tags are now handled by PageSEO component
  useEffect(() => {
    // Load Fonts
    const fontLink = document.querySelector('link[href*="fonts.googleapis.com"]');
    if (!fontLink) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Setup IntersectionObserver for active section tracking
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-100px 0px -66%',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    const sections = ['hero', 'portfolio', 'pricing', 'about', 'faq', 'contact'];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Enhanced smooth scroll function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (!element) return;

    // Close mobile menu
    setIsMenuOpen(false);

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Instant scroll for reduced motion preference
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'instant' });
      
      // Update URL and focus
      window.history.pushState(null, '', `#${id}`);
      const heading = element.querySelector('h1, h2, h3');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
      return;
    }

    // Calculate positions and distance
    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    const startPosition = window.pageYOffset;
    const distance = offsetPosition - startPosition;
    
    // Scale duration based on distance (600-800ms)
    const baseTime = 600;
    const maxTime = 800;
    const distanceThreshold = 2000;
    const duration = Math.min(
      maxTime,
      baseTime + (Math.abs(distance) / distanceThreshold) * (maxTime - baseTime)
    );

    let startTime = null;

    // Animation function
    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // Apply easing
      const easedProgress = easeInOutCubic(progress);
      
      // Calculate new position
      const newPosition = startPosition + (distance * easedProgress);
      window.scrollTo(0, newPosition);

      if (progress < 1) {
        requestAnimationFrame(animation);
      } else {
        // Update URL hash
        window.history.pushState(null, '', `#${id}`);
        
        // Move focus to heading for accessibility
        const heading = element.querySelector('h1, h2, h3');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
          // Remove tabindex after focus for proper tab order
          setTimeout(() => heading.removeAttribute('tabindex'), 100);
        }
      }
    };

    requestAnimationFrame(animation);
  };

  // Handle clicks on elements with data-scroll attribute
  useEffect(() => {
    const handleScrollClick = (e) => {
      const target = e.target.closest('[data-scroll]');
      if (target) {
        e.preventDefault();
        const sectionId = target.getAttribute('data-scroll');
        scrollToSection(sectionId);
      }
    };

    document.addEventListener('click', handleScrollClick);
    return () => document.removeEventListener('click', handleScrollClick);
  }, []);

  const whatsappNumber = '6591752549';
  const whatsappMessage = encodeURIComponent('Hi, I would like to know about the service you provide :)');
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Get dynamic content from translations
  const projectsContent = getContent('projects') || [];
  const projects = projectsContent.map((project, index) => ({
    ...project,
    // Wait, I didn't include images in the translation file. I need to merge them.
    images: [
      ['https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_1000,g_north/v1762865889/screencapture-cafe-botanica-3ed675f0-base44-app-2025-11-11-01_45_30_lqgbgt.png'],
      ['https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_800,g_north/v1762865884/screencapture-apex-education-hub-efd74358-base44-app-2025-11-11-01_45_43_v9kbt7.png'],
      ['https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_800,g_north/v1762865888/screencapture-realty-b19967fe-base44-app-home-2025-11-11-01_46_25_ci08tc.png'],
      ['https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_600,g_north/v1762865882/screencapture-crypto-vault-2224b72c-base44-app-2025-11-11-01_46_09_wtir66.png']
    ][index],
    color: [
      'from-amber-500 to-orange-600',
      'from-orange-500 to-pink-500',
      'from-blue-500 to-cyan-600',
      'from-purple-500 to-pink-600'
    ][index],
    scrollableImage: true,
    url: [
      'https://cafebotanica.store',
      'https://apexeducationcentre.site',
      'https://realtyrys.site',
      'https://cryptovault.skin'
    ][index]
  }));

  const testimonialsContent = getContent('testimonials_data', pricingParams) || [];
  const testimonials = testimonialsContent.map((t, index) => ({
    ...t,
    image: [
      'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/9841c7d39_1-873b225f.jpg',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
      'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/0c42b3762_2-873b225f.jpg'
    ][index]
  }));

  const faqs = getContent('faqs_data', pricingParams) || [];

  return (
    <div className="bg-[#FAFAF9] font-sans" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        h1, h2, h3, h4, h5, h6 { font-family: 'Outfit', sans-serif; }
        .font-outfit { font-family: 'Outfit', sans-serif; }
      `}</style>

      {/* Sale Banner */}
      <motion.div 
        className="fixed top-0 left-0 right-0 bg-red-600 text-white py-3 px-4 text-center z-[60] shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="text-sm sm:text-base font-bold">
            {t('sale.text', pricingParams)}
          </p>
        </div>
      </motion.div>

      {/* Dynamic SEO & Schema Markup */}
      <PageSEO activeSection={activeSection} />
      <SchemaMarkup />

      {/* Navigation */}
      <nav 
        className={`fixed top-12 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#0D3B3B]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3 cursor-pointer" 
              onClick={() => scrollToSection('hero')}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/763d5a017_ChatGPTImageNov11202509_05_29PM.png"
                alt="Reiyu Studio - Professional Website Design Singapore"
                className="h-10 w-10 object-contain"
                width="40"
                height="40"
              />
              <span className="text-white font-bold text-xl transition-colors">Reiyu Studio</span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['portfolio', 'pricing', 'about', 'faq', 'contact'].map((item, index) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-white transition-colors font-medium capitalize relative ${
                    activeSection === item ? 'text-[#E8E3D8]' : 'hover:text-[#E8E3D8]'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  aria-label={`Navigate to ${item} section`}
                >
                  {t(`nav.${item}`)}
                  {activeSection === item && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#E8E3D8]"
                      layoutId="activeSection"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
              <Link to={createPageUrl('Blog')}>
                <motion.button
                  className="text-white hover:text-[#E8E3D8] transition-colors font-medium"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {t('nav.blog')}
                </motion.button>
              </Link>
              <motion.a 
                href={whatsappURL} 
                target="_blank" 
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                aria-label="Contact us on WhatsApp"
              >
                <Button className="bg-[#E8E3D8] hover:bg-[#E8E3D8]/90 text-[#0D3B3B] rounded-full px-6 shadow-lg hover:shadow-xl transition-all font-semibold">
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
                    alt="WhatsApp"
                    className="w-5 h-5 mr-2"
                    width="20"
                    height="20"
                  />
                  {t('nav.getStarted')}
                </Button>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div 
              className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4 space-y-3"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <button 
                onClick={() => scrollToSection('portfolio')} 
                className={`block w-full text-left font-medium ${
                  activeSection === 'portfolio' ? 'text-[#E8E3D8]' : 'text-white hover:text-[#E8E3D8]'
                }`}
              >
                {t('nav.portfolio')}
              </button>
              <button 
                onClick={() => scrollToSection('pricing')} 
                className={`block w-full text-left font-medium ${
                  activeSection === 'pricing' ? 'text-[#E8E3D8]' : 'text-white hover:text-[#E8E3D8]'
                }`}
              >
                {t('nav.pricing')}
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className={`block w-full text-left font-medium ${
                  activeSection === 'about' ? 'text-[#E8E3D8]' : 'text-white hover:text-[#E8E3D8]'
                }`}
              >
                {t('nav.about')}
              </button>
              <button 
                onClick={() => scrollToSection('faq')} 
                className={`block w-full text-left font-medium ${
                  activeSection === 'faq' ? 'text-[#E8E3D8]' : 'text-white hover:text-[#E8E3D8]'
                }`}
              >
                {t('nav.faq')}
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className={`block w-full text-left font-medium ${
                  activeSection === 'contact' ? 'text-[#E8E3D8]' : 'text-white hover:text-[#E8E3D8]'
                }`}
              >
                {t('nav.contact')}
              </button>
              <Link to={createPageUrl('Blog')} className="block w-full text-left font-medium text-white hover:text-[#E8E3D8]">
                {t('nav.blog')}
              </Link>
              <a 
                href={whatsappURL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block"
              >
                <Button className="w-full bg-[#E8E3D8] hover:bg-[#E8E3D8]/90 text-[#0D3B3B] rounded-full font-semibold">
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
                    alt="WhatsApp"
                    className="w-5 h-5 mr-2"
                    width="20"
                    height="20"
                  />
                  {t('nav.getStarted')}
                </Button>
              </a>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <header id="hero" ref={heroRef} className="min-h-screen relative overflow-hidden bg-[#0D3B3B] pt-12">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-5 mix-blend-overlay pointer-events-none" />
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div 
            className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#E8E3D8]/20 blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-[#E8E3D8]/10 blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, -30, 0],
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          
          {/* Decorative geometric patterns */}
          <div className="absolute top-20 left-10 w-32 h-32 border-2 border-[#E8E3D8]/20 rounded-3xl rotate-12" />
          <div className="absolute bottom-40 right-20 w-24 h-24 border-2 border-[#E8E3D8]/20 rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-40 h-40 border border-[#E8E3D8]/15 rounded-2xl -rotate-12" />
          <motion.div 
            className="absolute top-1/3 right-1/4 w-20 h-20 border-2 border-[#E8E3D8]/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Floating dots pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-[20%] left-[10%] w-3 h-3 bg-[#E8E3D8] rounded-full" />
            <div className="absolute top-[40%] left-[15%] w-4 h-4 bg-[#E8E3D8] rounded-full" />
            <div className="absolute top-[60%] left-[8%] w-2 h-2 bg-[#E8E3D8] rounded-full" />
            <div className="absolute top-[30%] right-[12%] w-3 h-3 bg-[#E8E3D8] rounded-full" />
            <div className="absolute top-[70%] right-[18%] w-4 h-4 bg-[#E8E3D8] rounded-full" />
            <div className="absolute bottom-[20%] right-[25%] w-2 h-2 bg-[#E8E3D8] rounded-full" />
            <div className="absolute top-[80%] left-[30%] w-3 h-3 bg-[#E8E3D8] rounded-full" />
            <div className="absolute top-[15%] right-[40%] w-2 h-2 bg-[#E8E3D8] rounded-full" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center min-h-[calc(100vh-10rem)] sm:min-h-[calc(100vh-12rem)]">
            {/* Left Column - Text Content */}
            <motion.article
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 lg:order-1"
            >
              {/* Badge */}
               <motion.div
                initial={{ opacity: 0, y: 20, rotate: -5 }}
                animate={{ opacity: 1, y: 0, rotate: -3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-6 sm:mb-8"
              >
                <div className="bg-[#E8E3D8] text-[#0D3B3B] px-6 sm:px-8 py-3 sm:py-4 rounded-2xl sm:rounded-3xl font-bold text-base sm:text-lg shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform cursor-default">
                  {t('hero.badge')}
                </div>
              </motion.div>

              {/* Main Heading */}
              <motion.h1 
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 sm:mb-8 leading-[0.95]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <span dangerouslySetInnerHTML={{ __html: t('hero.title', pricingParams) }}></span>{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#E8E3D8]">{t('hero.reality', pricingParams)}</span>
                  <svg className="absolute -bottom-2 left-0 w-full h-6 text-[#E8E3D8]" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <motion.path 
                      d="M2.00025 7.00005C34.9566 2.50731 127.237 -5.50701 198.002 5.00005" 
                      stroke="currentColor" 
                      strokeWidth="3" 
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p 
                className="text-lg sm:text-xl text-white/70 mb-8 sm:mb-10 max-w-lg leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                {t('hero.description', pricingParams)}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <a 
                  href={whatsappURL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full sm:w-auto"
                >
                  <Button className="w-full sm:w-auto bg-[#E8E3D8] hover:bg-[#E8E3D8]/90 text-[#0D3B3B] rounded-full px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg font-bold shadow-2xl hover:shadow-[0_20px_60px_rgba(232,227,216,0.4)] transition-all group flex items-center justify-center gap-3">
                    <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
                      alt="WhatsApp"
                      className="w-5 h-5 sm:w-6 sm:h-6"
                      width="20"
                      height="20"
                    />
                    {t('hero.ctaPreview')}
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <Button 
                  variant="outline" 
                  className="w-full sm:w-auto border-2 border-[#E8E3D8] bg-[#E8E3D8] text-[#0D3B3B] hover:bg-[#E8E3D8]/90 rounded-full px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg font-semibold transition-all backdrop-blur-sm"
                  onClick={() => scrollToSection('portfolio')}
                >
                  {t('hero.ctaPortfolio')}
                </Button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div 
                className="mt-8 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-8 text-white/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#E8E3D8]" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium">{t('hero.trust.fast')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#E8E3D8]" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium">{t('hero.trust.projects')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#E8E3D8]" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium">{t('hero.trust.affordable')}</span>
                </div>
              </motion.div>
            </motion.article>

            {/* Right Column - Visual Portfolio Preview */}
            <motion.aside
              className="relative order-1 lg:order-2 h-[500px] sm:h-[600px] flex items-center justify-center perspective-[1000px]"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              aria-label="Portfolio preview"
            >
              {/* Main Central Image - Cafe */}
              <motion.div
                className="relative z-20 w-[260px] sm:w-[320px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10"
                style={{ rotateY: -5, rotateX: 5 }}
                animate={{ 
                  y: [0, -15, 0],
                  rotateY: [-5, 0, -5] 
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.05, rotateY: 0, rotateX: 0 }}
              >
                <img 
                  src="https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_1000,g_north/v1762865889/screencapture-cafe-botanica-3ed675f0-base44-app-2025-11-11-01_45_30_lqgbgt.png" 
                  alt="Cafe Botanica"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Top Right - Apex */}
              <motion.div
                className="absolute top-10 right-0 sm:right-10 z-10 w-[200px] sm:w-[240px] aspect-square rounded-2xl overflow-hidden shadow-xl border-2 border-white/10 opacity-90"
                style={{ rotateY: 10, rotateX: 5 }}
                animate={{ 
                  y: [0, 20, 0],
                  rotateY: [10, 15, 10]
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                whileHover={{ scale: 1.1, zIndex: 30, opacity: 1 }}
              >
                <img 
                  src="https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_800,g_north/v1762865884/screencapture-apex-education-hub-efd74358-base44-app-2025-11-11-01_45_43_v9kbt7.png" 
                  alt="Apex Education"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Bottom Left - Crypto (Swapped) */}
              <motion.div
                className="absolute bottom-10 left-0 sm:left-10 z-30 w-[180px] sm:w-[220px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10"
                style={{ rotateY: -5, rotateX: -5 }}
                animate={{ 
                  y: [0, -25, 0],
                  rotateY: [-5, 0, -5]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                whileHover={{ scale: 1.1, zIndex: 30 }}
              >
                <img 
                  src="https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_600,g_north/v1762865882/screencapture-crypto-vault-2224b72c-base44-app-2025-11-11-01_46_09_wtir66.png" 
                  alt="CryptoVault"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating Realty - Small Decor (Swapped) */}
              <motion.div
                className="absolute top-1/2 right-[10%] z-40 w-[140px] aspect-square rounded-xl overflow-hidden shadow-lg border border-white/20"
                animate={{ 
                  y: [0, 15, 0],
                  x: [0, -10, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                whileHover={{ scale: 1.1, zIndex: 50 }}
              >
                <img 
                  src="https://res.cloudinary.com/dtqqyvkgk/image/upload/c_fill,w_800,h_800,g_north/v1762865888/screencapture-realty-b19967fe-base44-app-home-2025-11-11-01_46_25_ci08tc.png" 
                  alt="Realty Plus"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating Badge */}
               <motion.div
                className="absolute bottom-[15%] right-[20%] bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-2xl z-50 flex items-center gap-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
              >
                <Sparkles className="w-4 h-4 text-[#E8E3D8]" />
                <span>{t('hero.featuredWork')}</span>
              </motion.div>
            </motion.aside>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/40 text-sm font-medium flex flex-col items-center gap-2"
          >
            <span>{t('hero.scroll')}</span>
            <ArrowRight className="w-4 h-4 rotate-90" />
          </motion.div>
        </motion.div>
      </header>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 sm:py-24 bg-[#F4F4F5] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30 mix-blend-multiply pointer-events-none" />
        {/* Background glows - deepest layer */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <motion.div
            className="absolute top-1/2 right-0 w-[700px] h-[700px] bg-[#0D3B3B]/25 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-20 left-0 w-[600px] h-[600px] bg-[#0D3B3B]/20 rounded-full blur-2xl"
            animate={{ 
              scale: [1, 1.4, 1],
              x: [0, -40, 0]
            }}
            transition={{ 
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-0 right-20 w-[500px] h-[500px] bg-white/60 rounded-full blur-xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.6, 0.8, 0.6]
            }}
            transition={{ 
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-1/4 left-1/3 w-[550px] h-[550px] bg-white/45 rounded-full blur-2xl"
            animate={{ 
              scale: [1, 1.25, 1],
              opacity: [0.45, 0.65, 0.45]
            }}
            transition={{ 
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/3 w-[450px] h-[450px] bg-[#0D3B3B]/18 rounded-full blur-2xl"
            animate={{ 
              scale: [1, 1.35, 1],
              opacity: [0.18, 0.3, 0.18]
            }}
            transition={{ 
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
        </div>
        
        {/* Geometric patterns - middle layer */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <motion.div 
            className="absolute top-40 right-40 w-48 h-48 border-4 border-[#0D3B3B]/30 rounded-2xl"
            animate={{ 
              scale: [1, 1.15, 1]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-40 left-10 w-40 h-40 border-4 border-[#0D3B3B]/30 rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-1/3 left-10 w-56 h-56 border-4 border-[#0D3B3B]/25 rounded-3xl"
            style={{ transform: 'rotate(-12deg)' }}
            animate={{ 
              y: [0, -40, 0]
            }}
            transition={{ 
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-20 right-1/4 w-36 h-36 bg-[#0D3B3B]/15 rounded-xl"
            style={{ transform: 'rotate(45deg)' }}
            animate={{ 
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-20 right-1/4 w-52 h-52 border-3 border-[#0D3B3B]/25 rounded-2xl"
            style={{ transform: 'rotate(12deg)' }}
            animate={{ 
              x: [0, 30, 0]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/3 left-1/3 w-44 h-44 border-3 border-[#0D3B3B]/20 rounded-xl"
            animate={{ 
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-1/2 right-10 w-48 h-48 border-3 border-[#0D3B3B]/20 rounded-full"
            animate={{ 
              scale: [1, 1.25, 1],
              opacity: [0.2, 0.35, 0.2]
            }}
            transition={{ 
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        
        {/* Scattered decorative dots - top layer */}
        <div className="absolute inset-0 z-0 opacity-50" aria-hidden="true">
          <motion.div 
            className="absolute top-[20%] left-[25%] w-6 h-6 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-[65%] left-[80%] w-7 h-7 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          />
          <motion.div 
            className="absolute top-[45%] right-[15%] w-5 h-5 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div 
            className="absolute bottom-[35%] left-[60%] w-6 h-6 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5
            }}
          />
          <motion.div 
            className="absolute top-[75%] right-[50%] w-5 h-5 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div 
            className="absolute top-[10%] left-[50%] w-6 h-6 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8
            }}
          />
          <motion.div 
            className="absolute bottom-[10%] right-[35%] w-5 h-5 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.2
            }}
          />
          <motion.div 
            className="absolute top-[35%] left-[15%] w-6 h-6 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.6, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D3B3B] mb-3 sm:mb-4">
                {t('portfolio.title')}
              </h2>
              <p className="text-lg sm:text-xl text-[#0D3B3B]/70">
                {t('portfolio.subtitle')}
              </p>
            </div>
          </AnimatedSection>

          <motion.div 
            className="grid sm:grid-cols-2 gap-4 sm:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 sm:py-24 bg-white relative overflow-hidden">
        {/* Background layer - behind everything */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <motion.div
            className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-[#0D3B3B]/15 rounded-full blur-3xl"
            animate={{ 
              x: [0, -80, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-20 right-0 w-[600px] h-[600px] bg-[#E8E3D8]/60 rounded-full blur-3xl"
            animate={{ 
              x: [0, 60, 0],
              y: [0, 40, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#E8E3D8]/40 rounded-full blur-2xl"
            animate={{ 
              scale: [1, 1.4, 1],
              opacity: [0.4, 0.6, 0.4]
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>
        
        {/* Decorative elements - in front but behind cards */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <motion.div 
            className="absolute top-10 right-10 w-64 h-64 border-4 border-[#0D3B3B]/25 rounded-full"
            animate={{ 
              scale: [1, 1.15, 1]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-20 left-20 w-72 h-72 bg-[#E8E3D8]/50 rounded-3xl"
            style={{ transform: 'rotate(45deg)' }}
            animate={{ 
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-1/3 right-1/3 w-56 h-56 border-4 border-[#E8E3D8]/40 rounded-2xl"
            style={{ transform: 'rotate(12deg)' }}
            animate={{ 
              y: [0, -30, 0]
            }}
            transition={{ 
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/3 left-1/4 w-48 h-48 border-3 border-[#0D3B3B]/20 rounded-3xl"
            style={{ transform: 'rotate(-12deg)' }}
            animate={{ 
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-1/2 left-10 w-40 h-40 border-4 border-[#0D3B3B]/30 rounded-xl"
            animate={{ 
              scale: [1, 1.15, 1]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-40 right-10 w-52 h-52 border-3 border-[#E8E3D8]/45 rounded-2xl"
            animate={{ 
              x: [0, 20, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-20 left-1/3 w-32 h-32 bg-[#0D3B3B]/10 rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ 
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        
        {/* Scattered dots - visible layer */}
        <div className="absolute inset-0 z-0 opacity-50" aria-hidden="true">
          <motion.div 
            className="absolute top-[25%] left-[15%] w-6 h-6 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-[60%] left-[85%] w-7 h-7 bg-[#E8E3D8] rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          />
          <motion.div 
            className="absolute top-[40%] right-[20%] w-5 h-5 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div 
            className="absolute bottom-[30%] left-[70%] w-6 h-6 bg-[#E8E3D8] rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5
            }}
          />
          <motion.div 
            className="absolute top-[70%] left-[40%] w-5 h-5 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div 
            className="absolute top-[15%] left-[50%] w-6 h-6 bg-[#E8E3D8] rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8
            }}
          />
          <motion.div 
            className="absolute bottom-[15%] right-[40%] w-5 h-5 bg-[#0D3B3B] rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.2
            }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D3B3B] mb-3 sm:mb-4">
                {t('pricing.title')}
              </h2>
              <p className="text-lg sm:text-xl text-[#0D3B3B]/70">
                {t('pricing.subtitle')}
              </p>
            </div>
          </AnimatedSection>

          <motion.div 
            className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={scaleIn}>
              <PricingCard
                title={t('pricing.oneTime.title')}
                price={formatPrice(oneTime)}
                originalPrice={formatPrice(oneTimeOriginal)}
                period={t('pricing.oneTime.period')}
                description={t('pricing.oneTime.description')}
                features={getContent('pricing.oneTime.features', pricingParams)}
                buttonText={t('pricing.oneTime.button')}
                buttonVariant="outline"
              />
            </motion.div>
            <motion.div variants={scaleIn} transition={{ delay: 0.1 }}>
              <PricingCard
                title={t('pricing.monthly.title')}
                price={formatPrice(monthly)}
                originalPrice={formatPrice(monthlyOriginal)}
                period={t('pricing.monthly.period')}
                description={t('pricing.monthly.description')}
                features={getContent('pricing.monthly.features', pricingParams)}
                buttonText={t('pricing.monthly.button')}
                buttonVariant="default"
                popular={true}
              />
            </motion.div>
          </motion.div>

          <AnimatedSection delay={0.3}>
            <div className="text-center mt-8 sm:mt-12">
              <p className="text-[#0D3B3B]/60 mb-4">{t('pricing.question')}</p>
              <a 
                href={whatsappURL} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-[#0D3B3B] hover:bg-[#0D3B3B]/90 text-white rounded-full px-6 py-3">
                    <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
                      alt="WhatsApp"
                      className="w-5 h-5 mr-2"
                      width="20"
                      height="20"
                    />
                    {t('pricing.chatWithUs')}
                  </Button>
                </motion.div>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-[#0D3B3B] relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: "linear"
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
          aria-hidden="true"
        />
        
        {/* Additional decorative elements */}
        <motion.div 
          className="absolute top-10 left-10 w-32 h-32 border-2 border-white/10 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-40 h-40 border border-white/10 rounded-3xl"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        />
        <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-white/5 rounded-2xl rotate-12" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <AnimatedSection>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
                {t('testimonials.title')}
              </h2>
              <p className="text-lg sm:text-xl text-white/70">
                {t('testimonials.subtitle')}
              </p>
            </div>
          </AnimatedSection>

          <motion.div 
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
              >
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-24 bg-[#FAFAF9] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="grid md:grid-cols-2 gap-12 sm:gap-16 items-center">
            <motion.article
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D3B3B] mb-4 sm:mb-6">
                {t('about.title')}
              </h2>
              <p className="text-base sm:text-lg text-[#0D3B3B]/70 mb-4 sm:mb-6">
                {t('about.p1')}
              </p>
              <p className="text-base sm:text-lg text-[#0D3B3B]/70 mb-6 sm:mb-8">
                {t('about.p2')}
              </p>
              <motion.div 
                className="space-y-3 sm:space-y-4"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {[
                  { icon: Globe, title: t('about.features.modern.title'), desc: t('about.features.modern.desc') },
                  { icon: DollarSign, title: t('about.features.affordability.title'), desc: t('about.features.affordability.desc') },
                  { icon: Palette, title: t('about.features.custom.title'), desc: t('about.features.custom.desc') }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start gap-3"
                    variants={fadeInUp}
                  >
                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0D3B3B] mt-1 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-[#0D3B3B] mb-1 text-sm sm:text-base">{item.title}</h3>
                      <p className="text-[#0D3B3B]/70 text-sm sm:text-base">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.article>
            <motion.aside 
              className="relative"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Company information"
            >
              <motion.div 
                className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-white flex items-center justify-center p-8 sm:p-12"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/abe32a755_file_00000000606072098f3b42e6a69b720c1.png"
                  alt="Reiyu Studio - Singapore web design agency workspace"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </motion.div>
              <motion.div 
                className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-[#0D3B3B] text-white p-4 sm:p-6 rounded-xl shadow-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div className="text-3xl sm:text-4xl font-bold mb-1">100+</div>
                <div className="text-xs sm:text-sm opacity-90">{t('about.happyClients')}</div>
              </motion.div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D3B3B] mb-3 sm:mb-4">
                {t('faq.title')}
              </h2>
              <p className="text-lg sm:text-xl text-[#0D3B3B]/70">
                {t('faq.subtitle')}
              </p>
            </div>
          </AnimatedSection>

          <motion.div 
            className="max-w-3xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <AccordionItem 
                    value={`item-${index}`} 
                    className="bg-[#FAFAF9] rounded-2xl border border-[#0D3B3B]/10 px-6 sm:px-8 data-[state=open]:bg-white data-[state=open]:shadow-md transition-all duration-300"
                  >
                    <AccordionTrigger className="text-lg sm:text-xl font-bold text-[#0D3B3B] hover:no-underline py-6 text-left [&[data-state=open]>svg]:rotate-180">
                      <span className="flex items-start gap-3 pr-4">
                        <HelpCircle className="w-6 h-6 text-[#0D3B3B] flex-shrink-0 mt-0.5 opacity-50" aria-hidden="true" />
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-base sm:text-lg text-[#0D3B3B]/70 leading-relaxed pb-6 pl-9">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>

          <AnimatedSection delay={0.3}>
            <div className="text-center mt-12 sm:mt-16">
              <p className="text-[#0D3B3B]/70 mb-4 text-base sm:text-lg">
                {t('faq.moreQuestions')}
              </p>
              <a 
                href={whatsappURL} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-[#0D3B3B] hover:bg-[#0D3B3B]/90 text-white rounded-full px-8 py-6 text-base sm:text-lg font-semibold">
                    <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
                      alt="WhatsApp"
                      className="w-5 h-5 mr-2"
                      width="20"
                      height="20"
                    />
                    {t('faq.askUs')}
                  </Button>
                </motion.div>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 bg-gradient-to-br from-[#0D3B3B] to-[#1a5252] text-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ 
            rotate: [0, 360],
          }}
          transition={{ 
            duration: 50,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
            backgroundSize: '80px 80px'
          }}
          aria-hidden="true"
        />
        
        {/* Glowing orbs */}
        <motion.div 
          className="absolute top-20 left-20 w-40 h-40 bg-[#E8E3D8]/10 rounded-full blur-2xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-56 h-56 bg-[#E8E3D8]/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          aria-hidden="true"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                {t('contact.title')}
              </h2>
              <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
                {t('contact.subtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 items-stretch">
              {/* WhatsApp Card - Primary Emphasis */}
              <motion.a 
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="bg-[#25D366] text-white p-8 rounded-3xl h-full flex flex-col items-center justify-center text-center shadow-[0_20px_50px_rgba(37,211,102,0.3)] relative overflow-hidden border-4 border-white/10">
                  <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                  {/* Decorative elements */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/5 rounded-full blur-3xl" />
                  
                  <div className="relative z-10">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/7b0ce7792_WhatsApp.png" 
                        alt="WhatsApp"
                        className="w-10 h-10"
                      />
                    </div>
                    <h3 className="text-3xl font-bold mb-1 tracking-tight">WhatsApp</h3>
                    <p className="text-white/90 mb-8 font-semibold text-lg tracking-wide">+65 9175 2549</p>
                    
                    <span className="inline-flex items-center gap-2 font-bold bg-white text-[#128C7E] px-8 py-4 rounded-full shadow-lg group-hover:gap-3 group-hover:shadow-xl transition-all transform group-hover:-translate-y-1">
                      {t('contact.whatsappBtnMobile')} <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                </div>
              </motion.a>

              {/* Email Card */}
              <a 
                href="mailto:info@reiyustudio.com"
                className="block group"
              >
                <motion.div 
                  className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl h-full flex flex-col items-center justify-center text-center hover:bg-white/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Email Us</h3>
                  <p className="text-white/70 mb-6">info@reiyustudio.com</p>
                  <span className="inline-flex items-center gap-2 font-medium text-[#E8E3D8] group-hover:text-white transition-colors">
                    Send an email <ArrowRight className="w-4 h-4" />
                  </span>
                </motion.div>
              </a>
            </div>

            <motion.div 
              className="mt-12 pt-8 border-t border-white/10 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-white/60 text-sm">
                {t('contact.responseTime')}
              </p>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer 
        className="bg-[#0D3B3B] text-white py-8 sm:py-12"
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910813eea3ff26831f0de66/763d5a017_ChatGPTImageNov11202509_05_29PM.png"
                alt="Reiyu Studio"
                className="h-8 w-8 object-contain"
                width="32"
                height="32"
              />
              <span className="font-bold text-base sm:text-lg">Reiyu Studio</span>
            </motion.div>
            
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-white/70" aria-label="Footer navigation">
              {['portfolio', 'pricing', 'about', 'faq'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="hover:text-white transition-colors capitalize"
                  whileHover={{ scale: 1.1 }}
                  aria-label={`Navigate to ${item} section`}
                >
                  {t(`nav.${item}`)}
                </motion.button>
              ))}
              <Link to={createPageUrl('Blog')} className="hover:text-white transition-colors">
                {t('nav.blog')}
              </Link>
              <Link to={createPageUrl('PrivacyPolicy')} className="hover:text-white transition-colors">
                {t('footer.privacy')}
              </Link>
              <Link to={createPageUrl('TermsOfService')} className="hover:text-white transition-colors">
                {t('footer.terms')}
              </Link>
            </nav>
            
            <p className="text-xs sm:text-sm text-white/60">
              {t('footer.rights')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}