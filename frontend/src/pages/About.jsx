import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Users, Heart, Scale, ShieldCheck, Globe2, Handshake } from 'lucide-react';
import { VALUE_KEYS, MISSION_KEYS } from '../mock/data';
import { useT } from '../translations';

const VALUE_ICONS = [ShieldCheck, Users, Globe2, Heart, Scale, Handshake];

const About = () => {
  const t = useT();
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
              <span className="text-sm font-semibold text-[#D4A017]">{t('aboutBadge')}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">{t('aboutHeroTitle')}</h1>
          </div>
        </div>
      </section>

      {/* IDENTITÉ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-4">{t('aboutIdentityEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{t('aboutIdentityTitle')}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              <strong>{t('aboutLegalName')} </strong>{t('aboutLegalNameVal')}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              <strong>{t('aboutLegalForm')} </strong>{t('aboutLegalFormVal')}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              <strong>{t('aboutHQ')} </strong>{t('aboutHQVal')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/membership" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors">
                {t('joinReda')} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/membership" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#1565C0] text-[#1565C0] font-semibold hover:bg-[#1565C0] hover:text-white transition-colors">
                {t('aboutBenefitsBtn')}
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
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{t('ourVision')}</h3>
              <p className="text-gray-700 leading-relaxed">{t('ourVisionText')}</p>
            </div>
            <div className="bg-gradient-to-br from-[#D4A017] to-[#B8860B] rounded-3xl p-10 text-[#1A1A1A] shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#1A1A1A]/15 flex items-center justify-center mb-5">
                <Target className="w-7 h-7 text-[#1A1A1A]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">{t('ourMission')}</h3>
              <p className="leading-relaxed">{t('ourMissionText')}</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">{t('ourMissionConcrete')}</h3>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
              {MISSION_KEYS.map((mk, i) => (
                <div key={mk} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4A017] text-[#1A1A1A] font-bold flex items-center justify-center flex-shrink-0">{i + 1}</div>
                  <p className="text-gray-800 leading-relaxed pt-1.5">{t(mk)}</p>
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
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{t('valuesEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">{t('valuesTitle')}</h2>
            <p className="text-lg text-gray-700">{t('valuesSub')}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {VALUE_KEYS.map((v, i) => {
              const Icon = VALUE_ICONS[i] || Heart;
              return (
                <div key={v.titleKey} className="group p-7 rounded-2xl border-2 border-gray-100 hover:border-[#D4A017] hover:shadow-lg transition-all bg-white text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#E3F2FD] group-hover:bg-[#D4A017] flex items-center justify-center mb-4 mx-auto transition-colors">
                    <Icon className="w-7 h-7 text-[#1565C0] group-hover:text-[#1A1A1A] transition-colors" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t(v.titleKey)}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{t(v.descKey)}</p>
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
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A017] mb-3">{t('territoryEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{t('territoryTitle')}</h2>
            <p className="text-white/90 leading-relaxed mb-5 text-lg">{t('territoryText1')}</p>
            <p className="text-white/85 leading-relaxed mb-8">{t('territoryText2')}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors">
              {t('contactUs')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div>
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/20">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div><div className="text-4xl font-bold text-[#D4A017] mb-2">1</div><p className="text-white/90 text-sm">{t('statProvince')}</p></div>
                <div><div className="text-4xl font-bold text-[#D4A017] mb-2">20+</div><p className="text-white/90 text-sm">{t('statCountries')}</p></div>
                <div><div className="text-4xl font-bold text-[#D4A017] mb-2">6</div><p className="text-white/90 text-sm">{t('statValues')}</p></div>
                <div><div className="text-4xl font-bold text-[#D4A017] mb-2">∞</div><p className="text-white/90 text-sm">{t('statOpps')}</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#D4A017] to-[#B8860B]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center text-[#1A1A1A]">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5">{t('aboutCtaTitle')}</h2>
          <p className="text-lg text-[#1A1A1A]/85 mb-9 max-w-2xl mx-auto">{t('aboutCtaText')}</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors shadow-lg">
            {t('contactUs')} <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
