import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import CoffeeChat from "./components/CoffeeChat";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div id="hero">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <CoffeeChat />
      </main>
      <Contact />
    </div>
  );
}
