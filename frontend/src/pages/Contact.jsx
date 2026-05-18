import React, { useState } from 'react';
import { MapPin, Phone, Mail, Printer, ExternalLink } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '', terms: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.terms) { toast({ title: 'Conditions requises', description: 'Veuillez accepter les conditions générales.' }); return; }
    toast({ title: 'Merci !', description: 'Votre message a bien été reçu. Nous vous contacterons rapidement.' });
    setForm({ name: '', email: '', message: '', terms: false });
  };

  return (
    <div>
      <section className="relative bg-gradient-to-br from-[#7e23a7] to-[#5e1a7d]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <div className="grid lg:grid-cols-3 gap-10 text-white">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-3">Trouvez-nous</p>
              <div className="flex gap-3">
                <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <p className="leading-relaxed">416, rue York, Suite 100A<br />Fredericton (Nouveau-Brunswick)<br />Canada<br />E3B 3P7</p>
                  <a href="https://maps.google.com/?q=416+York+St+Suite+100A+Fredericton+NB" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 underline hover:no-underline text-sm font-semibold">
                    Voir la carte <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-3">Téléphone</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3"><Phone className="w-5 h-5" /><div><span className="text-white/80 text-sm">Bureau : </span><a href="tel:5064585646" className="hover:underline">506-458-5646</a></div></div>
                <div className="flex items-center gap-3"><Phone className="w-5 h-5" /><div><span className="text-white/80 text-sm">Sans frais : </span><a href="tel:18006685313" className="hover:underline">1-800-668-5313</a></div></div>
                <div className="flex items-center gap-3"><Printer className="w-5 h-5" /><div><span className="text-white/80 text-sm">Télécopieur : </span>506-459-3634</div></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-3">Courriel</p>
              <a href="mailto:info@tianb.com" className="flex items-center gap-3 hover:underline"><Mail className="w-5 h-5" /> info@tianb.com</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Contactez-nous</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Vous souhaitez adhérer, vous former, participer à nos événements ou commanditer ? Remplissez le formulaire, nous vous dirigerons vers la bonne personne.
            </p>
            <div className="bg-purple-50 rounded-3xl p-7 border border-purple-100 mb-6">
              <p className="font-bold text-gray-900 mb-3">Siège social</p>
              <p className="text-gray-700 mb-3 text-sm">416 York Street, Suite 100A, Fredericton NB</p>
              <a href="mailto:info@tianb.com" className="block text-[#7e23a7] hover:underline mb-1">info@tianb.com</a>
              <a href="tel:5064585646" className="block text-[#7e23a7] hover:underline">(506) 458-5646</a>
            </div>
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <iframe
                title="Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2773.2!2d-66.6518395!3d45.9556527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ca42274d33bcaff%3A0x15520dd0bcd2b530!2s416%20York%20St%20Suite%20100A%2C%20Fredericton%2C%20NB!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-[#f3e8ff] rounded-3xl p-8 lg:p-10 space-y-5 self-start">
            <p className="text-gray-700 font-medium mb-1">Remplissez le formulaire et un(e) expert(e) vous contactera rapidement.</p>
            <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="Nom et Prénom" className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-[#7e23a7]" />
            <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="Courriel" className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-[#7e23a7]" />
            <textarea required value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder="Message" rows={6} className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-[#7e23a7] resize-none" />
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input type="checkbox" checked={form.terms} onChange={(e) => setForm({...form, terms: e.target.checked})} className="mt-1 w-4 h-4 accent-[#7e23a7]" />
              <span>J’accepte les conditions générales.</span>
            </label>
            <button type="submit" className="w-full py-3.5 rounded-full bg-[#7e23a7] text-white font-semibold hover:bg-[#6b1d8f] transition-colors">Envoyer</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
