import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Users, Layers, BadgePercent } from 'lucide-react';
import { ARTICLES, ARTICLE_CATEGORY_KEYS, ARTICLE_CATEGORY_MAP, loc } from '../mock/data';
import { useT } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const Publications = () => {
  const t = useT();
  const { language } = useLanguage();
  const [cat, setCat] = useState('catAll');

  const filtered = cat === 'catAll' ? ARTICLES : ARTICLES.filter(a => {
    const m = ARTICLE_CATEGORY_MAP[cat];
    return a.category.fr === m.matchFr || a.category.en === m.matchEn;
  });

  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25"><img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80" alt="" className="w-full h-full object-cover" /></div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-white">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-[#D4A017]/20 backdrop-blur border border-[#D4A017]/40">
            <span className="text-sm font-semibold text-[#D4A017]">{t('pubsBadge')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-4xl mb-5">{t('pubsHeroTitle')}</h1>
          <p className="text-xl text-white/90 max-w-3xl">{t('pubsHeroSub')}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10 text-center">
          <p className="text-lg lg:text-xl text-gray-700 leading-relaxed">{t('pubsIntro')}</p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap gap-3 mb-10">
            {ARTICLE_CATEGORY_KEYS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${cat === c ? 'bg-[#1565C0] text-white' : 'bg-white text-gray-700 hover:bg-blue-100'}`}>
                {t(c)}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <article key={a.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={a.image} alt={loc(a.title, language)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-[#D4A017]/20 text-[#1565C0] font-semibold">{loc(a.category, language)}</span>
                    <span className="text-gray-500">{loc(a.date, language)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{loc(a.title, language)}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{loc(a.excerpt, language)}</p>
                  <button className="inline-flex items-center gap-2 text-[#1565C0] font-semibold group-hover:gap-3 transition-all">
                    {t('readArticle')} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{t('pubsPartnerEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">{t('pubsPartnerTitle')}</h2>
            <p className="text-lg text-gray-700">{t('pubsPartnerSub')}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: FileText, key: 'pubsBenefit1' },
              { icon: Users, key: 'pubsBenefit2' },
              { icon: Layers, key: 'pubsBenefit3' },
              { icon: BadgePercent, key: 'pubsBenefit4' },
            ].map((b) => (
              <div key={b.key} className="p-7 rounded-2xl bg-blue-50 border border-blue-100 hover:bg-white hover:shadow-lg transition-all">
                <b.icon className="w-10 h-10 text-[#1565C0] mb-4" strokeWidth={1.5} />
                <p className="text-gray-800 font-medium leading-relaxed">{t(b.key)}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors">
              {t('pubsPartnerCta')} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Publications;
