import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import AILab from './components/AILab';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';
import { useTheme } from './theme/ThemeProvider';
// @ts-expect-error - AIVideoSection is a .jsx file
import AIVideoSection from './components/AIVideoSection';
import Testimonials from './components/Testimonials';
import ChatbotToggle from "./components/Chatbot/ChatbotToggle";


function App() {
  const { theme } = useTheme();

  return (
    <>
      <div className={`relative min-h-screen overflow-hidden transition-colors duration-700 ${theme.rootClass}`}>
        <div className={`absolute inset-0 -z-20 bg-gradient-to-br ${theme.overlayGradient} blur-3xl opacity-40`} />
        <ParticlesBackground />

        <div className="relative z-10">
          <Navbar />
          <Hero />
          <AILab />
          <AIVideoSection />
          <ChatbotToggle />

        </div>
      </div>

      {/* About section isolated outside overflow-hidden/flex parents for sticky to work */}
      <div id="about-wrapper" className="w-full block">
        <About />
      </div>

      <div className={`relative overflow-hidden transition-colors duration-700 ${theme.rootClass}`}>
        <div className={`absolute inset-0 -z-20 bg-gradient-to-br ${theme.overlayGradient} blur-3xl opacity-40`} />
        <ParticlesBackground />

        <div className="relative z-0">
          <Testimonials />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
