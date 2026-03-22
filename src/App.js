import About from "./components/About";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Contact from "./components/Contact";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Footer from "./components/Footer";

function App() {
  return (
    <main>
      <Navbar />
      <Main/>
        <About />
        <Project />
        <Skills />
        <Contact />
        <Footer/>
      </main>
  );
}

export default App;
