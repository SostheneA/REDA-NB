import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Tag, ArrowRight, Filter } from 'lucide-react';
import { TRAININGS, loc } from '../mock/data';
import { useT } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from '../hooks/use-toast';

const Training = () => {
  const t = useT();
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const filtered = useMemo(() => {
    let result = TRAININGS.filter(tr =>
      loc(tr.title, language).toLowerCase().includes(search.toLowerCase()) &&
      (typeFilter === 'all' || tr.type === typeFilter)
    );
    if (sortBy === 'asc') result = [...result].sort((a, b) => loc(a.title, language).localeCompare(loc(b.title, language)));
    if (sortBy === 'desc') result = [...result].sort((a, b) => loc(b.title, language).localeCompare(loc(a.title, language)));
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, typeFilter, sortBy, language]);

  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25"><img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80" alt="" className="w-full h-full object-cover" /></div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-[#D4A017]/20 backdrop-blur border border-[#D4A017]/40">
            <span className="text-sm font-semibold text-[#D4A017]">{t('trainBadge')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl">{t('trainHeroTitle')}</h1>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{t('trainHowEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">{t('trainHowTitle')}</h2>
            <p className="text-xl text-gray-700 mb-6">{t('trainHowSub')}</p>
            <p className="text-gray-700 leading-relaxed mb-8">{t('trainHowText')}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
              {t('trainContactBtn')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="space-y-5">
            {['trainStep1','trainStep2','trainStep3','trainStep4'].map((k, i) => (
              <li key={k} className="flex items-start gap-5 p-5 rounded-2xl bg-blue-50/70 border border-blue-100">
                <div className="w-10 h-10 rounded-full bg-[#D4A017] text-[#1A1A1A] font-bold flex items-center justify-center flex-shrink-0">{i + 1}</div>
                <p className="text-gray-800 leading-relaxed pt-1.5">{t(k)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">{t('trainListEyebrow')}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">{t('trainListTitle')}</h2>
          </div>

          <div className="bg-white rounded-2xl p-5 lg:p-6 shadow-sm mb-10 flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[240px] relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('trainSearch')} className="w-full pl-11 pr-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            </div>
            <div className="flex items-center gap-2"><Filter className="w-4 h-4 text-gray-500" /><span className="text-sm text-gray-700 font-medium">{t('trainFilterBy')}</span></div>
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-[#1565C0]">
              <option value="all">{t('trainTypeAll')}</option>
              <option value="inPerson">{t('trainTypeInPerson')}</option>
              <option value="online">{t('trainTypeOnline')}</option>
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-[#1565C0]">
              <option value="default">{t('trainSortBy')}</option>
              <option value="asc">{t('trainSortAsc')}</option>
              <option value="desc">{t('trainSortDesc')}</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tr) => (
              <article key={tr.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={tr.image} alt={loc(tr.title, language)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${tr.type === 'online' ? 'bg-[#D4A017] text-[#1A1A1A]' : 'bg-[#1565C0] text-white'}`}>
                    {tr.type === 'online' ? t('trainTypeOnline') : t('trainTypeInPerson')}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{loc(tr.title, language)}</h3>
                  {tr.description && <p className="text-sm text-gray-600 mb-4 leading-relaxed">{loc(tr.description, language)}</p>}
                  <div className="space-y-2 text-sm text-gray-700 mb-5 mt-auto">
                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#1565C0]" /><span>{loc(tr.dateRange, language)}</span></div>
                    <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#1565C0]" /><span>{loc(tr.location, language)}</span></div>
                    <div className="flex items-center gap-2"><Tag className="w-4 h-4 text-[#1565C0]" /><span><strong className="text-[#1565C0]">{t('trainMembers')}: {loc(tr.memberPrice, language)}</strong> · {t('trainNonMembers')}: {loc(tr.nonMemberPrice, language)}</span></div>
                  </div>
                  <button onClick={() => toast({ title: t('inscription'), description: loc(tr.title, language) })} className="w-full py-3 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
                    {t('signUp')}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (<div className="text-center py-16 text-gray-500">{t('trainNotFound')}</div>)}
        </div>
      </section>
    </div>
  );
};

export default Training;
