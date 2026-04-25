import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckCircle } from 'lucide-react';

const features = [
  'Modernste diagnostische Ausstattung',
  'Digitales Röntgen mit minimaler Strahlung',
  'Schmerzfreie Behandlungsmethoden',
  'Individuelle Behandlungspläne',
  'Einfühlsame Betreuung für Angstpatienten',
  'Stetige Fortbildung des Teams',
];

export default function Team() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/dental-team.jpg"
          alt="Das professionelle Team der Zahnarztpraxis Dr. Weiss in Himberg bei Wien"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/75 to-primary/50" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white/90 text-sm font-medium mb-6">
            👨‍⚕️ Unser Team
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 leading-tight">
            Ein Team, das für Ihr{' '}
            <span className="text-accent-light">Lächeln</span> arbeitet
          </h2>
          <p className="text-white/80 text-lg leading-relaxed mb-10">
            Unser engagiertes Team aus erfahrenen Zahnärzten und Fachkräften setzt 
            alles daran, Ihnen die bestmögliche Behandlung zu bieten – in einer 
            Atmosphäre, in der Sie sich wohlfühlen.
          </p>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature}
                className={`flex items-center gap-3 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay: `${index * 100 + 300}ms` }}
              >
                <CheckCircle size={18} className="text-accent-light flex-shrink-0" />
                <span className="text-white/90 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
