import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import Treatments from './components/Treatments';
import Reviews from './components/Reviews';
import Appointment from './components/Appointment';
import Hours from './components/Hours';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Team />
        <Treatments />
        <Reviews />
        <Appointment />
        <Hours />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
