import React from 'react';
import Button from './Button';
import { motion } from 'motion/react';
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Serviços', href: '#services' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Processo', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Facebook, href: '#', label: 'Facebook' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark pt-16 md:pt-20 pb-10 text-white relative border-t border-brand-accent/10">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Final CTA Box */}
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 md:mb-16 z-10"
        >
            <div className="bg-gradient-to-br from-brand-accent/10 to-brand-dark rounded-3xl p-6 md:p-16 text-center shadow-[0_0_50px_rgba(230,0,0,0.2)] mx-auto max-w-5xl border border-brand-accent/30 relative overflow-hidden group">
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-brand-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-black mb-4 md:mb-6 relative z-10 uppercase tracking-tight">
                Pronto para levar sua presença digital a um novo nível?
            </h2>
            <p className="text-base md:text-xl text-white/80 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed relative z-10">
                Sua marca pode ser muito mais visível, estratégica e preparada para crescer. Pare de depender de uma presença digital fraca e comece a construir autoridade de verdade.
            </p>
            <div className="relative z-10 block">
                <Button variant="primary" icon="arrow" onClick={() => window.dispatchEvent(new CustomEvent('open-quiz-modal'))} className="w-full md:w-auto text-base md:text-lg px-8 py-4 md:px-10 md:py-5 font-bold uppercase tracking-wide bg-brand-accent hover:bg-brand-accentDark text-white shadow-[0_0_20px_rgba(230,0,0,0.4)] hover:shadow-[0_0_30px_rgba(230,0,0,0.6)]">
                    Começar Meu Projeto
                </Button>
            </div>
            </div>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 border-b border-gray-800 pb-10 mb-8">
          
          {/* Column 1: Logo + Description */}
          <div>
            <span className="text-2xl font-bold font-heading text-white">
              Tec<span className="text-brand-accent">Nova</span>
            </span>
            <p className="text-gray-400 text-sm mt-4 leading-relaxed">
              Transformamos negócios com presença digital estratégica. Mais visibilidade, mais autoridade, mais clientes.
            </p>
          </div>

          {/* Column 2: Links Rápidos */}
          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-4">
              Links Rápidos
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-accent transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contato */}
          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-4">
              Contato
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:contato@tecnova.com.br" className="flex items-center gap-2.5 text-gray-400 hover:text-brand-accent transition-colors text-sm">
                  <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                  contato@tecnova.com.br
                </a>
              </li>
              <li>
                <a href="https://wa.me/5551981794338" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-gray-400 hover:text-brand-accent transition-colors text-sm">
                  <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                  (51) 98179-4338
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Redes Sociais */}
          <div>
            <h4 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-4">
              Redes Sociais
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-accentDark hover:text-white hover:border-brand-accent/30 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="text-center text-gray-500 text-xs md:text-sm">
          <p>&copy; 2026 TecNova. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;