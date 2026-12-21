import Hero from '../components/Hero';
import MarqueeBand from '../components/MarqueeBand';
import About from '../components/About';
import SelectedWorks from '../components/SelectedWorks';
import Services from '../components/Services';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Faq from '../components/Faq';
import LetsTalk from '../components/LetsTalk';

/**
 * Home — two26's storytelling order: hero → marquee → who we are → work →
 * services → team → testimonials → FAQ → let's talk.
 */
export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <MarqueeBand />
      <About />
      <SelectedWorks />
      <Services />
      <Team />
      <Testimonials />
      <Faq />
      <LetsTalk />
    </>
  );
}
