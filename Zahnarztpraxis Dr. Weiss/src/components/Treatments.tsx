import { useScrollReveal } from '../hooks/useScrollReveal';

const treatments = [
  {
    title: 'Implantate',
    description: 'Dauerhafte und natürlich wirkende Zahnimplantate für ein lückenloses, strahlendes Lächeln.',
    icon: '🔩',
    highlight: true,
  },
  {
    title: 'Kronen & Brücken',
    description: 'Hochwertiger Zahnersatz für beschädigte oder fehlende Zähne – ästhetisch und funktional.',
    icon: '👑',
    highlight: false,
  },
  {
    title: 'Veneers',
    description: 'Hauchdünne Keramikschalen für ein perfektes Hollywood-Lächeln und makellose Zahnästhetik.',
    icon: '💎',
    highlight: false,
  },
  {
    title: 'Prothesen',
    description: 'Komfortable Teil- und Vollprothesen mit natürlichem Aussehen und perfektem Sitz.',
    icon: '🦷',
    highlight: false,
  },
  {
    title: 'Zahnfüllungen',
    description: 'Ästhetische Kompositfüllungen in Zahnfarbe – unsichtbar und langlebig.',
    icon: '🪥',
    highlight: false,
  },
  {
    title: 'Zahnaufhellung',
    description: 'Professionelles Bleaching für strahlend weiße Zähne – sicher und schonend.',
    icon: '⚡',
    highlight: true,
  },
  {
    title: 'Zahnspangen',
    description: 'Moderne Zahnkorrekturen mit transparenten Alignern oder klassischen Brackets.',
    icon: '😬',
    highlight: false,
  },
];

export default function Treatments() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="treatments" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light text-primary rounded-full text-sm font-semibold mb-6">
            ✨ Behandlungen & Produkte
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Erstklassige <span className="text-primary">Behandlungen</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Entdecken Sie unser breites Spektrum an Behandlungen und Produkten für Ihre 
            optimale Zahngesundheit und ein strahlendes Lächeln.
          </p>
        </div>

        {/* Treatments Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {treatments.map((treatment, index) => (
            <div
              key={treatment.title}
              className={`group relative bg-white rounded-2xl p-6 border transition-all duration-500 card-hover ${
                treatment.highlight
                  ? 'border-primary/30 shadow-lg shadow-primary/10'
                  : 'border-gray-100 shadow-sm'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {treatment.highlight && (
                <div className="absolute -top-3 right-4 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                  Beliebt
                </div>
              )}

              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {treatment.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors duration-300">
                {treatment.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {treatment.description}
              </p>

              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
