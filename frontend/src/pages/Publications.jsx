import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Users, Layers, BadgePercent } from 'lucide-react';
import { ARTICLES, ARTICLE_CATEGORIES } from '../mock/data';

const Publications = () => {
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? ARTICLES : ARTICLES.filter(a => a.category === cat);

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Publications</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-4xl mb-5">Des données fiables pour faire progresser l'entrepreneuriat</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Des expert·es partenaires pour vous transmettre une information concrète et utile.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10 text-center">
          <p className="text-lg lg:text-xl text-gray-700 leading-relaxed">
            Chez le REDA-NB, nous sommes convaincus que le plaidoyer stratégique, la recherche rigoureuse et une vision éclairée sont essentiels pour faire progresser notre industrie. C’est pourquoi nous collaborons avec des spécialistes de l'entrepreneuriat, des organisations régionales et nationales, des chercheurs et des décideurs.
          </p>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-12 lg:py-20 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap gap-3 mb-10">
            {ARTICLE_CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${cat === c ? 'bg-[#1565C0] text-white' : 'bg-white text-gray-700 hover:bg-blue-100'}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <article key={a.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-[#1565C0] font-semibold">{a.category}</span>
                    <span className="text-gray-500">{a.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{a.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{a.excerpt}</p>
                  <button className="inline-flex items-center gap-2 text-[#1565C0] font-semibold group-hover:gap-3 transition-all">
                    Lire l’article <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT PARTNER */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">Devenez partenaire de contenu</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">Partagez votre expertise avec la communauté entrepreneuriale</h2>
            <p className="text-lg text-gray-700">Publiez vos contenus, valorisez vos travaux, connectez avec votre public.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: FileText, text: 'L’opportunité de publier des recherches, études de cas ou articles originaux' },
              { icon: Users, text: 'L’accès à un auditoire ciblé d’entrepreneurs touristiques et de décideurs' },
              { icon: Layers, text: 'La diffusion de vos contenus sur l’ensemble des plateformes du REDA-NB' },
              { icon: BadgePercent, text: 'Des réductions sur l’adhésion pour nos partenaires contributeurs' },
            ].map((b, i) => (
              <div key={i} className="p-7 rounded-2xl bg-blue-50 border border-blue-100 hover:bg-white hover:shadow-lg transition-all">
                <b.icon className="w-10 h-10 text-[#1565C0] mb-4" strokeWidth={1.5} />
                <p className="text-gray-800 font-medium leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
              Contactez-nous pour devenir partenaire de contenu <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Publications;
