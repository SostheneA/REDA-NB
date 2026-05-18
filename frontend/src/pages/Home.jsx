import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone, Network, GraduationCap, Landmark, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, QUICK_LINKS, BENEFITS, ARTICLES, ARTICLE_CATEGORY_KEYS, ARTICLE_CATEGORY_MAP, loc } from '../mock/data';
import { useT } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const iconMap = { Megaphone, Network, GraduationCap, Landmark };

const Home = () => {
  const t = useT();
  const { language } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCat, setActiveCat] = useState('catAll');
  const [articleIdx, setArticleIdx] = useState(0);

  useEffect(() => {
    const tm = setInterval(() => setSlideIdx((s) => (s + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(tm);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const slide = HERO_SLIDES[slideIdx];
  const filteredArticles = activeCat === 'catAll' ? ARTICLES : ARTICLES.filter(a => {
    const m = ARTICLE_CATEGORY_MAP[activeCat];
    return a.category.fr === m.matchFr || a.category.en === m.matchEn;
  });

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-[#1565C0] overflow-hidden">
        <div className="absolute inset-0">
          {HERO_SLIDES.map((s, i) => (
            <div key={s.id} className={`absolute inset-0 transition-opacity duration-1000 ${i === slideIdx ? 'opacity-100' : 'opacity-0'}`}>
              <img src={s.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a3a82]/95 via-[#1565C0]/85 to-[#1565C0]/55" />
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-28 lg:py-40">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#D4A017]/20 backdrop-blur border border-[#D4A017]/40">
              <span className="w-2 h-2 rounded-full bg-[#D4A017]" />
              <span className="text-sm font-semibold text-[#D4A017]">{t('homeBadge')}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-3">{t(slide.titleKey)}</h1>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-7">{t(slide.subKey)}</h2>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl">{t(slide.descKey)}</p>
            <Link to={slide.ctaLink} className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-all hover:gap-3 shadow-lg">
              {t(slide.ctaKey)} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="flex items-center gap-3 mt-16">
            <button onClick={() => setSlideIdx((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} className="w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-[#1565C0] transition-colors" aria-label={t('previous')}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setSlideIdx((slideIdx + 1) % HERO_SLIDES.length)} className="w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-[#1565C0] transition-colors" aria-label={t('next')}>
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex gap-2 ml-4">
              {HERO_SLIDES.map((s, i) => (
                <button key={s.id} onClick={() => setSlideIdx(i)} className={`h-1.5 rounded-full transition-all ${i === slideIdx ? 'w-10 bg-white' : 'w-6 bg-white/40'}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-14 max-w-4xl">{t('homeQuickTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUICK_LINKS.map((q) => (
              <Link key={q.titleKey} to={q.path} className="group flex flex-col p-7 border-2 border-[#1565C0]/20 rounded-2xl hover:border-[#1565C0] hover:shadow-xl transition-all bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{t(q.titleKey)}</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-6 flex-1">{t(q.descKey)}</p>
                <div className="inline-flex items-center gap-1.5 text-[#1565C0] font-semibold group-hover:gap-2.5 transition-all">
                  {t(q.ctaKey)} <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1565C0]/90" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center text-white max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">{t('homeWhyTitle')}</h2>
            <p className="text-lg text-white/90 mb-8">{t('homeWhySub')}</p>
            <Link to="/membership" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-all shadow-lg">
              {t('homeWhyCta')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {BENEFITS.map((b) => {
              const Icon = iconMap[b.icon];
              return (
                <div key={b.titleKey} className="bg-[#0d4a9e]/80 backdrop-blur border border-white/15 rounded-2xl p-7 hover:bg-[#0d4a9e] transition-colors">
                  <Icon className="w-9 h-9 text-[#D4A017] mb-4" strokeWidth={1.5} />
                  <h3 className="text-xl font-bold text-white mb-3">{t(b.titleKey)}</h3>
                  <p className="text-white/90 text-[15px] leading-relaxed">{t(b.descKey)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-4">{t('homeAboutEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">{t('homeAboutTitle')}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{t('homeAboutText')}</p>
            <Link to="/about" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
              {t('homeAboutBtn')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80" alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center group-hover:bg-white transition-colors">
                <Play className="w-8 h-8 text-[#1565C0] ml-1" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 max-w-2xl">{t('homeArticlesTitle')}</h2>
            <div className="flex items-center gap-3">
              <button onClick={() => setArticleIdx(Math.max(0, articleIdx - 1))} className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[#1565C0] hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={() => setArticleIdx(Math.min(filteredArticles.length - 3, articleIdx + 1))} className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[#1565C0] hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-12">
            {ARTICLE_CATEGORY_KEYS.map((c) => (
              <button key={c} onClick={() => { setActiveCat(c); setArticleIdx(0); }} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCat === c ? 'bg-[#1565C0] text-white' : 'bg-white text-gray-700 hover:bg-blue-100'}`}>
                {t(c)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.slice(articleIdx, articleIdx + 3).map((a) => (
              <Link key={a.id} to="/publications" className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#082e6b] block">
                <img src={a.image} alt={loc(a.title, language)} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082e6b] via-[#082e6b]/60 to-transparent" />
                <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
                  <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#D4A017]/90 text-[#1A1A1A] text-xs font-bold mb-3">{loc(a.category, language)}</span>
                  <h3 className="text-2xl font-bold mb-2 leading-tight">{loc(a.title, language)}</h3>
                  <p className="text-sm text-white/85 mb-4 line-clamp-2">{loc(a.excerpt, language)}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/70">{loc(a.date, language)}</span>
                    <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-[#D4A017] group-hover:text-[#1A1A1A] transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link to="/publications" className="inline-flex items-center gap-2 text-[#1565C0] font-semibold hover:gap-3 transition-all">
              {t('homeArticlesMore')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA JOIN */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#D4A017] to-[#B8860B]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center text-[#1A1A1A]">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 max-w-3xl mx-auto">{t('homeCtaTitle')}</h2>
          <p className="text-lg text-[#1A1A1A]/90 mb-9 max-w-2xl mx-auto">{t('homeCtaText')}</p>
          <Link to="/membership" className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors shadow-lg">
            {t('homeBecomeMember')} <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* VIDEO */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="relative rounded-3xl overflow-hidden aspect-[16/7] group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center group-hover:bg-white transition-colors">
                <Play className="w-10 h-10 text-white group-hover:text-[#1565C0] ml-1" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
