import { useDocumentTitle } from '../lib/useDocumentTitle';
import About from '../sections/About';
import Contact from '../sections/Contact';
import Disciplines from '../sections/Disciplines';
import Hero from '../sections/Hero';
import Notes from '../sections/Notes';
import SelectedWork from '../sections/SelectedWork';

export default function Home() {
  useDocumentTitle('Ricky Saha — Systems & AI Engineer');
  return (
    <>
      <Hero />
      <SelectedWork />
      <Disciplines />
      <About />
      <Notes />
      <Contact />
    </>
  );
}
