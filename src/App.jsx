import { Routes, Route } from 'react-router-dom';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Broll from './sections/Broll';
import Doshhmukti from './sections/Doshhmukti';
import Proof from './sections/Proof';
import Contact from './sections/Contact';
import CaseStudyPage from './pages/CaseStudyPage';

function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Broll />
        <Doshhmukti />
        <Proof />
        <Contact />
      </main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/case/:slug" element={<CaseStudyPage />} />
    </Routes>
  );
}
