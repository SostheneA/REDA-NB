import React, { useState } from 'react';
import { Calendar, MapPin, Users, Lightbulb, Trophy, ArrowRight } from 'lucide-react';
import { SUMMIT_INFO, loc } from '../mock/data';
import { useT } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from '../hooks/use-toast';

const iconMap = { Users, Lightbulb, Trophy };

const Events = () => {
  const t = useT();
  const { language } = useLanguage();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', org: '', message: '', interests: [], terms: false });

  const toggleInterest = (val) => {
    setForm(f => ({ ...f, interests: f.interests.includes(val) ? f.interests.filter(v => v !== val) : [...f.interests, val] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.terms) { toast({ title: t('acceptTerms'), description: t('acceptTerms') }); return; }
    toast({ title: t('thankYou'), description: t('msgReceived') });
    setForm({ firstName: '', lastName: '', email: '', phone: '', org: '', message: '', interests: [], terms: false });
  };

  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-30"><img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1920&q=80" alt="" className="w-full h-full object-cover" /></div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-white">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-[#D4A017]/20 backdrop-blur border border-[#D4A017]/40">
            <span className="text-sm font-semibold text-[#D4A017]">{t('eventsBadge')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-4xl">{t('eventsHeroTitle')}</h1>
          <div className="flex flex-wrap gap-6 text-lg mb-10">
            <div className="flex items-center gap-2"><Calendar className="w-5 h-5 text-[#D4A017]" /> {loc(SUMMIT_INFO.dates, language)}</div>
            <div className="flex items-center gap-2"><MapPin className="w-5 h-5 text-[#D4A017]" /> {loc(SUMMIT_INFO.venue, language)}</div>
          </div>
          <a href="#contact-form" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold hover:bg-[#B8860B] hover:text-white transition-colors shadow-lg">
            {t('signUp')} <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-14 text-center">{t('eventsWhatTitle')}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {SUMMIT_INFO.highlights.map((h) => {
              const Icon = iconMap[h.icon];
              return (
                <div key={h.id} className="p-8 rounded-3xl border-2 border-[#1565C0]/15 hover:border-[#1565C0] hover:shadow-xl transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-[#1565C0]" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{t(h.titleKey)}</h3>
                  <p className="text-gray-700 leading-relaxed">{t(h.descKey)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{t('eventsCityEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">{t('eventsCityTitle')}</h2>
            <div className="space-y-3 mb-8 text-gray-700">
              <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-[#1565C0]" /> {t('eventsVenue')} {loc(SUMMIT_INFO.venue, language)}</p>
              <p className="flex items-center gap-3"><Calendar className="w-5 h-5 text-[#1565C0]" /> {loc(SUMMIT_INFO.dates, language)}</p>
            </div>
            <p className="text-gray-700 leading-relaxed">{t('eventsCityText')}</p>
          </div>
          <div className="rounded-3xl overflow-hidden aspect-[4/3]"><img src="https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=1200&q=80" alt="Tracadie" className="w-full h-full object-cover" /></div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-[#1565C0] to-[#0d4a9e] rounded-3xl p-10 text-white">
            <h3 className="text-3xl font-bold mb-5">{t('eventsForumTitle')}</h3>
            <p className="text-white/90 leading-relaxed text-lg">{t('eventsForumText')}</p>
          </div>
          <div className="bg-gradient-to-br from-[#D4A017] to-[#B8860B] rounded-3xl p-10 text-[#1A1A1A]">
            <h3 className="text-3xl font-bold mb-5">{t('eventsGalaTitle')}</h3>
            <p className="leading-relaxed text-lg">{t('eventsGalaText')}</p>
          </div>
        </div>
      </section>

      <section id="contact-form" className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">{t('eventsFormTitle')}</h2>
            <p className="text-lg text-gray-700">{t('eventsFormSub')}</p>
          </div>
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 lg:p-12 space-y-5 shadow-lg">
            <p className="font-semibold text-gray-900 mb-2">{t('eventsInterestTitle')}</p>
            <div className="space-y-2 mb-4">
              {['eventsInterest1','eventsInterest2','eventsInterest3'].map((k) => (
                <label key={k} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-blue-50">
                  <input type="checkbox" checked={form.interests.includes(k)} onChange={() => toggleInterest(k)} className="w-5 h-5 accent-[#1565C0]" />
                  <span className="text-gray-800">{t(k)}</span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required value={form.firstName} onChange={(e) => setForm({...form, firstName: e.target.value})} placeholder={t('firstName')} className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
              <input required value={form.lastName} onChange={(e) => setForm({...form, lastName: e.target.value})} placeholder={t('lastName')} className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
              <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder={t('email')} className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
              <input value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder={t('phone')} className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            </div>
            <input value={form.org} onChange={(e) => setForm({...form, org: e.target.value})} placeholder={t('orgName')} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <textarea value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder={t('yourMessage')} rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0] resize-none" />
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input type="checkbox" checked={form.terms} onChange={(e) => setForm({...form, terms: e.target.checked})} className="mt-1 w-4 h-4 accent-[#1565C0]" />
              <span>{t('acceptTerms')}</span>
            </label>
            <button type="submit" className="w-full py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">{t('send')}</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Events;
