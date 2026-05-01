'use client';
// Force rebuild comment

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BriefcaseBusiness,
  FileText,
  BadgeCheck,
  Users2,
  MonitorSmartphone,
  Stamp,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Mail,
  MapPin,
  Menu,
  X,
  MessageSquare,
  ChevronRight,
  Globe2,
  Award,
  Building
} from 'lucide-react';

// --- Components ---

// Typewriter Effect
const Typewriter = ({ words }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  // Typing effect
  useEffect(() => {
    if (index === words.length) {
      setIndex(0);
      return;
    }

    if (!words[index]) return;

    if (
      subIndex === words[index].length + 1 &&
      !reverse
    ) {
      setTimeout(() => setReverse(true), 1500);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : 100, parseInt(Math.random() * 50)));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="text-[#F97316]">
      {words[index] ? words[index].substring(0, subIndex) : ""}
      <span className={`${blink ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
    </span>
  );
};

// Fade In Component for Scroll Reveals
const FadeIn = ({ children, delay = 0, direction = 'up', className = '' }) => {
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// --- Main Page ---

export default function Dashboard() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');

  // Handle scroll for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent('Hello, I would like to get in touch with TUWA Services.');
    window.open(`https://wa.me/97477323214?text=${text}`, '_blank');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(`New Lead Request\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}`);
    window.open(`https://wa.me/97477323214?text=${text}`, '_blank');
  };

  const services = [
    {
      title: 'Company Formation Qatar',
      icon: <BriefcaseBusiness className="w-6 h-6 text-white" />,
      desc: 'Start strong with complete company registration. From choosing the structure to securing licenses.',
    },
    {
      title: 'PRO Services Qatar',
      icon: <Users2 className="w-6 h-6 text-white" />,
      desc: 'Smooth government interactions through visa processing, document attestation, and mandoob services.',
    },
    {
      title: 'Translation Services Qatar',
      icon: <FileText className="w-6 h-6 text-white" />,
      desc: 'Accurate, court-certified legal translation services accepted by all authorities in Qatar.',
    },
    {
      title: 'Debt Clearance Qatar',
      icon: <BadgeCheck className="w-6 h-6 text-white" />,
      desc: 'Professional debt clearance and settlement services, helping you resolve financial obligations legally.',
    },
    {
      title: 'Hukoomi Services Qatar',
      icon: <MonitorSmartphone className="w-6 h-6 text-white" />,
      desc: 'Seamless navigation of Qatar\'s e-government portal for all your corporate and personal needs.',
    },
    {
      title: 'Certificate Attestation',
      icon: <Stamp className="w-6 h-6 text-white" />,
      desc: 'Fast and reliable attestation from ministries, embassies, and notaries worldwide.',
    },
  ];

  return (
    <div className="min-h-screen font-sans bg-white text-gray-900 selection:bg-[#F97316] selection:text-white">
      {/* Sticky Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <Image 
              src="/tuwa logo png-01.png" 
              alt="TUWA Logo" 
              width={140} 
              height={50} 
              className={`transition-all duration-300 ${isScrolled ? 'filter-none' : 'brightness-0 invert'} object-contain`} 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#services" className={`font-medium hover:text-[#F97316] transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'}`}>Services</Link>
            <Link href="#about" className={`font-medium hover:text-[#F97316] transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'}`}>About Us</Link>
            <Link href="#contact" className={`font-medium hover:text-[#F97316] transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'}`}>Contact</Link>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#F97316] hover:bg-[#EA580C] text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get a Quote
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden p-2 ${isScrolled ? 'text-gray-900' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white shadow-xl border-t absolute top-full left-0 right-0 overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                <Link href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 font-medium text-lg">Services</Link>
                <Link href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 font-medium text-lg">About Us</Link>
                <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 font-medium text-lg">Contact</Link>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-[#1E3A8A] text-white px-6 py-3 rounded-lg font-semibold w-full"
                >
                  Get a Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#1E3A8A]">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
           <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40V0H40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Hero Text */}
            <div className="w-full lg:w-1/2">
              <FadeIn direction="up">
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-[#F97316] animate-pulse"></span>
                  <span className="text-sm font-medium text-white tracking-wide uppercase">Business Services in Qatar</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  Best Business Consulting Company for <br/>
                  <Typewriter words={['Company Formation', 'PRO Services', 'Legal Translation', 'Debt Clearance']} />
                </h1>
                
                <p className="text-lg text-blue-100 mb-10 leading-relaxed max-w-xl">
                  We know the stress of starting a business: paperwork, approvals, hidden costs, and delays. Partner with TUWA for smooth, compliant business services in Qatar.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button 
                    onClick={handleWhatsAppChat}
                    className="bg-[#F97316] hover:bg-[#EA580C] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-[0_8px_30px_rgb(249,115,22,0.3)] hover:-translate-y-1 flex items-center gap-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    Talk to Our Experts
                  </button>
                  <Link 
                    href="#services"
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-xl font-bold transition-all backdrop-blur-sm flex items-center gap-2"
                  >
                    Explore Services <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            {/* Hero Form Card */}
            <div className="w-full lg:w-1/2 max-w-md mx-auto lg:mx-0">
              <FadeIn direction="left" delay={0.2}>
                <div className="bg-white rounded-3xl p-8 shadow-2xl relative">
                  <div className="absolute -top-6 -right-6 bg-gradient-to-br from-[#F97316] to-[#EA580C] w-24 h-24 rounded-full -z-10 blur-2xl opacity-50"></div>
                  <div className="absolute -bottom-6 -left-6 bg-gradient-to-tr from-[#1E3A8A] to-[#3B82F6] w-32 h-32 rounded-full -z-10 blur-2xl opacity-30"></div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Schedule a Consultation</h3>
                  <p className="text-gray-600 mb-6 text-sm">Leave your details and our experts will reach out within 24 hours.</p>
                  
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 transition-all outline-none bg-gray-50"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 transition-all outline-none bg-gray-50"
                        placeholder="+974 0000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Service Required</label>
                      <select 
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 transition-all outline-none bg-gray-50 text-gray-700"
                      >
                        <option value="">Select a service...</option>
                        <option value="Company Formation">Company Formation</option>
                        <option value="PRO Services">PRO Services</option>
                        <option value="Legal Translation">Legal Translation</option>
                        <option value="Other">Other Query</option>
                      </select>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-[#1E3A8A] hover:bg-[#152C6B] text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg mt-2"
                    >
                      Request Call Back
                    </button>
                  </form>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Banner / Client Logos */}
      <section className="border-b border-gray-100 bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">Trusted By Leading Businesses In Qatar</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
            {/* Placeholders for logos - replace with real client logos if available */}
            <Building className="w-12 h-12 text-gray-700" />
            <Globe2 className="w-12 h-12 text-gray-700" />
            <BadgeCheck className="w-12 h-12 text-gray-700" />
            <Users2 className="w-12 h-12 text-gray-700" />
            <Award className="w-12 h-12 text-gray-700" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-[#F97316] font-bold tracking-wide uppercase text-sm mb-3">Our Services</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Expert Business Solutions in Qatar</h3>
              <p className="text-lg text-gray-600">Discover our full range of professional services. Learn about company registration, visa processing, and other solutions to help you succeed.</p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 border border-gray-100 group h-full flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-[#1E3A8A] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#F97316] transition-all duration-300 shadow-md">
                    {srv.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{srv.title}</h4>
                  <p className="text-gray-600 leading-relaxed mb-6 flex-grow">{srv.desc}</p>
                  <Link href="#contact" className="inline-flex items-center font-semibold text-[#1E3A8A] hover:text-[#F97316] transition-colors mt-auto group/link">
                    Learn more <ChevronRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Simple Steps */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <FadeIn direction="right">
                <h2 className="text-[#F97316] font-bold tracking-wide uppercase text-sm mb-3">Process</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Start Your Company in Qatar: 3 Simple Steps</h3>
                <p className="text-lg text-gray-600 mb-10">We guide you through a clear, stress-free process tailored to your business needs.</p>
                
                <div className="space-y-8">
                  {[
                    { title: 'Choose a Business Activity', desc: 'Select a legal and compliant business activity that aligns with your objectives.' },
                    { title: 'Choose a Legal Structure', desc: 'Determine the appropriate legal structure (e.g., LLC, branch). We offer strategic consulting.' },
                    { title: 'Start Business Operations', desc: 'We ensure a seamless launch by securing registration, banking, and visas.' }
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="shrink-0 w-12 h-12 rounded-full bg-[#E0E7FF] text-[#1E3A8A] flex items-center justify-center font-bold text-xl">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
                        <p className="text-gray-600">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <FadeIn direction="left">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[600px] w-full">
                  <Image 
                    src="/shop/shop.jpeg" 
                    alt="TUWA Office" 
                    fill 
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/90 via-[#1E3A8A]/20 to-transparent"></div>
                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                      <p className="text-white text-lg font-medium leading-relaxed">
                        "With TUWA, you don’t just get services, you get a committed partner in Qatar."
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-[#1E3A8A] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-[#F97316] font-bold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-6">We are the preferred choice for business owners in Qatar</h3>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {[
              { title: 'End-to-End Compliance', desc: 'We handle every detail: company formation, licensing, renewals, and visas.' },
              { title: 'Fast-Track Delivery', desc: 'Our streamlined processes cover all services, cutting wait times significantly.' },
              { title: 'Transparent Pricing', desc: 'Fixed upfront fees across all services—no hidden charges.' },
              { title: 'Local Expertise', desc: 'Deep knowledge of Qatar’s laws, culture, and government systems.' },
              { title: 'Dedicated Support', desc: 'A single point of contact provides regular updates and clear communication.' },
              { title: 'Long-Term Partnership', desc: 'We support your business with ongoing PRO services ensuring success at every stage.' },
            ].map((feature, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-8 h-8 text-[#F97316] shrink-0" />
                  <div>
                    <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                    <p className="text-blue-100 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-[2.5rem] p-10 md:p-16 text-center shadow-xl border border-gray-200 relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-[#1E3A8A] opacity-5"></div>
            
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Direct Access to Qatar’s Key Ministries</h2>
              <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
                We don't just file papers; we build bridges. Our dedicated PRO team maintains daily contact with major government bodies to ensure your approvals are processed without delay.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={handleWhatsAppChat}
                  className="bg-[#1E3A8A] hover:bg-[#152C6B] text-white px-8 py-4 rounded-xl font-bold transition-colors shadow-lg flex items-center justify-center gap-2 text-lg"
                >
                  <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
                </button>
                <a 
                  href="tel:+97477323214"
                  className="bg-white hover:bg-gray-50 text-[#1E3A8A] border-2 border-[#1E3A8A] px-8 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 text-lg"
                >
                  <PhoneCall className="w-5 h-5" /> +974 7732 3214
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A1128] text-gray-400 py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <Image src="/tuwa logo png-01.png" alt="TUWA Logo" width={160} height={60} className="mb-6 bg-white/10 p-2 rounded-lg object-contain" />
              <p className="mb-6 leading-relaxed">
                TUWA Translation & Services is the leading business consulting company in Qatar, offering complete formation, PRO, and translation solutions.
              </p>
            </div>
            
            <div>
              <h4 className="text-white text-lg font-bold mb-6">Services</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="hover:text-white transition-colors">Company Formation</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">PRO Services</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Legal Translation</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Hukoomi Services</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-lg font-bold mb-6">Company</h4>
              <ul className="space-y-3">
                <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-lg font-bold mb-6">Get in Touch</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F97316] shrink-0 mt-1" />
                  <span>Matar Qadeem, Doha, Qatar</span>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneCall className="w-5 h-5 text-[#F97316] shrink-0" />
                  <a href="tel:+97477323214" className="hover:text-white transition-colors">+974 7732 3214</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#F97316] shrink-0" />
                  <a href="mailto:tuwatranslations@gmail.com" className="hover:text-white transition-colors">tuwatranslations@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} TUWA Translation & Services. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <button 
          onClick={handleWhatsAppChat}
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      </div>

    </div>
  );
}