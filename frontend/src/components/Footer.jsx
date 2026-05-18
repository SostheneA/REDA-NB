import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Facebook, MapPin, Mail, Phone } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const LOGO_URL = 'https://customer-assets.emergentagent.com/job_tianb-preview/artifacts/9q0s5n3s_Picture1.png';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      toast({ title: 'Courriel requis', description: 'Veuillez entrer votre adresse courriel.' });
      return;
    }
    toast({ title: 'Merci !', description: 'Votre inscription à notre infolettre a bien été reçue.' });
    setEmail('');
  };

  return (
    <footer className="bg-[#0a3a82] text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-5 bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow">
              <img src={LOGO_URL} alt="REDA-NB · Réseau des Entrepreneurs de la Diaspora Africaine du Nouveau-Brunswick" className="h-20 w-auto object-contain" />
            </Link>
            <p className="text-sm text-white/85 leading-relaxed mb-5">
              Réseau des Entrepreneurs de la Diaspora Africaine du Nouveau-Brunswick.
            </p>
            <p className="text-sm text-white/70 mb-5">© 2026 REDA-NB INC. Tous droits réservés.</p>
            <div className="flex flex-wrap gap-3 text-xs">
              <Link to="/privacy" className="hover:underline">Confidentialité</Link>
              <span className="text-white/40">|</span>
              <Link to="/terms" className="hover:underline">Conditions</Link>
              <span className="text-white/40">|</span>
              <button className="hover:underline">English</button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-bold mb-5 text-[#D4A017]">Navigation</h4>
            <ul className="space-y-3 text-[15px]">
              <li><Link to="/about" className="hover:text-[#D4A017] transition-colors">À propos</Link></li>
              <li><Link to="/membership" className="hover:text-[#D4A017] transition-colors">Adhésion</Link></li>
              <li><Link to="/training" className="hover:text-[#D4A017] transition-colors">Programmes</Link></li>
              <li><Link to="/events" className="hover:text-[#D4A017] transition-colors">Événements</Link></li>
              <li><Link to="/publications" className="hover:text-[#D4A017] transition-colors">Actualités</Link></li>
              <li><Link to="/staff" className="hover:text-[#D4A017] transition-colors">Équipe</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4A017] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-5 text-[#D4A017]">Nous joindre</h4>
            <div className="space-y-3 text-[15px]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#D4A017]" />
                <p className="leading-relaxed">434 Allée Willie à Mize<br />Tracadie (N.-B.) E1X 0M4<br />Canada</p>
              </div>
              <a href="mailto:info@reda-nb.ca" className="flex items-center gap-3 hover:text-[#D4A017] transition-colors">
                <Mail className="w-5 h-5 text-[#D4A017]" /> info@reda-nb.ca
              </a>
              <a href="tel:+15065550000" className="flex items-center gap-3 hover:text-[#D4A017] transition-colors">
                <Phone className="w-5 h-5 text-[#D4A017]" /> (506) 555-0000
              </a>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4A017] hover:text-[#1A1A1A] flex items-center justify-center transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4A017] hover:text-[#1A1A1A] flex items-center justify-center transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4A017] hover:text-[#1A1A1A] flex items-center justify-center transition-colors"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Subscribe */}
          <div>
            <h4 className="text-lg font-bold mb-5 text-[#D4A017]">Restez informé</h4>
            <p className="text-sm text-white/85 mb-5">Recevez nos dernières nouvelles, opportunités et événements.</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre courriel"
                className="w-full px-4 py-3 rounded-full bg-white/10 border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors"
              >
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-white/70">
          <p>Organisme à but non lucratif constitué en vertu de la Loi sur les compagnies du Nouveau-Brunswick (c. C-13).</p>
          <p>Servant le NB & les pays francophones d'Afrique</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
