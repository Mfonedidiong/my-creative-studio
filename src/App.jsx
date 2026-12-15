import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Services from "./components/services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Marquee from "./components/Marquee";
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Marquee /> 
      <Work />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}


export default App;
