import Navbar from "./Navbar/Navbar";
import Footer from "./Navbar/Footer";
import Home from "./Components/Home";
import Aboutme from "./Components/Aboutme";
import Services from "./Components/Services";
import Project from "./Components/Project";
import Contact from "./Components/Contact";
import ScrollDownButton from "./Components/ScrollDownButton";
import WhyWorkWithMe from "./Components/WhyWorkWithMe";
import StarAnimation from "./Components/StarAnimation";

function App() {
  return (
    <div style={{ position: "relative" }}>
      <StarAnimation />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <Home />
        <Aboutme />
        <Services />
        <Project />
        <WhyWorkWithMe />
        <Contact />
        <Footer />
        <ScrollDownButton />
      </div>
    </div>
  );
}

export default App;
