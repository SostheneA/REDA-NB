import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin, Mail } from 'lucide-react';
import { STAFF } from '../mock/data';

const Staff = () => {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Équipe administrative</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-4xl">
            Faites connaissance avec celles et ceux qui donnent vie aux initiatives du REDA-NB, au service de ses membres et de l’ensemble du secteur entrepreneurial.
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {STAFF.map((s, i) => (
              <div key={i} className="group bg-[#E3F2FD] rounded-3xl overflow-hidden hover:shadow-xl transition-all">
                <div className="aspect-[4/5] overflow-hidden bg-blue-100">
                  <img src={s.image} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{s.name}</h3>
                  <p className="text-[#1565C0] font-medium mb-4 text-sm">{s.role}</p>
                  <div className="flex items-center gap-3">
                    <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#1565C0] hover:bg-[#1565C0] hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
                    <a href="mailto:info@reda-nb.ca" aria-label="Email" className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#1565C0] hover:bg-[#1565C0] hover:text-white transition-colors"><Mail className="w-4 h-4" /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#D4A017] to-[#B8860B]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center text-[#1A1A1A]">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">Devenir membre du REDA-NB</h2>
          <p className="text-lg text-[#1A1A1A]/85 mb-9 max-w-2xl mx-auto">Rejoignez un réseau dynamique d'entrepreneurs de la diaspora africaine francophone, partout au Nouveau-Brunswick.</p>
          <Link to="/membership" className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors shadow-lg">Devenir membre <ArrowRight className="w-5 h-5" /></Link>
        </div>
      </section>
    </div>
  );
};

export default Staff;
