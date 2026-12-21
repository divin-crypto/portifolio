import Hero from '../components/Hero';
import MarqueeBand from '../components/MarqueeBand';
import About from '../components/About';
import SelectedWorks from '../components/SelectedWorks';
import Team from '../components/Team';
import LetsTalk from '../components/LetsTalk';

/** Home — the story from the sketches: hero → marquee → who we are → work → team → let's talk. */
export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <MarqueeBand />
      <About />
      <SelectedWorks />
      <Team />
      <LetsTalk />
    </>
  );
}
