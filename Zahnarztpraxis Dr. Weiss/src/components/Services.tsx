import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  {
    title: 'Endodontie',
    description: 'Professionelle Wurzelkanalbehandlungen mit modernster Technologie für den Erhalt Ihrer natürlichen Zähne.',
    icon: '🦷',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Implantologie',
    description: 'Hochwertige Zahnimplantate als dauerhafte Lösung für fehlende Zähne – natürlich aussehend und langlebig.',
    icon: '⚙️',
    color: 'from-indigo-500 to-blue-400',
  },
  {
    title: 'Kieferorthopädie',
    description: 'Moderne Zahnregulierungen für ein perfektes Lächeln – für Kinder, Jugendliche und Erwachsene.',
    icon: '😁',
    color: 'from-violet-500 to-purple-400',
  },
  {
    title: 'Oralchirurgie',
    description: 'Schonende chirurgische Eingriffe mit minimalinvasiven Techniken für schnelle Genesung.',
    icon: '🏥',
    color: 'from-teal-500 to-emerald-400',
  },
  {
    title: 'Kinderzahnheilkunde',
    description: 'Einfühlsame und kindgerechte Behandlungen in entspannter Atmosphäre für unsere jüngsten Patienten.',
    icon: '👶',
    color: 'from-pink-500 to-rose-400',
  },
  {
    title: 'Parodontologie',
    description: 'Behandlung von Zahnfleischerkrankungen und Vorbeugung für gesundes Zahnfleisch und starke Zähne.',
    icon: '🩺',
    color: 'from-amber-500 to-orange-400',
  },
  {
    title: 'Prothetik',
    description: 'Hochwertiger Zahnersatz – von Kronen und Brücken bis hin zu Teil- und Vollprothesen.',
    icon: '✨',
    color: 'from-sky-500 to-blue-400',
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="py-20 lg:py-28 gradient-light relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light text-primary rounded-full text-sm font-semibold mb-6">
            🦷 Unsere Leistungen
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Umfassende <span className="text-primary">zahnmedizinische</span> Versorgung
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Von der Vorsorge bis zur ästhetischen Zahnheilkunde – wir bieten Ihnen das gesamte 
            Spektrum moderner Zahnmedizin unter einem Dach.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-500 card-hover border border-gray-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {service.description}
              </p>

              {/* Bottom accent */}
              <div className="mt-5 pt-4 border-t border-gray-50">
                <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:gap-3 transition-all duration-300">
                  Mehr erfahren
                  <span className="text-lg">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
