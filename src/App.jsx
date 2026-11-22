import './App.css'
import { MotionConfig } from 'framer-motion';
import ErrorBoundary from './components/ErrorBoundary';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Impact from './components/Impact';
import Projects from './components/Projects';
import WeeklyTechNews from './components/WeeklyTechNews';
import Socials from './components/Socials';
import Footer from './components/Footer';

function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="App flex flex-col flex-1">
          <AnimatedBackground />
          <Navbar />
          <main className="max-w-6xl mx-auto px-5 sm:px-8 w-full flex-1">
            <Hero />
            <About />
            <Impact />
            <Projects />
            <WeeklyTechNews />
            <Socials />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;