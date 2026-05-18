import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, MapPin, Clock } from 'lucide-react';
import { JOBS, loc } from '../mock/data';
import { useT } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const Career = () => {
  const t = useT();
  const { language } = useLanguage();

  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25"><img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=80" alt="" className="w-full h-full object-cover" /></div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-white">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-[#D4A017]/20 backdrop-blur border border-[#D4A017]/40">
            <span className="text-sm font-semibold text-[#D4A017]">{t('careerBadge')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-4xl mb-5">{t('careerHeroTitle')}</h1>
          <p className="text-xl text-white/90 max-w-2xl">{t('careerHeroSub')}</p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10 space-y-6">
          {JOBS.map((j, i) => (
            <article key={i} className="group p-7 lg:p-10 rounded-3xl border-2 border-[#1565C0]/15 hover:border-[#1565C0] hover:shadow-xl transition-all flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-7 h-7 text-[#1565C0]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{loc(j.title, language)}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                  <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#1565C0]" />{loc(j.type, language)}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#1565C0]" />{loc(j.location, language)}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{loc(j.desc, language)}</p>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors whitespace-nowrap">
                {t('apply')} <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Career;
