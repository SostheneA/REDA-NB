import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, MapPin, Clock } from 'lucide-react';

const JOBS = [
  { title: 'Coordonnateur(trice) de la formation', type: 'Temps plein', location: 'Fredericton, NB', desc: 'Rejoignez notre équipe pour soutenir et coordonner les initiatives de formation destinées aux acteurs du tourisme du Nouveau-Brunswick.' },
  { title: 'Coordonnateur(trice) des communications', type: 'Temps plein', location: 'Fredericton, NB / Hybride', desc: 'Contribuez à la stratégie de communication et au rayonnement de l’AITNB auprès de nos membres et partenaires.' },
  { title: 'Stagiaire en marketing numérique', type: 'Stage', location: 'Hybride / Été 2026', desc: 'Une opportunité pour les étudiants d’acquérir une expérience pratique en marketing au sein d’une organisation provinciale.' },
];

const Career = () => {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#7e23a7] to-[#5e1a7d] overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Carrière</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-4xl mb-5">Rejoignez l’équipe qui façonne l’avenir du tourisme au Nouveau-Brunswick</h1>
          <p className="text-xl text-white/90 max-w-2xl">Découvrez nos offres d’emploi et opportunités actuelles à l’AITNB.</p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10 space-y-6">
          {JOBS.map((j, i) => (
            <article key={i} className="group p-7 lg:p-10 rounded-3xl border-2 border-[#7e23a7]/15 hover:border-[#7e23a7] hover:shadow-xl transition-all flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-7 h-7 text-[#7e23a7]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{j.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                  <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#7e23a7]" />{j.type}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#7e23a7]" />{j.location}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{j.desc}</p>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7e23a7] text-white font-semibold hover:bg-[#6b1d8f] transition-colors whitespace-nowrap">
                Postuler <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Career;
