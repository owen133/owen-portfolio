import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import DukaFlowCaseStudy from './pages/DukaFlowCaseStudy';
import BookEaseCaseStudy from './pages/BookEaseCaseStudy';
import NOVAStoreCaseStudy from './pages/NOVAStoreCaseStudy';

import VeloraCaseStudy from './pages/VeloraCaseStudy';
import './App.css';

function App() {
  const isDukaFlowCaseStudy =
    window.location.pathname.replace(/\/+$/, '') === '/projects/dukaflow';

  if (isDukaFlowCaseStudy) {
    return <DukaFlowCaseStudy />;
  }

  const isBookEaseCaseStudy =
    window.location.pathname.replace(/\/+$/, '') === '/projects/bookease';

  if (isBookEaseCaseStudy) {
    return <BookEaseCaseStudy />;
  }

  const isNOVAStoreCaseStudy =
    window.location.pathname.replace(/\/+$/, '') === '/projects/nova-store';

  if (isNOVAStoreCaseStudy) {
    return <NOVAStoreCaseStudy />;
  }

  const isVeloraCaseStudy =
    window.location.pathname.replace(/\/+$/, '') === '/projects/velora';

  if (isVeloraCaseStudy) {
    return <VeloraCaseStudy />;
  }
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
