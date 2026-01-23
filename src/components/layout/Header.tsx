'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, Variants } from 'framer-motion';
import { Menu, X, ChevronDown, MessageSquare, Phone, Sparkles, Brain, Code2 } from 'lucide-react';
import Image from 'next/image';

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

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2, ease: "easeInOut" }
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

  const itemVariants: Variants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  const dropdownVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 10,
      scale: 0.95,
      transition: { duration: 0.2, ease: "easeOut" }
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

  const dropdownItemVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  const handleStartProject = () => {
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
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-blue-500/5 py-2' 
          : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center overflow-hidden group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <span className="text-white font-bold text-xl relative z-10">
                    <Image
                      src="/images/joynalabedin.jpg"
                      className='rounded-full'
                      alt="MD. JOYNAL ABEDIN"
                      width={40}
                      height={40}
                    />
                  </span>
                </div>
                
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white shadow-lg"
                />
              </div>
              
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Md. Joynal Abedin
                </span>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  AI-Powered Full-Stack Engineer
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <div 
                key={item.name}
                className="relative"
                onMouseEnter={() => setHoveredNav(item.name)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                {item.submenu ? (
                  <>
                    <button className="flex items-center px-5 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors rounded-xl hover:bg-blue-50/50 group">
                      {item.icon && <item.icon className="mr-2 w-4 h-4" />}
                      {item.name}
                      <ChevronDown className="ml-2 w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                    </button>

                    <AnimatePresence>
                      {hoveredNav === item.name && (
                        <motion.div
                          variants={dropdownVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          className="absolute top-full left-0 w-64 pt-2"
                        >
                          <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2">
                            {item.submenu.map((subItem) => (
                              <motion.div key={subItem.name} variants={dropdownItemVariants} whileHover={{ x: 5 }}>
                                <Link
                                  href={subItem.href}
                                  className="block px-5 py-3 hover:bg-blue-50 transition-all group"
                                  onClick={() => setHoveredNav(null)}
                                >
                                  <div className="flex flex-col">
                                    <span className="font-medium text-gray-900 group-hover:text-blue-600">{subItem.name}</span>
                                    <span className="text-xs text-gray-500 mt-1">{subItem.description}</span>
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
                    className={`relative flex items-center px-5 py-3 text-sm font-medium rounded-xl transition-all ${
                      pathname === item.href ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    {item.icon && <item.icon className="mr-2 w-4 h-4" />}
                    {item.name}
                    {pathname === item.href && (
                      <motion.div layoutId="active" className="absolute bottom-0 left-1/2 h-0.5 bg-blue-500 rounded-full w-3/4 -translate-x-1/2" />
                    )}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <motion.a
              href="https://wa.me/8801XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2.5 text-sm font-medium text-green-600 hover:bg-green-50 rounded-lg transition-all border border-green-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </motion.a>
            
            <motion.button 
              onClick={handleStartProject}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Project
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="lg:hidden absolute inset-x-0 top-full bg-white border-t shadow-2xl overflow-y-auto max-h-[80vh]"
          >
            <div className="p-4 space-y-2">
              {navigation.map((item) => (
                <motion.div key={item.name} variants={itemVariants}>
                  {item.submenu ? (
                    <div className="space-y-1">
                      <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">{item.name}</div>
                      {item.submenu.map((sub) => (
                        <Link key={sub.name} href={sub.href} className="block px-4 py-3 text-gray-600 hover:bg-blue-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                          <div className="font-medium">{sub.name}</div>
                          <div className="text-xs text-gray-400">{sub.description}</div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link href={item.href} className="block px-4 py-3 font-medium text-gray-700 hover:bg-blue-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                      {item.name}
                    </Link>
                  )}
                </motion.div>
              ))}
              <div className="pt-4 border-t space-y-3">
                <button onClick={handleStartProject} className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl">Start a Project</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;