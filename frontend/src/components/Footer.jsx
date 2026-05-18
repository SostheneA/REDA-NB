import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Facebook } from 'lucide-react';
import { toast } from '../hooks/use-toast';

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
    <footer className="bg-[#7e23a7] text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-start gap-2 mb-6">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <path d="M16 2 L18 13 L29 16 L18 19 L16 30 L14 19 L3 16 L14 13 Z" fill="white" />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-3xl font-bold">tianb</span>
                <span className="text-3xl font-bold">aitnb</span>
              </div>
            </Link>
            <p className="text-sm text-white/80 mb-6">© 2026 TIANB. Tous droits réservés.</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link to="/privacy" className="hover:underline">Politique de confidentialité</Link>
              <span className="text-white/40">|</span>
              <Link to="/terms" className="hover:underline">Conditions d&apos;utilisation</Link>
              <span className="text-white/40">|</span>
              <button className="hover:underline">English</button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <ul className="space-y-3 text-[15px]">
              <li><Link to="/about" className="hover:underline">À propos</Link></li>
              <li><Link to="/membership" className="hover:underline">Adhésion</Link></li>
              <li><Link to="/training" className="hover:underline">Formation</Link></li>
              <li><Link to="/events" className="hover:underline">Événements</Link></li>
              <li><Link to="/publications" className="hover:underline">Publications</Link></li>
              <li><Link to="/career" className="hover:underline">Carrière</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[15px] leading-relaxed mb-4">
              416 York Street<br />
              Suite 100A<br />
              Fredericton NB
            </p>
            <a href="tel:5064585646" className="block mb-2 hover:underline">(506) 458-5646</a>
            <a href="mailto:info@tianb.com" className="block hover:underline">info@tianb.com</a>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" aria-label="LinkedIn" className="hover:opacity-70"><Linkedin className="w-6 h-6" /></a>
              <a href="#" aria-label="Instagram" className="hover:opacity-70"><Instagram className="w-6 h-6" /></a>
              <a href="#" aria-label="Facebook" className="hover:opacity-70"><Facebook className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Subscribe */}
          <div>
            <h4 className="text-2xl font-bold mb-4">Abonnez-vous</h4>
            <p className="text-sm text-white/85 mb-5">Recevez nos dernières nouvelles par courriel.</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre courriel"
                className="w-full px-4 py-3 rounded-full bg-white/10 border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-full bg-white text-[#7e23a7] font-semibold hover:bg-white/90 transition-colors"
              >
                Abonnez-vous
              </button>
            </form>
            <p className="text-xs text-white/70 mt-4">
              En vous inscrivant, vous acceptez notre{' '}
              <Link to="/privacy" className="underline">politique de confidentialité</Link>.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
