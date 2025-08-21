import React from "react";
import Navbar from "./components/Navbar";
import DiagonalGrid from "./components/DiagonalGrid";
import PortfolioMain from "./components/PortfolioMain";
import Footer from "./components/Footer";
import CodeProfile from "./components/CodeProfile";
import Skills from "./components/Skills";
import PortfolioOne from "./components/PortfolioOne";
import Contact from "./components/Contact";
import Projects from "./components/Projects";

const App = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="pt-16">
        <PortfolioMain />
        <CodeProfile />
        <Skills />
        <Projects />
        {/* <PortfolioOne /> */}
        {/* <DiagonalGrid /> */}
        <Contact />
        <Footer />
      </main>
    </div>
  );
};

export default App;
