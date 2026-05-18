import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Quote, ArrowRight, Star } from 'lucide-react';
import { MEMBERSHIP_OPTIONS, TESTIMONIALS, loc } from '../mock/data';
import { useT } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from '../hooks/use-toast';

const BENEFIT_KEYS = ['memBenList1','memBenList2','memBenList3','memBenList4','memBenList5','memBenList6','memBenList7'];

const Membership = () => {
  const t = useT();
  const { language } = useLanguage();
  const [tIdx, setTIdx] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({ title: t('thankYou'), description: t('msgReceived') });
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25"><img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80" alt="" className="w-full h-full object-cover" /></div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-[#D4A017]/20 backdrop-blur border border-[#D4A017]/40">
            <span className="text-sm font-semibold text-[#D4A017]">{t('memBadge')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl mb-8">{t('memHeroTitle')}</h1>
          <a href="#membership-options" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors shadow-lg">
            {t('joinReda')} <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <section id="benefits" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-4">{t('memBenefitsEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">{t('memBenefitsTitle')}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{t('memBenefitsText')}</p>
            <a href="#membership-options" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
              {t('joinReda')} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <ul className="space-y-4">
            {BENEFIT_KEYS.map((k) => (
              <li key={k} className="flex items-start gap-4 p-5 rounded-xl bg-blue-50 border border-blue-100">
                <div className="w-8 h-8 rounded-full bg-[#D4A017] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-5 h-5 text-[#1A1A1A]" strokeWidth={3} />
                </div>
                <span className="text-gray-800 font-medium">{t(k)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{t('memTestiEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">{t('memTestiTitle')}</h2>
          </div>

          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-10 lg:p-14 shadow-lg relative">
            <Quote className="w-14 h-14 text-[#1565C0]/20 mb-4" />
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed mb-8 italic">« {loc(TESTIMONIALS[tIdx].quote, language)} »</p>
            <div className="flex items-center gap-1 mb-3">
              {[1,2,3,4,5].map(n => <Star key={`star-${n}`} className="w-5 h-5 fill-[#D4A017] text-[#D4A017]" />)}
            </div>
            <p className="font-bold text-gray-900">{TESTIMONIALS[tIdx].name}</p>
            <p className="text-gray-600 text-sm">{loc(TESTIMONIALS[tIdx].role, language)}</p>

            <div className="flex items-center justify-center gap-3 mt-10">
              <button onClick={() => setTIdx((tIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-11 h-11 rounded-full border border-[#1565C0] text-[#1565C0] flex items-center justify-center hover:bg-[#1565C0] hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((te, i) => (
                  <button key={te.id} onClick={() => setTIdx(i)} className={`h-2 rounded-full transition-all ${i === tIdx ? 'w-8 bg-[#1565C0]' : 'w-2 bg-[#1565C0]/30'}`} />
                ))}
              </div>
              <button onClick={() => setTIdx((tIdx + 1) % TESTIMONIALS.length)} className="w-11 h-11 rounded-full border border-[#1565C0] text-[#1565C0] flex items-center justify-center hover:bg-[#1565C0] hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="membership-options" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{t('memOptionsEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">{t('memOptionsTitle')}</h2>
            <p className="text-lg text-gray-700">{t('memOptionsText')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MEMBERSHIP_OPTIONS.map((opt) => (
              <div key={opt.id} className={`relative p-8 rounded-3xl border-2 transition-all hover:shadow-xl ${opt.popular ? 'border-[#D4A017] bg-gradient-to-br from-[#1565C0] to-[#0d4a9e] text-white shadow-xl scale-[1.02]' : 'border-[#1565C0]/15 bg-white hover:border-[#1565C0]/50'}`}>
                {opt.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#D4A017] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider">{t('popular')}</span>
                )}
                <h3 className={`text-xl font-bold mb-3 ${opt.popular ? 'text-white' : 'text-gray-900'}`}>{loc(opt.title, language)}</h3>
                <div className="mb-5">
                  <span className={`text-4xl font-bold ${opt.popular ? 'text-[#D4A017]' : 'text-[#1565C0]'}`}>${opt.price}</span>
                  <span className={`text-sm ml-1 ${opt.popular ? 'text-white/80' : 'text-gray-500'}`}>{t('perYear')}</span>
                </div>
                <p className={`text-sm leading-relaxed mb-6 min-h-[60px] ${opt.popular ? 'text-white/90' : 'text-gray-600'}`}>{loc(opt.description, language)}</p>
                <ul className="space-y-2.5 mb-7">
                  {opt.features.map((f, j) => (
                    <li key={`${opt.id}-f-${j}`} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${opt.popular ? 'text-[#D4A017]' : 'text-[#1565C0]'}`} strokeWidth={3} />
                      <span className={opt.popular ? 'text-white/95' : 'text-gray-700'}>{loc(f, language)}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => toast({ title: t('inscription'), description: loc(opt.title, language) })} className={`w-full py-3 rounded-full font-semibold transition-colors ${opt.popular ? 'bg-[#D4A017] text-[#1A1A1A] hover:bg-[#B8860B] hover:text-white' : 'bg-[#1565C0] text-white hover:bg-[#0d4a9e]'}`}>
                  {t('signUp')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#0a3a82]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A017] mb-3">{t('partnersEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{t('partnersTitle')}</h2>
            <p className="text-white/90 leading-relaxed mb-3">{t('partnersText')}</p>
            <button onClick={() => toast({ title: t('thankYou'), description: t('msgReceived') })} className="inline-flex items-center gap-2 px-7 py-3.5 mt-6 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors">
              {t('becomePartner')}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 space-y-4">
            <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder={t('name') + ' *'} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder={t('email') + ' *'} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <input required value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder={t('phone') + ' *'} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <textarea value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder={t('message')} rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0] resize-none" />
            <button type="submit" className="w-full py-3 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">{t('send')}</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Membership;
