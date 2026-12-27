import About from "./components/About";
import ExperienceLine from "./components/ExperienceLine";
import LensJourney from "./components/LensJourney";
import StackRows from "./components/StackRows";

export default function Home() {
  return (
    <main>
      <LensJourney />
      <StackRows />
      <About />
      <ExperienceLine />
    </main>
  );
}
