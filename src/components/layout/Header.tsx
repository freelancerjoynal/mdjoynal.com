// app/components/Header.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ChevronDown, MessageSquare, Phone, Sparkles, Brain, Code2 } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const navigation = [
    { 
      name: 'Home', 
      href: '/',
      icon: Sparkles
    },
    { 
      name: 'Skills', 
      href: '#skills',
      icon: Brain
    },
    { 
      name: 'Projects', 
      href: '#projects',
      icon: Code2
    },
    { 
      name: 'Services', 
      href: '#services',
      icon: ChevronDown,
      submenu: [
        { name: 'Web Development', href: '#services-web', description: 'Modern web applications' },
        { name: 'Mobile Apps', href: '#services-mobile', description: 'Cross-platform solutions' },
        { name: 'AI Integration', href: '#services-ai', description: 'Intelligent automation' },
        { name: 'Backend Architecture', href: '#services-backend', description: 'Scalable systems' },
      ]
    },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  const dropdownVariants = {
    hidden: {
      opacity: 0,
      y: 10,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const dropdownItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  const handleStartProject = () => {
    // Smooth scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 100, 
        damping: 20,
        delay: 0.1 
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-blue-500/5 py-2' 
          : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with Animation */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center"
          >
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 20, 
                  ease: "linear",
                  repeatType: "loop" 
                }}
                className="relative"
              >
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center overflow-hidden group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <span className="text-white font-bold text-xl relative z-10">JA</span>
                  
                  {/* Animated border */}
                  <motion.div 
                    className="absolute inset-[-2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl"
                    animate={{ 
                      rotate: [0, 360],
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3, 
                      ease: "linear" 
                    }}
                    style={{ zIndex: -1 }}
                  />
                </div>
                
                {/* Online status indicator */}
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 2,
                    repeatType: "reverse" 
                  }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white shadow-lg"
                />
              </motion.div>
              
              <div className="flex flex-col">
                <motion.span 
                  className="text-xl font-bold bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                >
                  Md. Joynal Abedin
                </motion.span>
                <motion.span 
                  className="text-xs text-gray-500 flex items-center gap-1"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  AI-Powered Full-Stack Engineer
                </motion.span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <motion.div 
                key={item.name}
                className="relative"
                onHoverStart={() => setHoveredNav(item.name)}
                onHoverEnd={() => setHoveredNav(null)}
                whileHover={{ y: -2 }}
              >
                {item.submenu ? (
                  <>
                    <motion.button 
                      className="flex items-center px-5 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 group relative"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item.icon && <item.icon className="mr-2 w-4 h-4" />}
                      {item.name}
                      <ChevronDown className="ml-2 w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                      
                      {/* Hover underline effect */}
                      <motion.div 
                        className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        initial={{ width: 0, x: "-50%" }}
                        animate={{ 
                          width: hoveredNav === item.name ? '80%' : 0,
                          x: "-50%"
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>

                    <AnimatePresence>
                      {hoveredNav === item.name && (
                        <motion.div
                          variants={dropdownVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          className="absolute top-full left-0 w-64 py-3"
                        >
                          <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
                            {item.submenu.map((subItem) => (
                              <motion.div
                                key={subItem.name}
                                variants={dropdownItemVariants}
                                whileHover={{ x: 5 }}
                              >
                                <Link
                                  href={subItem.href}
                                  className="block px-5 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all group"
                                  onClick={() => setHoveredNav(null)}
                                >
                                  <div className="flex flex-col">
                                    <span className="font-medium text-gray-900 group-hover:text-blue-600">
                                      {subItem.name}
                                    </span>
                                    <span className="text-xs text-gray-500 mt-1">
                                      {subItem.description}
                                    </span>
                                  </div>
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`relative flex items-center px-5 py-3 text-sm font-medium rounded-xl transition-all group ${
                      pathname === item.href
                        ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-purple-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50'
                    }`}
                    onClick={() => window.innerWidth < 1024 && setIsMenuOpen(false)}
                  >
                    {item.icon && <item.icon className="mr-2 w-4 h-4" />}
                    {item.name}
                    
                    {/* Active indicator */}
                    {pathname === item.href && (
                      <motion.div 
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-3/4"
                        style={{ x: "-50%" }}
                      />
                    )}
                    
                    {/* Hover underline effect */}
                    <motion.div 
                      className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      initial={{ width: 0, x: "-50%" }}
                      animate={{ 
                        width: hoveredNav === item.name ? '80%' : 0,
                        x: "-50%"
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                )}
              </motion.div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <motion.a
              href="https://wa.me/8801XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2.5 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all border border-green-200"
              whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(34, 197, 94, 0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </motion.a>
            
            <motion.button 
              onClick={handleStartProject}
              className="group relative px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-medium rounded-xl hover:shadow-xl transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
              <span className="relative z-10 flex items-center">
                <MessageSquare className="w-4 h-4 mr-2" />
                Start a Project
              </span>
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="lg:hidden fixed inset-x-0 top-20 bg-white border-t shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-1">
              {navigation.map((item) => (
                <motion.div key={item.name} variants={itemVariants}>
                  {item.submenu ? (
                    <div className="space-y-1">
                      <div className="px-4 py-3 text-sm font-medium text-gray-900 bg-gray-50 rounded-lg">
                        {item.name}
                      </div>
                      <div className="pl-4 space-y-1 border-l-2 border-blue-100">
                        {item.submenu.map((subItem) => (
                          <motion.div
                            key={subItem.name}
                            whileHover={{ x: 5 }}
                          >
                            <Link
                              href={subItem.href}
                              className="block px-4 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <div className="flex flex-col">
                                <span>{subItem.name}</span>
                                <span className="text-xs text-gray-500 mt-1">
                                  {subItem.description}
                                </span>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <motion.div whileHover={{ x: 5 }}>
                      <Link
                        href={item.href}
                        className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.icon && <item.icon className="inline-block w-4 h-4 mr-2" />}
                        {item.name}
                      </Link>
                    </motion.div>
                  )}
                </motion.div>
              ))}
              
              <motion.div 
                variants={itemVariants}
                className="pt-4 border-t"
              >
                <motion.a
                  href="https://wa.me/8801XXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-4 py-3 mb-3 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg border border-green-200 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </motion.a>
                
                <motion.button
                  onClick={handleStartProject}
                  className="w-full px-4 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg transition-shadow relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Start a Project
                  </span>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated background particles */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div 
          className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"
          animate={{ 
            y: [0, 30, 0],
            x: [0, 20, 0],
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 8,
            ease: "easeInOut" 
          }}
        />
        <motion.div 
          className="absolute top-0 right-1/4 w-48 h-48 bg-gradient-to-r from-pink-200/20 to-blue-200/20 rounded-full blur-3xl"
          animate={{ 
            y: [0, -30, 0],
            x: [0, -20, 0],
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 10,
            ease: "easeInOut" 
          }}
        />
      </div>
    </motion.header>
  );
};

export default Header;