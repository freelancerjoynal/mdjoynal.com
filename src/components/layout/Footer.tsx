// app/components/Footer.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, 
  Github, Linkedin, Twitter, 
  Code, Server, Cpu, Smartphone,
  ArrowUpRight, Sparkles, Heart,
  MessageSquare, Calendar,
  Brain
} from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const services = [
    { name: 'Web Development', icon: Code, href: '#services-web' },
    { name: 'Backend Systems', icon: Server, href: '#services-backend' },
    { name: 'AI Integration', icon: Cpu, href: '#services-ai' },
    { name: 'Mobile Apps', icon: Smartphone, href: '#services-mobile' },
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/yourusername', color: 'hover:text-gray-900' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/yourusername', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/yourusername', color: 'hover:text-sky-500' },
    { name: 'Fiverr', icon: Sparkles, href: 'https://fiverr.com/yourusername', color: 'hover:text-green-500' },
  ];

  const contactInfo = [
    { icon: Mail, text: 'hello@joynal.dev', href: 'mailto:hello@joynal.dev' },
    { icon: Phone, text: '+880 1XXX-XXXXXX', href: 'tel:+8801XXXXXXXXX' },
    { icon: MapPin, text: 'Dhaka, Bangladesh', href: '#' },
  ];

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email.includes('@')) {
      setSubscriptionStatus('success');
      setEmail('');
    } else {
      setSubscriptionStatus('error');
    }
    
    setIsSubmitting(false);
    
    // Reset status after 3 seconds
    setTimeout(() => {
      setSubscriptionStatus('idle');
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const floatVariants = {
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-gray-50 to-white border-t border-gray-100">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-r from-blue-100/30 to-purple-100/30 rounded-full blur-3xl"
          animate={{ 
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 15,
            ease: "easeInOut" 
          }}
        />
        <motion.div 
          className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-r from-pink-100/30 to-blue-100/30 rounded-full blur-3xl"
          animate={{ 
            x: [0, -30, 0],
            y: [0, -20, 0],
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 18,
            ease: "easeInOut" 
          }}
        />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* CTA Section */}
        <div className="py-16 px-4 border-b border-gray-100">
          <div className="container mx-auto max-w-6xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <motion.div 
                variants={floatVariants}
                animate="float"
                className="inline-block mb-6"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl">
                  <MessageSquare className="w-10 h-10 text-white" />
                </div>
              </motion.div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Ready to Build Something{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Amazing?
                </span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let&apos;s discuss how AI-powered solutions can transform your project.
                I&apos;m currently accepting new clients for Q1 2024.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.a
                  href="https://wa.me/8801XXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-xl hover:shadow-xl transition-all duration-300 overflow-hidden flex items-center gap-3"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(34, 197, 94, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Chat on WhatsApp
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.a>
                
                <motion.a
                  href="mailto:hello@joynal.dev"
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-medium rounded-xl hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Mail className="w-5 h-5" />
                  Send Email
                </motion.a>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500"
              >
                <Calendar className="w-4 h-4" />
                <span>Typically responds within 2 hours</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
            >
              {/* Brand Column */}
              <motion.div variants={itemVariants} className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">JA</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Md. Joynal Abedin</h3>
                    <p className="text-sm text-gray-600">AI-Powered Full-Stack Engineer</p>
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed">
                  Bridging traditional development excellence with cutting-edge AI integration to create transformative digital solutions.
                </p>
                
                <div className="space-y-3">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={index}
                      href={info.href}
                      className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors group"
                      whileHover={{ x: 5 }}
                    >
                      <info.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                      <span>{info.text}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Services Column */}
              <motion.div variants={itemVariants} className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-500" />
                  My Services
                </h3>
                <ul className="space-y-4">
                  {services.map((service, index) => (
                    <motion.li
                      key={index}
                      whileHover={{ x: 5 }}
                    >
                      <Link
                        href={service.href}
                        className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors group"
                      >
                        <service.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                        <span>{service.name}</span>
                        <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Quick Links Column */}
              <motion.div variants={itemVariants} className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900">Quick Links</h3>
                <ul className="space-y-4">
                  {quickLinks.map((link, index) => (
                    <motion.li
                      key={index}
                      whileHover={{ x: 5 }}
                    >
                      <Link
                        href={link.href}
                        className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2 group"
                      >
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-blue-500 transition-colors" />
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Newsletter Column */}
              <motion.div variants={itemVariants} className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900">Stay Updated</h3>
                <p className="text-gray-600">
                  Get insights on AI integration, web development trends, and tech tips.
                </p>
                
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                      required
                    />
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Mail className="w-4 h-4" />
                    </motion.button>
                  </div>
                  
                  <AnimatePresence>
                    {subscriptionStatus === 'success' && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-green-600 text-sm"
                      >
                        🎉 Thanks for subscribing! Check your email.
                      </motion.p>
                    )}
                    {subscriptionStatus === 'error' && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-red-600 text-sm"
                      >
                        Please enter a valid email address.
                      </motion.p>
                    )}
                  </AnimatePresence>
                  
                  <p className="text-xs text-gray-500">
                    No spam. Unsubscribe anytime. I respect your privacy.
                  </p>
                </form>
              </motion.div>
            </motion.div>

            {/* Social Links & Copyright */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-12 pt-8 border-t border-gray-100"
            >
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                {/* Social Links */}
                <div className="flex items-center gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-blue-200 hover:bg-blue-50 ${social.color} transition-all group`}
                      whileHover={{ y: -3, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>

                {/* Copyright */}
                <div className="text-center md:text-left">
                  <p className="text-gray-600 text-sm">
                    © {new Date().getFullYear()} Md. Joynal Abedin. All rights reserved.
                  </p>
                  <p className="text-gray-500 text-sm mt-1 flex items-center justify-center md:justify-start gap-1">
                    Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using
                    <span className="font-medium text-gray-700 ml-1">Next.js & Tailwind CSS</span>
                  </p>
                </div>

                {/* Back to Top */}
                <motion.button
                  onClick={scrollToTop}
                  className="group p-3 border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <div className="relative">
                    <div className="w-6 h-6 border-2 border-gray-300 rounded group-hover:border-blue-500 transition-colors" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-2 h-2 border-t border-l border-gray-300 group-hover:border-blue-500 rotate-45 -translate-y-1 transition-colors" />
                    </div>
                  </div>
                </motion.button>
              </div>
            </motion.div>

            {/* Stats Bar */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 pt-6 border-t border-gray-100"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Projects', value: '200+', color: 'from-blue-500 to-blue-600' },
                  { label: 'Clients', value: '50+', color: 'from-purple-500 to-purple-600' },
                  { label: 'Experience', value: '5 Years', color: 'from-pink-500 to-pink-600' },
                  { label: 'Rating', value: '5.0 ★', color: 'from-green-500 to-green-600' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="text-center p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100"
                  >
                    <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating AI Assistant Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-xl flex items-center justify-center group"
        onClick={() => {/* Open AI chat */}}
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ 
            repeat: Infinity, 
            duration: 20, 
            ease: "linear" 
          }}
          className="absolute inset-0 rounded-full border-2 border-white/20"
        />
        <Brain className="w-6 h-6 text-white" />
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
          <span className="text-xs text-white">AI</span>
        </div>
      </motion.button>
    </footer>
  );
};

export default Footer;