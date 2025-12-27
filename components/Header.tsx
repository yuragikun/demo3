
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false); // Close mobile menu on click
    const targetId = href.replace('#', '');
    
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Adjust for sticky header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'サービス', href: '#services' },
    { label: '他社比較', href: '#philosophy' },
    { label: '制作の流れ', href: '#workflow' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <>
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled ? 'py-4' : 'py-8'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className={`flex justify-between items-center bg-white/90 backdrop-blur-md border border-black/5 rounded-full px-8 py-3 transition-all duration-700 ${
            isScrolled ? 'max-w-4xl mx-auto shadow-xl shadow-black/5' : 'max-w-full'
          }`}>
            <a href="#" onClick={(e) => handleScrollTo(e, '#')} className="flex items-center space-x-3 group relative z-50">
              <div className="w-3 h-3 bg-black rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              <span className="text-xs font-black tracking-[0.2em] text-black uppercase">Re:</span>
            </a>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-10">
              {navLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="relative text-[11px] font-bold tracking-widest text-black/50 hover:text-black transition-colors group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all duration-500 group-hover:w-full"></span>
                </a>
              ))}
              <a 
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="bg-black text-white px-6 py-2 rounded-full text-[11px] font-black tracking-widest hover:bg-slate-800 transition-all active:scale-95"
              >
                無料相談
              </a>
            </nav>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden relative z-50 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <motion.span 
                  animate={isMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-black block origin-center"
                />
                <motion.span 
                  animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-full h-0.5 bg-black block"
                />
                <motion.span 
                  animate={isMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-black block origin-center"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-white md:hidden pt-32 px-10"
          >
            <nav className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-4xl font-black tracking-tighter text-black"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="text-4xl font-black tracking-tighter text-black italic underline underline-offset-8"
              >
                無料相談
              </motion.a>
            </nav>
            
            <div className="absolute bottom-20 left-10">
              <p className="text-[10px] font-black text-black/20 tracking-tighter uppercase">Re:</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
