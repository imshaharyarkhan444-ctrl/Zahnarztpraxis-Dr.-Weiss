import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  options?: string[];
}

const knowledgeBase: Record<string, string> = {
  öffnungszeiten: 'Unsere Öffnungszeiten:\n\n🕐 Montag: 08:00 – 13:00 / 14:00 – 18:00\n🕐 Dienstag: 08:00 – 13:00 / 14:00 – 18:00\n🕐 Mittwoch: 08:00 – 13:00\n🕐 Donnerstag: 08:00 – 13:00 / 14:00 – 18:00\n🕐 Freitag: 08:00 – 13:00\n🚫 Samstag & Sonntag: Geschlossen',
  kontakt: '📍 Adresse: Wienerstraße 4-8/2/2, 2325 Himberg bei Wien\n📞 Telefon: +43 2235 86323\n📧 E-Mail: weiss@zahnweiss.at',
  leistungen: 'Wir bieten folgende Leistungen an:\n\n🦷 Endodontie (Wurzelbehandlung)\n⚙️ Implantologie\n😁 Kieferorthopädie\n🏥 Oralchirurgie\n👶 Kinderzahnheilkunde\n🩺 Parodontologie\n✨ Prothetik\n\nMöchten Sie mehr über eine bestimmte Leistung erfahren?',
  termin: 'Sie können einen Termin auf folgenden Wegen vereinbaren:\n\n📞 Telefonisch: +43 2235 86323\n📧 Per E-Mail: weiss@zahnweiss.at\n📋 Über unser Online-Formular auf dieser Seite\n\nScrollen Sie zum Abschnitt „Termin vereinbaren" oder klicken Sie auf den Button in der Navigation.',
  implantate: 'Zahnimplantate sind künstliche Zahnwurzeln aus Titan, die in den Kieferknochen eingesetzt werden. Sie bieten:\n\n✅ Dauerhafte Lösung\n✅ Natürliches Aussehen\n✅ Hoher Tragekomfort\n✅ Kein Beschleifen der Nachbarzähne\n\nVereinbaren Sie ein Beratungsgespräch!',
  bleaching: 'Professionelles Zahnbleaching bei Dr. Weiss:\n\n✨ Sichere & schonende Methode\n✨ Sofort sichtbare Ergebnisse\n✨ Bis zu 8 Nuancen heller\n✨ Individuell angepasst\n\nFragen Sie uns nach einem Termin!',
  schmerzen: 'Bei akuten Zahnschmerzen:\n\n🚨 Rufen Sie uns sofort an: +43 2235 86323\n🕐 Während der Öffnungszeiten helfen wir schnell\n💊 Kühlen Sie die betroffene Stelle\n\nWir bieten schmerzfreie Behandlungen mit modernsten Methoden!',
  kosten: 'Die Kosten variieren je nach Behandlung. Wir bieten:\n\n💰 Transparente Preisgestaltung\n📋 Kostenvoranschläge vor der Behandlung\n🤝 Beratung zu Versicherungsleistungen\n\nKontaktieren Sie uns für ein individuelles Angebot!',
};

const quickOptions = ['Öffnungszeiten', 'Leistungen', 'Termin', 'Kontakt'];

function findAnswer(input: string): string {
  const lower = input.toLowerCase();

  if (lower.includes('öffnung') || lower.includes('zeit') || lower.includes('offen') || lower.includes('wann')) {
    return knowledgeBase.öffnungszeiten;
  }
  if (lower.includes('kontakt') || lower.includes('adress') || lower.includes('telefon') || lower.includes('email') || lower.includes('wo ')) {
    return knowledgeBase.kontakt;
  }
  if (lower.includes('leistung') || lower.includes('service') || lower.includes('angebot') || lower.includes('was bieten')) {
    return knowledgeBase.leistungen;
  }
  if (lower.includes('termin') || lower.includes('buchen') || lower.includes('vereinbar') || lower.includes('reserv')) {
    return knowledgeBase.termin;
  }
  if (lower.includes('implantat') || lower.includes('implant')) {
    return knowledgeBase.implantate;
  }
  if (lower.includes('bleach') || lower.includes('weiß') || lower.includes('aufhell') || lower.includes('whiten')) {
    return knowledgeBase.bleaching;
  }
  if (lower.includes('schmerz') || lower.includes('weh') || lower.includes('notfall') || lower.includes('akut') || lower.includes('dringend')) {
    return knowledgeBase.schmerzen;
  }
  if (lower.includes('kosten') || lower.includes('preis') || lower.includes('bezahl') || lower.includes('versicher')) {
    return knowledgeBase.kosten;
  }
  if (lower.includes('hallo') || lower.includes('hi') || lower.includes('guten') || lower.includes('servus') || lower.includes('grüß')) {
    return 'Hallo! 👋 Willkommen bei der Zahnarztpraxis Dr. Weiss! Wie kann ich Ihnen helfen? Sie können mich nach Öffnungszeiten, Leistungen, Terminen oder Kontaktdaten fragen.';
  }
  if (lower.includes('danke') || lower.includes('dank')) {
    return 'Gerne geschehen! 😊 Gibt es noch etwas, wobei ich Ihnen helfen kann?';
  }
  if (lower.includes('kinder') || lower.includes('kind')) {
    return 'Kinderzahnheilkunde ist einer unserer Schwerpunkte! 👶\n\n✅ Kindgerechte Atmosphäre\n✅ Sanfte & einfühlsame Behandlung\n✅ Prophylaxe & Vorsorge\n✅ Spielerische Herangehensweise\n\nIhre Kinder sind bei uns in besten Händen!';
  }
  if (lower.includes('krone') || lower.includes('brücke') || lower.includes('veneer') || lower.includes('prothes')) {
    return 'Zahnersatz bei Dr. Weiss:\n\n👑 Kronen & Brücken – aus hochwertiger Keramik\n💎 Veneers – für ein perfektes Lächeln\n🦷 Prothesen – komfortabel und natürlich\n\nAlle Lösungen werden individuell für Sie angefertigt!';
  }

  return 'Vielen Dank für Ihre Nachricht! Leider bin ich mir nicht ganz sicher, wie ich Ihnen helfen kann. Sie können mich nach folgenden Themen fragen:\n\n• Öffnungszeiten\n• Leistungen & Behandlungen\n• Terminvereinbarung\n• Kontaktdaten\n• Kosten\n\nOder rufen Sie uns direkt an: +43 2235 86323';
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Willkommen bei der Zahnarztpraxis Dr. Weiss! 👋\n\nWie kann ich Ihnen helfen?',
      isBot: true,
      options: quickOptions,
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: text.trim(),
      isBot: false,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate typing delay
    setTimeout(() => {
      const answer = findAnswer(text);
      const botMessage: Message = {
        id: Date.now() + 1,
        text: answer,
        isBot: true,
        options: quickOptions,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isOpen
            ? 'bg-gray-600 hover:bg-gray-700 rotate-0'
            : 'bg-primary hover:bg-primary-dark animate-pulse-glow'
        }`}
        aria-label={isOpen ? 'Chat schließen' : 'Chat öffnen'}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-white" />
        )}
      </button>

      {/* Tooltip */}
      {!isOpen && (
        <div className="fixed bottom-24 right-6 z-50 bg-white rounded-xl shadow-lg px-4 py-2.5 text-sm font-medium text-gray-700 animate-fade-in hidden sm:block">
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white rotate-45 shadow-lg" />
          Haben Sie Fragen? 💬
        </div>
      )}

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[calc(100%-3rem)] sm:w-96 transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col" style={{ maxHeight: '500px' }}>
          {/* Header */}
          <div className="gradient-primary p-4 text-white flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Bot size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Praxis-Assistent</h3>
              <p className="text-white/70 text-xs">Dr. Weiss Zahnarztpraxis</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-white/70">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50" style={{ minHeight: '280px', maxHeight: '340px' }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                {msg.isBot && (
                  <div className="w-7 h-7 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={14} className="text-primary" />
                  </div>
                )}
                <div className={`max-w-[80%] ${msg.isBot ? '' : 'order-first'}`}>
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.isBot
                        ? 'bg-white text-gray-700 rounded-tl-sm shadow-sm border border-gray-100'
                        : 'bg-primary text-white rounded-tr-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.options && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {msg.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => sendMessage(opt)}
                          className="px-3 py-1.5 bg-white border border-primary/30 text-primary text-xs rounded-full hover:bg-primary hover:text-white transition-all duration-200 font-medium"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {!msg.isBot && (
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <User size={14} className="text-white" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-gray-100 bg-white flex gap-2 flex-shrink-0">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ihre Frage eingeben..."
              className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="px-3 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Nachricht senden"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
