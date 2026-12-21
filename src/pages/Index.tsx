import { useState } from "react";
import { MotionConfig } from "framer-motion";

import Hero from "../components/Hero";
import Header from "../components/Header";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import TerminalModal from "../components/TerminalModal";

export default function Index() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Header onOpenTerminal={() => setTerminalOpen(true)} />
      <main className="bg-bg overflow-x-clip">
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />

        <Projects />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Contact />
        <Footer />
      </main>

      <TerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </MotionConfig>
  );
}
