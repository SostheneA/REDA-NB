import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Tag, ArrowRight, Filter } from 'lucide-react';
import { TRAININGS } from '../mock/data';
import { toast } from '../hooks/use-toast';

const Training = () => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Tous');
  const [sortBy, setSortBy] = useState('default');

  const filtered = useMemo(() => {
    let result = TRAININGS.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase()) &&
      (typeFilter === 'Tous' || t.type === typeFilter)
    );
    if (sortBy === 'asc') result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'desc') result = [...result].sort((a, b) => b.title.localeCompare(a.title));
    return result;
  }, [search, typeFilter, sortBy]);

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82] overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-5">Formation & Éducation</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl">
            Que vous soyez en début de parcours ou déjà bien établi dans le secteur, les formations du REDA-NB sont pensées pour vous aider évoluer. Conçues avec des experts de l’industrie, elles sont flexibles, concrètes et adaptées à vos besoins.
          </h1>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">Comment ça fonctionne</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">Commencer une formation avec le REDA-NB</h2>
            <p className="text-xl text-gray-700 mb-6">Inscription simple, accompagnement garanti</p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Démarrer une formation avec le REDA-NB est facile. Nos services sont conçus pour s’adapter à vos besoins, que ce soit pour vous ou votre équipe. Inscription individuelle ou formation de groupe : nous vous accompagnons du début à la fin.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
              Contactez-nous pour une offre personnalisée <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="space-y-5">
            {[
              'Consultez la liste de nos formations ci-dessous pour trouver celle qui correspond à vos objectifs.',
              'Toutes les formations en ligne peuvent être suivies à votre rythme.',
              'Pour vous inscrire, suivez le lien associé à chaque formation ou contactez notre équipe.',
              'Des formations en groupe ou des options personnalisées sont disponibles sur demande.',
            ].map((s, i) => (
              <li key={i} className="flex items-start gap-5 p-5 rounded-2xl bg-blue-50/70 border border-blue-100">
                <div className="w-10 h-10 rounded-full bg-[#1565C0] text-white font-bold flex items-center justify-center flex-shrink-0">{i + 1}</div>
                <p className="text-gray-800 leading-relaxed pt-1.5">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRAININGS LIST */}
      <section className="py-20 lg:py-28 bg-[#E3F2FD]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1565C0] mb-3">Nos formations</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">Trouvez le programme qui vous correspond</h2>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl p-5 lg:p-6 shadow-sm mb-10 flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[240px] relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher une formation..." className="w-full pl-11 pr-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-700 font-medium">Filtrer par:</span>
            </div>
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-[#1565C0]">
              <option value="Tous">Type : Tous</option>
              <option value="En personne">En personne</option>
              <option value="En ligne">En ligne</option>
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-[#1565C0]">
              <option value="default">Trier par</option>
              <option value="asc">Nom (A-Z)</option>
              <option value="desc">Nom (Z-A)</option>
            </select>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((t) => (
              <article key={t.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={t.image} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${t.type === 'En ligne' ? 'bg-[#D4A017] text-white' : 'bg-[#1565C0] text-white'}`}>
                    {t.type}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{t.title}</h3>
                  {t.description && <p className="text-sm text-gray-600 mb-4 leading-relaxed">{t.description}</p>}
                  <div className="space-y-2 text-sm text-gray-700 mb-5 mt-auto">
                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#1565C0]" /><span>{t.dateRange}</span></div>
                    <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#1565C0]" /><span>{t.location}</span></div>
                    <div className="flex items-center gap-2"><Tag className="w-4 h-4 text-[#1565C0]" /><span><strong className="text-[#1565C0]">Membres: {t.memberPrice}</strong> · Non-membres: {t.nonMemberPrice}</span></div>
                  </div>
                  <button onClick={() => toast({ title: 'Inscription', description: `Vous serez redirigé vers : ${t.title}` })} className="w-full py-3 rounded-full bg-[#1565C0] text-white font-semibold hover:bg-[#0d4a9e] transition-colors">
                    S’inscrire
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">Aucune formation trouvée.</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Training;
