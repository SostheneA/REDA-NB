import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Users, Compass, Sparkles, Heart, HandshakeIcon, Scale, HeartHandshake, ShieldCheck, Globe2 } from 'lucide-react';
import { VALUES, MISSION_POINTS } from '../mock/data';

const VALUE_ICONS = [ShieldCheck, Users, Globe2, Heart, Scale, HandshakeIcon];

const About = () => {
  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="max-w-4xl text-white">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-[#D4A017]/20 backdrop-blur border border-[#D4A017]/40">
              <span className="text-sm font-semibold text-[#D4A017]">À propos du REDA-NB</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Le REDA-NB fédère, représente et dynamise la communauté des entrepreneurs de la diaspora africaine francophone du Nouveau-Brunswick, en bâtissant des ponts entre l'Afrique francophone, le Canada atlantique et le monde.
            </h1>
          </div>
        </div>
      </section>

      {/* IDENTITÉ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-4">Notre identité</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Un hub entrepreneurial unique au Nouveau-Brunswick</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              <strong>Dénomination sociale :</strong> Réseau des Entrepreneurs de la Diaspora Africaine du Nouveau-Brunswick (REDA-NB) INC.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              <strong>Forme juridique :</strong> Organisme à but non lucratif de nature associative constitué en vertu de la Loi sur les compagnies du Nouveau-Brunswick (c. C-13).
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              <strong>Siège social :</strong> 434 Allée Willie à Mize, Tracadie (comté de Gloucester), Nouveau-Brunswick, E1X 0M4.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/membership" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors">
                Rejoindre le REDA-NB <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/membership" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#1565C0] text-[#1565C0] font-semibold hover:bg-[#1565C0] hover:text-white transition-colors">
                Avantages de l'adhésion
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80" alt="" className="rounded-2xl aspect-[3/4] object-cover w-full" />
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&q=80" alt="" className="rounded-2xl aspect-[3/4] object-cover w-full mt-10" />
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-3xl p-10 border-2 border-[#1565C0]/10 hover:border-[#1565C0]/40 transition-colors shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#1565C0]/10 flex items-center justify-center mb-5">
                <Eye className="w-7 h-7 text-[#1565C0]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Notre vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Devenir le hub de référence pour les entrepreneurs de la diaspora africaine au Nouveau-Brunswick — un hub entrepreneurial qui connecte les entrepreneurs au Nouveau-Brunswick, favorise les partenariats avec les entreprises de la province et développe des collaborations économiques avec les entrepreneurs des pays africains francophones.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#D4A017] to-[#B8860B] rounded-3xl p-10 text-[#1A1A1A] shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#1A1A1A]/15 flex items-center justify-center mb-5">
                <Target className="w-7 h-7 text-[#1A1A1A]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Notre mission</h3>
              <p className="leading-relaxed">
                Fédérer, représenter et dynamiser la communauté des entrepreneurs de la diaspora africaine francophone du Nouveau-Brunswick — en facilitant les connexions, en renforçant la collaboration et en créant des opportunités économiques durables.
              </p>
            </div>
          </div>

          {/* Mission Points */}
          <div className="bg-white rounded-3xl p-10 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Nos missions concrètes</h3>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
              {MISSION_POINTS.map((mp, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4A017] text-[#1A1A1A] font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-gray-800 leading-relaxed pt-1.5">{mp}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">Nos valeurs</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">Ce qui nous unit et nous guide</h2>
            <p className="text-lg text-gray-700">
              Six valeurs fondamentales façonnent notre culture et inspirent chacune de nos actions au sein du réseau.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {VALUES.map((v, i) => {
              const Icon = VALUE_ICONS[i] || Heart;
              return (
                <div key={i} className="group p-7 rounded-2xl border-2 border-gray-100 hover:border-[#D4A017] hover:shadow-lg transition-all bg-white text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#E3F2FD] group-hover:bg-[#D4A017] flex items-center justify-center mb-4 mx-auto transition-colors">
                    <Icon className="w-7 h-7 text-[#1565C0] group-hover:text-[#1A1A1A] transition-colors" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TERRITOIRE */}
      <section className="py-20 lg:py-28 bg-[#0a3a82] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A017] mb-3">Territoire couvert</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Du Nouveau-Brunswick à l'Afrique francophone</h2>
            <p className="text-white/90 leading-relaxed mb-5 text-lg">
              Le territoire d'intervention du REDA-NB couvre principalement la province du Nouveau-Brunswick au Canada, ainsi que les pays francophones de l'Afrique.
            </p>
            <p className="text-white/85 leading-relaxed mb-8">
              Nous tissons des ponts d'affaires entre les entrepreneurs néo-brunswickois et leurs homologues du continent africain, créant ainsi des opportunités économiques mutuellement bénéfiques.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors">
              Nous contacter <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div>
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/20">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold text-[#D4A017] mb-2">1</div>
                  <p className="text-white/90 text-sm">Province canadienne</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[#D4A017] mb-2">20+</div>
                  <p className="text-white/90 text-sm">Pays francophones d'Afrique</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[#D4A017] mb-2">6</div>
                  <p className="text-white/90 text-sm">Valeurs fondamentales</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[#D4A017] mb-2">∞</div>
                  <p className="text-white/90 text-sm">Opportunités d'affaires</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#D4A017] to-[#B8860B]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center text-[#1A1A1A]">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">Contactez le REDA-NB dès aujourd'hui</h2>
          <p className="text-lg text-[#1A1A1A]/85 mb-9 max-w-2xl mx-auto">
            Faites partie de la communauté entrepreneuriale dynamique de la diaspora africaine francophone du Nouveau-Brunswick.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors shadow-lg">
            Contactez-nous <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
