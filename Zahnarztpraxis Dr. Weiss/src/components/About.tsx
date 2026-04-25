import { useScrollReveal } from '../hooks/useScrollReveal';
import { Award, Users, Clock, Stethoscope } from 'lucide-react';

const stats = [
  { icon: Users, value: '5000+', label: 'Zufriedene Patienten' },
  { icon: Award, value: '20+', label: 'Jahre Erfahrung' },
  { icon: Stethoscope, value: '15+', label: 'Behandlungen' },
  { icon: Clock, value: '98%', label: 'Zufriedenheitsrate' },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/about-clinic.jpg"
                alt="Zahnärztin Dr. Weiss berät eine Patientin in der modernen Praxis"
                className="w-full h-[400px] lg:h-[520px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-4 sm:right-4 lg:-right-6 bg-white rounded-2xl shadow-xl p-5 max-w-[220px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                  <Award size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">20+</p>
                  <p className="text-xs text-gray-500">Jahre Erfahrung</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light text-primary rounded-full text-sm font-semibold mb-6">
              <Stethoscope size={16} />
              Über unsere Praxis
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Moderne Zahnmedizin mit{' '}
              <span className="text-primary">persönlicher Note</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Die Zahnarztpraxis Dr. Weiss in Himberg bei Wien steht für höchste medizinische 
              Qualität in Verbindung mit einem warmen, patientenorientierten Ansatz. Unser Ziel 
              ist es, Ihnen eine komfortable und angstfreie Behandlung zu bieten.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Mit modernster Ausstattung und fortschrittlichen Behandlungsmethoden sorgen wir 
              dafür, dass Sie die bestmögliche zahnmedizinische Versorgung erhalten. Unser 
              erfahrenes Team nimmt sich Zeit für jeden Patienten und entwickelt individuelle 
              Behandlungspläne, die auf Ihre Bedürfnisse zugeschnitten sind.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-gray-50 rounded-2xl p-4 text-center hover:bg-primary-light transition-colors duration-300">
                  <stat.icon size={24} className="text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
