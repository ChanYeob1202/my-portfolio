import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div id="hero">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <About />
      </main>
      <Contact />
    </div>
  );
}
