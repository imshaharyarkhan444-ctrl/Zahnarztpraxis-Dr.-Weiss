import { ArrowDown, Calendar, Shield, Heart } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-dental.jpg"
          alt="Moderne Zahnarztpraxis Dr. Weiss – Behandlungsraum mit modernster Ausstattung"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-dark/60 to-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float delay-300" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white/90 text-sm font-medium mb-8 animate-fade-in-down">
            <Shield size={16} className="text-accent-light" />
            Ihre Zahngesundheit in besten Händen
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 animate-fade-in-up">
            Zahnarztpraxis
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-accent">
              Dr. Weiss
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl animate-fade-in-up delay-200">
            Schmerzfreie Zahnbehandlungen in einer Atmosphäre, die Vertrauen schafft. 
            Modernste Technologie trifft auf menschliche Fürsorge – für Ihr strahlendes Lächeln.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in-up delay-300">
            <button
              onClick={() => scrollTo('#appointment')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dark transition-all duration-300 shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 text-lg"
            >
              <Calendar size={20} />
              Termin vereinbaren
            </button>
            <button
              onClick={() => scrollTo('#services')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 glass text-white font-semibold rounded-2xl hover:bg-white/20 transition-all duration-300 text-lg"
            >
              Unsere Leistungen
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up delay-500">
            {[
              { icon: Shield, label: 'Schmerzfreie Behandlung', sub: 'Modernste Methoden' },
              { icon: Heart, label: 'Patientenkomfort', sub: 'Individuelle Betreuung' },
              { icon: Calendar, label: 'Flexible Termine', sub: 'Schnelle Vergabe' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-accent-light" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{item.label}</p>
                  <p className="text-white/60 text-xs">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors animate-float"
        aria-label="Nach unten scrollen"
      >
        <ArrowDown size={28} />
      </button>
    </section>
  );
}
