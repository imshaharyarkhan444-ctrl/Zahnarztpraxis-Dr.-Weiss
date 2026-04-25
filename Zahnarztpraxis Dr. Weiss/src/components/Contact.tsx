import { useScrollReveal } from '../hooks/useScrollReveal';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light text-primary rounded-full text-sm font-semibold mb-6">
            <MapPin size={16} />
            Kontakt & Anfahrt
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            So <span className="text-primary">erreichen</span> Sie uns
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Wir sind zentral in Himberg bei Wien gelegen und leicht erreichbar. 
            Kontaktieren Sie uns jederzeit – wir sind gerne für Sie da.
          </p>
        </div>

        <div className={`grid lg:grid-cols-3 gap-8 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Contact Cards */}
          <a
            href="https://maps.google.com/?q=Wienerstraße+4-8/2/2,+2325+Himberg+bei+Wien"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gray-50 rounded-2xl p-6 hover:bg-primary-light transition-all duration-300 card-hover border border-gray-100"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary-light group-hover:bg-primary flex items-center justify-center mb-4 transition-all duration-300">
              <MapPin size={24} className="text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Adresse</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Wienerstraße 4-8/2/2<br />
              2325 Himberg bei Wien<br />
              Österreich
            </p>
            <div className="mt-4 flex items-center gap-1 text-primary text-sm font-semibold">
              <ExternalLink size={14} />
              Route planen
            </div>
          </a>

          <a
            href="tel:+4322358632"
            className="group bg-gray-50 rounded-2xl p-6 hover:bg-primary-light transition-all duration-300 card-hover border border-gray-100"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary-light group-hover:bg-primary flex items-center justify-center mb-4 transition-all duration-300">
              <Phone size={24} className="text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Telefon</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              +43 2235 86323
            </p>
            <p className="text-gray-400 text-xs mt-1">Mo–Fr während der Öffnungszeiten</p>
            <div className="mt-4 flex items-center gap-1 text-primary text-sm font-semibold">
              <Phone size={14} />
              Jetzt anrufen
            </div>
          </a>

          <a
            href="mailto:weiss@zahnweiss.at"
            className="group bg-gray-50 rounded-2xl p-6 hover:bg-primary-light transition-all duration-300 card-hover border border-gray-100"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary-light group-hover:bg-primary flex items-center justify-center mb-4 transition-all duration-300">
              <Mail size={24} className="text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">E-Mail</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              weiss@zahnweiss.at
            </p>
            <p className="text-gray-400 text-xs mt-1">Antwort innerhalb von 24 Stunden</p>
            <div className="mt-4 flex items-center gap-1 text-primary text-sm font-semibold">
              <Mail size={14} />
              E-Mail senden
            </div>
          </a>
        </div>

        {/* Google Map */}
        <div className={`rounded-2xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <iframe
            title="Standort Zahnarztpraxis Dr. Weiss in Himberg bei Wien"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2665.8!2d16.4377!3d48.0797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476da5d5f5f5f5f5%3A0x0!2sWienerstra%C3%9Fe%204-8%2C%202325%20Himberg!5e0!3m2!1sde!2sat!4v1700000000000!5m2!1sde!2sat"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
