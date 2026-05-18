import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Quote, ArrowRight, Star } from 'lucide-react';
import { MEMBERSHIP_OPTIONS, TESTIMONIALS } from '../mock/data';
import { toast } from '../hooks/use-toast';

const BENEFITS_LIST = [
  'Des formations pratiques et des ressources adaptées à votre réalité',
  'Du réseautage, du partage d’expérience et de nouvelles collaborations',
  'Une voix forte pour défendre vos intérêts auprès des décideurs',
  'Des tarifs exclusifs pour nos événements, dont le Forum Entrepreneurial annuel',
  'Une visibilité sur nos canaux et dans l’annuaire des membres',
  'Un accès privilégié à l’information stratégique et aux actualités politiques',
  'Des données, études et campagnes pour vous aider à vous démarquer',
];

const Membership = () => {
  const [tIdx, setTIdx] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({ title: 'Merci !', description: 'Votre message a bien été reçu.' });
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Adhésion</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl mb-8">
            Devenir membre du REDA-NB, ce n’est pas simplement adhérer à une association — c’est rejoindre un réseau dynamique et solidaire d'entrepreneurs de la diaspora engagés aux quatre coins du Nouveau-Brunswick.
          </h1>
          <a href="#membership-options" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#1565C0] font-semibold hover:bg-white/90 transition-colors">
            Rejoindre le REDA-NB <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-4">Avantages de l’adhésion</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Un réseau solide. Du soutien concret. Des résultats durables.</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Rejoindre le REDA-NB, c’est faire partie d’une communauté qui vous comprend, vous soutient et vous fait avancer.
            </p>
            <a href="#membership-options" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
              Rejoindre le REDA-NB <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <ul className="space-y-4">
            {BENEFITS_LIST.map((b, i) => (
              <li key={i} className="flex items-start gap-4 p-5 rounded-xl bg-blue-50 border border-blue-100">
                <div className="w-8 h-8 rounded-full bg-[#1565C0] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-5 h-5 text-white" strokeWidth={3} />
                </div>
                <span className="text-gray-800 font-medium">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">Ce que nos membres disent de nous</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">Des expériences vécues par des entrepreneurs, comme vous.</h2>
          </div>

          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-10 lg:p-14 shadow-lg relative">
            <Quote className="w-14 h-14 text-[#1565C0]/20 mb-4" />
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed mb-8 italic">« {TESTIMONIALS[tIdx].quote} »</p>
            <div className="flex items-center gap-1 mb-3">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-[#1565C0] text-[#1565C0]" />)}
            </div>
            <p className="font-bold text-gray-900">{TESTIMONIALS[tIdx].name}</p>
            <p className="text-gray-600 text-sm">{TESTIMONIALS[tIdx].role}</p>

            <div className="flex items-center justify-center gap-3 mt-10">
              <button onClick={() => setTIdx((tIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-11 h-11 rounded-full border border-[#1565C0] text-[#1565C0] flex items-center justify-center hover:bg-[#1565C0] hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} onClick={() => setTIdx(i)} className={`h-2 rounded-full transition-all ${i === tIdx ? 'w-8 bg-[#1565C0]' : 'w-2 bg-[#1565C0]/30'}`} />
                ))}
              </div>
              <button onClick={() => setTIdx((tIdx + 1) % TESTIMONIALS.length)} className="w-11 h-11 rounded-full border border-[#1565C0] text-[#1565C0] flex items-center justify-center hover:bg-[#1565C0] hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP OPTIONS */}
      <section id="membership-options" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">Options d’adhésion</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">Des formules flexibles pour tous les entrepreneurs</h2>
            <p className="text-lg text-gray-700">
              Le REDA-NB propose plusieurs formules d’adhésion adaptées aux besoins des entrepreneurs, fournisseurs, étudiants et organisations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MEMBERSHIP_OPTIONS.map((opt, i) => (
              <div
                key={i}
                className={`relative p-8 rounded-3xl border-2 transition-all hover:shadow-xl ${
                  opt.popular
                    ? 'border-[#1565C0] bg-gradient-to-br from-[#1565C0] to-[#1976D2] text-white shadow-xl scale-[1.02]'
                    : 'border-[#1565C0]/15 bg-white hover:border-[#1565C0]/50'
                }`}
              >
                {opt.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white text-[#1565C0] text-xs font-bold uppercase tracking-wider">Populaire</span>
                )}
                <h3 className={`text-xl font-bold mb-3 ${opt.popular ? 'text-white' : 'text-gray-900'}`}>{opt.title}</h3>
                <div className="mb-5">
                  <span className={`text-4xl font-bold ${opt.popular ? 'text-white' : 'text-[#1565C0]'}`}>${opt.price}</span>
                  <span className={`text-sm ml-1 ${opt.popular ? 'text-white/80' : 'text-gray-500'}`}>/ an</span>
                </div>
                <p className={`text-sm leading-relaxed mb-6 min-h-[60px] ${opt.popular ? 'text-white/90' : 'text-gray-600'}`}>{opt.description}</p>
                <ul className="space-y-2.5 mb-7">
                  {opt.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${opt.popular ? 'text-white' : 'text-[#1565C0]'}`} strokeWidth={3} />
                      <span className={opt.popular ? 'text-white/95' : 'text-gray-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => toast({ title: 'Inscription', description: `Redirection vers l’inscription : ${opt.title}` })}
                  className={`w-full py-3 rounded-full font-semibold transition-colors ${
                    opt.popular ? 'bg-white text-[#1565C0] hover:bg-white/90' : 'bg-[#1565C0] text-white hover:bg-[#0d4a9e]'
                  }`}
                >
                  Inscrivez-vous
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREFERRED PARTNERS */}
      <section className="py-20 lg:py-28 bg-[#1565C0]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-3">Partenaires privilégiés</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Des avantages exclusifs réservés aux membres</h2>
            <p className="text-white/90 leading-relaxed mb-3">
              Grâce à notre programme de partenaires privilégiés, les membres du REDA-NB ont accès à des offres exclusives et des services adaptés à leurs besoins.
            </p>
            <p className="text-sm text-white/70 mt-6 mb-4">Bientôt en ligne : consultez la liste de nos partenaires privilégiés actifs.</p>
            <button onClick={() => toast({ title: 'Merci !', description: 'Demande envoyée. Nous vous contacterons sous peu.' })} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#1565C0] font-semibold hover:bg-white/90 transition-colors">
              Devenir partenaire privilégié
            </button>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 space-y-4">
            <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="Nom *" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="Courriel *" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <input required value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder="Téléphone *" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <textarea value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder="Message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#1565C0] resize-none" />
            <button type="submit" className="w-full py-3 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">Envoyer</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Membership;
