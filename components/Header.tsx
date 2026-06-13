import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_LINKS, getWhatsAppLink } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      role="navigation"
      aria-label="Menu principal"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 transform-gpu ${
        isScrolled 
          ? 'bg-brand-dark/90 backdrop-blur-xl shadow-neon border-b border-brand-accent/10 py-2' 
          : 'bg-transparent py-2 md:py-3'
      }`}
    >
      <a href="#hero" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-brand-accent focus:text-white focus:px-4 focus:py-2 focus:rounded">Pular para conteúdo</a>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold font-heading text-white">Tec<span className="text-brand-accent">Nova</span></span>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAVIGATION_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="relative text-gray-300 hover:text-white font-medium py-2 transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-brand-accent origin-right scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-hover:origin-left"></span>
              </a>
            ))}
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-quiz-modal'))}
              className="relative overflow-hidden group bg-brand-accent/10 border border-brand-accent text-brand-accent px-6 py-2.5 rounded-full font-semibold transition-all duration-500 hover:text-brand-dark hover:shadow-neon"
            >
              <span className="absolute inset-0 w-full h-full bg-brand-accent rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] origin-center"></span>
              <span className="relative z-10">Falar com Consultor</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-brand-accent p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <motion.div animate={{ rotate: isOpen ? 90 : 0 }}>
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </motion.div>
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              exit={{ clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="md:hidden absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-xl border-t border-brand-accent/20 shadow-xl max-h-[85vh] overflow-y-auto"
            >
              <div className="flex flex-col p-6 gap-6">
                {NAVIGATION_LINKS.map((link, i) => (
                  <motion.a 
                    key={link.name} 
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="text-gray-300 hover:text-brand-accent text-xl font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.button 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  onClick={() => {
                    setIsOpen(false);
                    window.dispatchEvent(new CustomEvent('open-quiz-modal'));
                  }}
                  className="bg-brand-accent text-center text-brand-dark py-4 rounded-xl font-bold shadow-neon mt-4 w-full"
                >
                  Falar com Consultor
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Header;