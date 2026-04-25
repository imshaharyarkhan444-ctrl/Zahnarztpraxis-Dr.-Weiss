import { useScrollReveal } from '../hooks/useScrollReveal';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Maria K.',
    text: 'Endlich ein Zahnarzt, bei dem ich keine Angst mehr habe! Die Behandlung war absolut schmerzfrei und das Team unglaublich freundlich. Kann ich nur weiterempfehlen!',
    rating: 5,
    treatment: 'Wurzelbehandlung',
    initials: 'MK',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Thomas H.',
    text: 'Sehr professionell und modern ausgestattet. Mein Implantat sitzt perfekt und sieht völlig natürlich aus. Dr. Weiss hat sich wirklich Zeit genommen.',
    rating: 5,
    treatment: 'Implantologie',
    initials: 'TH',
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    name: 'Sarah M.',
    text: 'Meine Kinder gehen gerne hierher – das sagt alles! Die Praxis ist hell und freundlich, und das Team geht toll mit Kindern um. Absolute Empfehlung!',
    rating: 5,
    treatment: 'Kinderzahnheilkunde',
    initials: 'SM',
    color: 'bg-pink-100 text-pink-600',
  },
  {
    name: 'Peter W.',
    text: 'Schneller Termin, keine Wartezeit, top Behandlung. So muss ein Zahnarztbesuch sein! Das Bleaching-Ergebnis hat mich begeistert.',
    rating: 5,
    treatment: 'Zahnaufhellung',
    initials: 'PW',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    name: 'Anna L.',
    text: 'Ich hatte große Angst vor dem Zahnarzt, aber hier wurde ich so einfühlsam behandelt. Die Atmosphäre ist beruhigend und das Ergebnis perfekt.',
    rating: 5,
    treatment: 'Veneers',
    initials: 'AL',
    color: 'bg-violet-100 text-violet-600',
  },
  {
    name: 'Michael R.',
    text: 'Kompetent, freundlich und immer erreichbar. Die Praxis ist modern und sauber. Die neue Brücke passt perfekt und ich kann wieder unbeschwert essen.',
    rating: 5,
    treatment: 'Kronen & Brücken',
    initials: 'MR',
    color: 'bg-cyan-100 text-cyan-600',
  },
];

export default function Reviews() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light text-primary rounded-full text-sm font-semibold mb-6">
            ⭐ Patientenbewertungen
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Was unsere <span className="text-primary">Patienten</span> sagen
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Das Vertrauen unserer Patienten ist unser größter Antrieb. Lesen Sie, was andere 
            über ihre Erfahrungen in unserer Praxis berichten.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className={`group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 card-hover relative ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-gray-100 group-hover:text-primary/10 transition-colors">
                <Quote size={40} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                „{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-sm font-bold`}>
                  {review.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.treatment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Rating */}
        <div className={`mt-12 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-6 bg-gray-50 rounded-2xl px-8 py-5">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">4.9</p>
              <div className="flex gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">Ausgezeichnet</p>
              <p className="text-xs text-gray-500">Basierend auf 200+ Bewertungen</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
