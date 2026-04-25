import { useScrollReveal } from '../hooks/useScrollReveal';
import { Clock } from 'lucide-react';

const schedule = [
  { day: 'Montag', hours: '08:00 – 13:00 / 14:00 – 18:00', open: true },
  { day: 'Dienstag', hours: '08:00 – 13:00 / 14:00 – 18:00', open: true },
  { day: 'Mittwoch', hours: '08:00 – 13:00', open: true },
  { day: 'Donnerstag', hours: '08:00 – 13:00 / 14:00 – 18:00', open: true },
  { day: 'Freitag', hours: '08:00 – 13:00', open: true },
  { day: 'Samstag', hours: 'Geschlossen', open: false },
  { day: 'Sonntag', hours: 'Geschlossen', open: false },
];

function getCurrentDay(): number {
  const day = new Date().getDay();
  return day === 0 ? 6 : day - 1; // Convert to Mon=0, Sun=6
}

export default function Hours() {
  const { ref, isVisible } = useScrollReveal();
  const currentDay = getCurrentDay();

  return (
    <section id="hours" className="py-20 lg:py-28 gradient-light relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light text-primary rounded-full text-sm font-semibold mb-6">
            <Clock size={16} />
            Öffnungszeiten
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Wann Sie uns <span className="text-primary">besuchen</span> können
          </h2>
        </div>

        {/* Schedule */}
        <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {schedule.map((item, index) => (
            <div
              key={item.day}
              className={`flex items-center justify-between px-6 sm:px-8 py-4 ${
                index !== schedule.length - 1 ? 'border-b border-gray-50' : ''
              } ${
                currentDay === index ? 'bg-primary-light/50' : 'hover:bg-gray-50'
              } transition-colors duration-200`}
            >
              <div className="flex items-center gap-3">
                {currentDay === index && (
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                )}
                <span className={`font-semibold text-sm sm:text-base ${currentDay === index ? 'text-primary' : 'text-gray-900'}`}>
                  {item.day}
                </span>
                {currentDay === index && (
                  <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full hidden sm:inline">
                    Heute
                  </span>
                )}
              </div>
              <span className={`text-sm sm:text-base ${item.open ? 'text-gray-600' : 'text-gray-400'}`}>
                {item.hours}
              </span>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className={`text-center text-sm text-gray-500 mt-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          Termine nach Vereinbarung auch außerhalb der regulären Öffnungszeiten möglich.
        </p>
      </div>
    </section>
  );
}
