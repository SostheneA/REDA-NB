import React, { useState } from 'react';
import { Calendar, MapPin, Users, Lightbulb, Trophy, ArrowRight } from 'lucide-react';
import { SUMMIT_INFO } from '../mock/data';
import { toast } from '../hooks/use-toast';

const iconMap = { Users, Lightbulb, Trophy };

const Events = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', org: '', message: '', interests: [], terms: false });

  const toggleInterest = (val) => {
    setForm(f => ({ ...f, interests: f.interests.includes(val) ? f.interests.filter(v => v !== val) : [...f.interests, val] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.terms) { toast({ title: 'Conditions requises', description: 'Veuillez accepter les conditions générales.' }); return; }
    toast({ title: 'Merci !', description: 'Votre soumission a bien été reçue.' });
    setForm({ firstName: '', lastName: '', email: '', phone: '', org: '', message: '', interests: [], terms: false });
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Forum Entrepreneurial 2026</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-4xl">
            Le plus important rassemblement de la diaspora entrepreneuriale
          </h1>
          <div className="flex flex-wrap gap-6 text-lg mb-10">
            <div className="flex items-center gap-2"><Calendar className="w-5 h-5" /> {SUMMIT_INFO.dates}</div>
            <div className="flex items-center gap-2"><MapPin className="w-5 h-5" /> {SUMMIT_INFO.venue}</div>
          </div>
          <a href="#contact-form" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#1565C0] font-semibold hover:bg-white/90 transition-colors">
            S’inscrire <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-3 gap-6">
            {SUMMIT_INFO.highlights.map((h, i) => {
              const Icon = iconMap[h.icon];
              return (
                <div key={i} className="p-8 rounded-3xl border-2 border-[#1565C0]/15 hover:border-[#1565C0] hover:shadow-xl transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-[#1565C0]" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{h.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{h.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CITY HOST */}
      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{SUMMIT_INFO.city}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Ville hôte du Forum Entrepreneurial 2026 du REDA-NB</h2>
            <div className="space-y-3 mb-8 text-gray-700">
              <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-[#1565C0]" /> Lieu : {SUMMIT_INFO.venue}</p>
              <p className="flex items-center gap-3"><Calendar className="w-5 h-5 text-[#1565C0]" /> {SUMMIT_INFO.dates}</p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Joignez-vous au plus important rassemblement des entrepreneurs de la diaspora au Nouveau-Brunswick. Organisé par le REDA-NB, cet événement de trois jours réunit des leaders, des innovateurs et des professionnels passionnés qui façonnent l’avenir de l'entrepreneuriat.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden aspect-[4/3]">
            <img src="https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=1200&q=80" alt="Tracadie" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* SOMMET vs GALA */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-14 text-center">Ce qui vous attend</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#1565C0] to-[#1976D2] rounded-3xl p-10 text-white">
              <h3 className="text-3xl font-bold mb-5">Le Forum</h3>
              <p className="text-white/90 leading-relaxed text-lg">
                Participez à une journée de formation et de réflexion stratégique, avec des conférences, panels et ateliers conçus pour répondre aux priorités du secteur. Explorez des approches concrètes en marketing, développement des talents, durabilité et qualité de l’expérience.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#D4A017] to-[#B8860B] rounded-3xl p-10 text-white">
              <h3 className="text-3xl font-bold mb-5">Le Gala</h3>
              <p className="text-white/90 leading-relaxed text-lg">
                Au coucher du soleil, place à la célébration. Le Gala du REDA-NB est une soirée vibrante de reconnaissance, de divertissement, de gastronomie et de rencontres — un moment où l’on rend hommage aux personnes et organisations qui font avancer l'entrepreneuriat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact-form" className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">Contactez-nous</h2>
            <p className="text-lg text-gray-700">Envie de faire partie de l’aventure ? Dites-nous comment vous souhaitez vous impliquer.</p>
          </div>
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 lg:p-12 space-y-5 shadow-lg">
            <p className="font-semibold text-gray-900 mb-2">Je suis intéressé(e) à :</p>
            <div className="space-y-2 mb-4">
              {['Devenir conférencier ou panéliste', 'Commanditer l’événement ou devenir partenaire', 'Soumettre la candidature d’un leader pour un prix du REDA-NB'].map((opt) => (
                <label key={opt} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-blue-50">
                  <input type="checkbox" checked={form.interests.includes(opt)} onChange={() => toggleInterest(opt)} className="w-5 h-5 accent-[#1565C0]" />
                  <span className="text-gray-800">{opt}</span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required value={form.firstName} onChange={(e) => setForm({...form, firstName: e.target.value})} placeholder="Prénom" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
              <input required value={form.lastName} onChange={(e) => setForm({...form, lastName: e.target.value})} placeholder="Nom de famille" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
              <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="Courriel" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
              <input value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder="Téléphone" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            </div>
            <input value={form.org} onChange={(e) => setForm({...form, org: e.target.value})} placeholder="Nom de l’organisation / du commanditaire" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <textarea value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder="Votre message" rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0] resize-none" />
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input type="checkbox" checked={form.terms} onChange={(e) => setForm({...form, terms: e.target.checked})} className="mt-1 w-4 h-4 accent-[#1565C0]" />
              <span>J’accepte les conditions générales.</span>
            </label>
            <button type="submit" className="w-full py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">Envoyer</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Events;
