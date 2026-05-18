import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Users, Compass, Sparkles, Heart } from 'lucide-react';

const About = () => {
  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#7e23a7] to-[#5e1a7d] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="max-w-4xl text-white">
            <p className="text-sm font-semibold uppercase tracking-wider mb-5 text-white/80">À propos</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              L’AITNB représente l’ensemble de l’industrie touristique du Nouveau-Brunswick en unissant les opérateurs, les professionnels et les partenaires pour bâtir une industrie plus solide et plus durable.
            </h1>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#7e23a7] mb-4">Introduction</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Le principal porte-parole du tourisme au NB</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              L’Association de l’industrie touristique du Nouveau-Brunswick (AITNB) est le principal porte-parole du développement et de la durabilité du tourisme dans la province.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Portée par l’industrie et au service de celle-ci, l’AITNB collabore avec des partenaires aux niveaux provincial, atlantique et national pour défendre les intérêts du secteur touristique du Nouveau-Brunswick.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/membership" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#7e23a7] text-white font-semibold hover:bg-[#6b1d8f] transition-colors">
                Rejoindre l’AITNB
              </Link>
              <Link to="/membership" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#7e23a7] text-[#7e23a7] font-semibold hover:bg-[#7e23a7] hover:text-white transition-colors">
                Avantages de l’adhésion
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=600&q=80" alt="" className="rounded-2xl aspect-[3/4] object-cover w-full" />
            <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80" alt="" className="rounded-2xl aspect-[3/4] object-cover w-full mt-10" />
          </div>
        </div>
      </section>

      {/* MISSION VISION */}
      <section className="py-20 lg:py-28 bg-[#f3e8ff]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-10 border-2 border-[#7e23a7]/10 hover:border-[#7e23a7]/40 transition-colors">
              <Target className="w-12 h-12 text-[#7e23a7] mb-5" strokeWidth={1.5} />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Notre mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Faire du tourisme une industrie clé, durable et innovante, qui contribue activement au développement culturel, social et économique du Nouveau-Brunswick.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-10 border-2 border-[#7e23a7]/10 hover:border-[#7e23a7]/40 transition-colors">
              <Eye className="w-12 h-12 text-[#7e23a7] mb-5" strokeWidth={1.5} />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Notre vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Être la voix forte, unifiée et influente du tourisme au Nouveau-Brunswick, au service d’un changement positif et reconnu à l’échelle provinciale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MANDATE */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-14 max-w-2xl">Notre mandat</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, text: 'Défendre les intérêts de nos membres et stimuler leur croissance' },
              { icon: Compass, text: 'Assurer un leadership clair et engagé dans tout le secteur' },
              { icon: Sparkles, text: 'Représenter l’ensemble des régions, des secteurs et la dualité linguistique du NB' },
              { icon: Heart, text: 'Favoriser les synergies entre partenaires et communautés touristiques' },
              { icon: Target, text: 'Mettre à disposition des services, outils et formations performants' },
              { icon: Eye, text: 'Valoriser la diversité, l’inclusion et l’innovation dans notre industrie' },
            ].map((m, i) => (
              <div key={i} className="p-7 rounded-2xl border-2 border-[#7e23a7]/15 hover:border-[#7e23a7] hover:shadow-lg transition-all">
                <m.icon className="w-10 h-10 text-[#7e23a7] mb-4" strokeWidth={1.5} />
                <p className="text-gray-800 font-medium leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="py-20 lg:py-28 bg-[#7e23a7] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Notre équipe de direction</h2>
            <p className="text-xl text-white/90 mb-6">Une équipe engagée au service de l’industrie touristique</p>
            <p className="text-white/85 leading-relaxed mb-8">
              Notre conseil d’administration reflète la richesse et la diversité du paysage touristique du Nouveau-Brunswick. Il rassemble des voix engagées provenant de toutes les régions et de tous les secteurs de l’industrie.
            </p>
            <Link to="/staff" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#7e23a7] font-semibold hover:bg-white/90 transition-colors">
              Rencontrer l’équipe <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div>
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-4">Équipe administrative</h3>
              <p className="text-white/85 leading-relaxed">
                Faites connaissance avec celles et ceux qui donnent vie aux initiatives de l’AITNB, au service de ses membres et de l’ensemble du secteur touristique.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1453c4]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">Contactez l’AITNB dès aujourd’hui</h2>
          <p className="text-lg text-white/90 mb-9 max-w-2xl mx-auto">
            Contactez-nous dès aujourd’hui et faites partie de la communauté touristique dynamique du Nouveau-Brunswick.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-white text-[#1453c4] font-semibold hover:bg-white/90 transition-colors">
            Contactez-nous <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
