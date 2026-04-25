import { MapPin, Phone, Mail, Heart } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'Über Uns' },
  { href: '#services', label: 'Leistungen' },
  { href: '#treatments', label: 'Behandlungen' },
  { href: '#appointment', label: 'Termin' },
  { href: '#contact', label: 'Kontakt' },
];

export default function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950" />

      {/* CTA Banner */}
      <div className="relative bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
            Bereit für Ihr strahlendes Lächeln?
          </h3>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Vereinbaren Sie jetzt Ihren Termin und erleben Sie moderne Zahnmedizin 
            in einer Atmosphäre, die Vertrauen schafft.
          </p>
          <a
            href="#appointment"
            onClick={(e) => scrollTo(e, '#appointment')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:bg-white/90 transition-all duration-300 shadow-xl hover:-translate-y-1 text-lg"
          >
            Termin vereinbaren
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-serif font-bold text-lg text-white">
                W
              </div>
              <div>
                <span className="font-serif font-bold text-lg block">Dr. Weiss</span>
                <span className="text-gray-400 text-xs block">Zahnarztpraxis</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Moderne Zahnmedizin mit persönlicher Note. 
              Schmerzfreie Behandlungen für Ihr strahlendes Lächeln.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Leistungen</h4>
            <ul className="space-y-3">
              {['Implantologie', 'Kieferorthopädie', 'Endodontie', 'Oralchirurgie', 'Prothetik', 'Kinderzahnheilkunde'].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => scrollTo(e, '#services')}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  Wienerstraße 4-8/2/2<br />
                  2325 Himberg bei Wien
                </span>
              </li>
              <li>
                <a href="tel:+4322358632" className="flex items-center gap-3 text-gray-400 hover:text-white text-sm transition-colors">
                  <Phone size={16} className="text-primary flex-shrink-0" />
                  +43 2235 86323
                </a>
              </li>
              <li>
                <a href="mailto:weiss@zahnweiss.at" className="flex items-center gap-3 text-gray-400 hover:text-white text-sm transition-colors">
                  <Mail size={16} className="text-primary flex-shrink-0" />
                  weiss@zahnweiss.at
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Zahnarztpraxis Dr. Weiss. Alle Rechte vorbehalten.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-red-400 fill-red-400" /> in Himberg
          </p>
        </div>
      </div>
    </footer>
  );
}
