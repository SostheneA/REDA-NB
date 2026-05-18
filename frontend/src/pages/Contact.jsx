import React, { useState } from 'react';
import { MapPin, Phone, Mail, Printer, ExternalLink } from 'lucide-react';
import { useT } from '../translations';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const t = useT();
  const [form, setForm] = useState({ name: '', email: '', message: '', terms: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.terms) { toast({ title: t('acceptTerms'), description: t('acceptTerms') }); return; }
    toast({ title: t('thankYou'), description: t('msgReceived') });
    setForm({ name: '', email: '', message: '', terms: false });
  };

  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#1565C0] to-[#0a3a82]">
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#D4A017] z-10" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <div className="grid lg:grid-cols-3 gap-10 text-white">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A017] mb-3">{t('contactFind')}</p>
              <div className="flex gap-3">
                <MapPin className="w-6 h-6 flex-shrink-0 mt-1 text-[#D4A017]" />
                <div>
                  <p className="leading-relaxed">434 Allée Willie à Mize<br />Tracadie (Nouveau-Brunswick)<br />Canada<br />E1X 0M4</p>
                  <a href="https://maps.google.com/?q=434+Allée+Willie+à+Mize+Tracadie+NB" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 underline hover:no-underline text-sm font-semibold">
                    {t('contactSeeMap')} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A017] mb-3">{t('contactPhone')}</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#D4A017]" /><div><span className="text-white/80 text-sm">{t('contactOffice')} </span><a href="tel:5065550000" className="hover:underline">506-555-0000</a></div></div>
                <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#D4A017]" /><div><span className="text-white/80 text-sm">{t('contactTollFree')} </span><a href="tel:18005550000" className="hover:underline">1-800-555-0000</a></div></div>
                <div className="flex items-center gap-3"><Printer className="w-5 h-5 text-[#D4A017]" /><div><span className="text-white/80 text-sm">{t('contactFax')} </span>506-555-0001</div></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A017] mb-3">{t('contactEmail')}</p>
              <a href="mailto:info@reda-nb.ca" className="flex items-center gap-3 hover:underline"><Mail className="w-5 h-5 text-[#D4A017]" /> info@reda-nb.ca</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">{t('contactFormTitle')}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{t('contactFormText')}</p>
            <div className="bg-blue-50 rounded-3xl p-7 border border-blue-100 mb-6">
              <p className="font-bold text-gray-900 mb-3">{t('contactHQ')}</p>
              <p className="text-gray-700 mb-3 text-sm">434 Allée Willie à Mize, Tracadie NB</p>
              <a href="mailto:info@reda-nb.ca" className="block text-[#1565C0] hover:underline mb-1">info@reda-nb.ca</a>
              <a href="tel:5065550000" className="block text-[#1565C0] hover:underline">(506) 555-0000</a>
            </div>
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <iframe
                title="Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10000!2d-64.9!3d47.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2sTracadie+NB!5e0!3m2!1sen!2sca!4v1700000000000"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-[#E3F2FD] rounded-3xl p-8 lg:p-10 space-y-5 self-start">
            <p className="text-gray-700 font-medium mb-1">{t('contactFormPlaceholder')}</p>
            <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder={t('contactFullName')} className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder={t('email')} className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-[#1565C0]" />
            <textarea required value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder={t('message')} rows={6} className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-[#1565C0] resize-none" />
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

export default Contact;
