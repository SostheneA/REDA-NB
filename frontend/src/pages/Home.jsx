import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone, Network, GraduationCap, Landmark, Play, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { HERO_SLIDES, QUICK_LINKS, BENEFITS, ARTICLES, ARTICLE_CATEGORIES } from '../mock/data';

const iconMap = { Megaphone, Network, GraduationCap, Landmark };

const Home = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCat, setActiveCat] = useState('All');
  const [articleIdx, setArticleIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlideIdx((s) => (s + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[slideIdx];
  const filteredArticles = activeCat === 'All' ? ARTICLES : ARTICLES.filter(a => a.category === activeCat);

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-[#1453c4] overflow-hidden">
        <div className="absolute inset-0">
          {HERO_SLIDES.map((s, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-1000 ${i === slideIdx ? 'opacity-100' : 'opacity-0'}`}
            >
              <img src={s.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#7e23a7]/95 via-[#7e23a7]/80 to-[#7e23a7]/60" />
            </div>
          ))}
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-28 lg:py-40">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-3">
              {slide.title}
            </h1>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-7">
              {slide.subtitle}
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl">{slide.description}</p>
            <Link
              to={slide.ctaLink}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#7e23a7] font-semibold hover:bg-white/90 transition-all hover:gap-3"
            >
              {slide.cta}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Slide controls */}
          <div className="flex items-center gap-3 mt-16">
            <button
              onClick={() => setSlideIdx((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-[#7e23a7] transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSlideIdx((slideIdx + 1) % HERO_SLIDES.length)}
              className="w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-[#7e23a7] transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex gap-2 ml-4">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlideIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${i === slideIdx ? 'w-10 bg-white' : 'w-6 bg-white/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-14 max-w-4xl">
            Votre espace AITNB: Tout ce dont vous avez besoin, en un clic
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUICK_LINKS.map((q, i) => (
              <Link
                key={i}
                to={q.path}
                className="group flex flex-col p-7 border-2 border-[#7e23a7]/20 rounded-2xl hover:border-[#7e23a7] hover:shadow-xl transition-all bg-white"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{q.title}</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-6 flex-1">{q.description}</p>
                <div className="inline-flex items-center gap-1.5 text-[#7e23a7] font-semibold group-hover:gap-2.5 transition-all">
                  {q.cta} <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY JOIN BENEFITS */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#7e23a7]/85" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center text-white max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">Pourquoi rejoindre l’AITNB?</h2>
            <p className="text-lg text-white/90 mb-8">
              Découvrez les avantages exclusifs qui contribuent à la croissance de votre entreprise.
            </p>
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#7e23a7] font-semibold hover:bg-white/90 transition-all"
            >
              Découvrir les avantages de l’adhésion
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {BENEFITS.map((b, i) => {
              const Icon = iconMap[b.icon];
              return (
                <div
                  key={i}
                  className="bg-[#9333c9]/80 backdrop-blur border border-white/15 rounded-2xl p-7 hover:bg-[#9333c9] transition-colors"
                >
                  <Icon className="w-9 h-9 text-white mb-4" strokeWidth={1.5} />
                  <h3 className="text-xl font-bold text-white mb-3">{b.title}</h3>
                  <p className="text-white/90 text-[15px] leading-relaxed">{b.description}</p>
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
            <p className="text-sm font-semibold uppercase tracking-wider text-[#7e23a7] mb-4">Qui sommes-nous</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Rassembler, soutenir et représenter les professionnels du tourisme partout au Nouveau-Brunswick.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              L’AITNB rassemble les acteurs du tourisme, partenaires et défenseurs de l’industrie à travers le Nouveau-Brunswick. Nous favorisons les connexions, apportons du soutien et menons des initiatives pour faire avancer notre secteur, ensemble.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#7e23a7] text-white font-semibold hover:bg-[#6b1d8f] transition-colors"
            >
              Plus sur nous <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] group cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
              alt="Tourisme NB"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center group-hover:bg-white transition-colors">
                <Play className="w-8 h-8 text-[#7e23a7] ml-1" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES SECTION */}
      <section className="py-20 lg:py-28 bg-[#f3e8ff]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 max-w-2xl">
              Au cœur de l’action pour le tourisme
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setArticleIdx(Math.max(0, articleIdx - 1))}
                className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[#7e23a7] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setArticleIdx(Math.min(filteredArticles.length - 3, articleIdx + 1))}
                className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[#7e23a7] hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-12">
            {ARTICLE_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => { setActiveCat(c); setArticleIdx(0); }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCat === c
                    ? 'bg-[#7e23a7] text-white'
                    : 'bg-white text-gray-700 hover:bg-purple-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.slice(articleIdx, articleIdx + 3).map((a) => (
              <Link
                key={a.id}
                to="/publications"
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#4c0a72] block"
              >
                <img src={a.image} alt={a.title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4c0a72] via-[#4c0a72]/60 to-transparent" />
                <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
                  <span className="inline-block w-fit px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-medium mb-3">{a.category}</span>
                  <h3 className="text-2xl font-bold mb-2 leading-tight">{a.title}</h3>
                  <p className="text-sm text-white/85 mb-4 line-clamp-2">{a.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/70">{a.date}</span>
                    <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white group-hover:text-[#7e23a7] transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link to="/publications" className="inline-flex items-center gap-2 text-[#7e23a7] font-semibold hover:gap-3 transition-all">
              Voir plus d’articles <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA JOIN */}
      <section className="py-20 lg:py-28 bg-[#1453c4]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 max-w-3xl mx-auto">Devenir membre de l’AITNB</h2>
          <p className="text-lg text-white/90 mb-9 max-w-2xl mx-auto">
            C’est rejoindre un réseau dynamique de professionnels du tourisme partout au Nouveau-Brunswick.
          </p>
          <Link to="/membership" className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-white text-[#1453c4] font-semibold hover:bg-white/90 transition-colors">
            Devenir membre <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="relative rounded-3xl overflow-hidden aspect-[16/7] group cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
              alt="Tourisme NB"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center group-hover:bg-white transition-colors">
                <Play className="w-10 h-10 text-white group-hover:text-[#7e23a7] ml-1" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
