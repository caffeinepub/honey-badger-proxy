import { useState } from "react";
import AIChatSection from "./components/AIChatSection";
import BrowserSection from "./components/BrowserSection";
import Footer from "./components/Footer";
import GamesSection from "./components/GamesSection";
import GlobalChatSection from "./components/GlobalChatSection";
import HeroSection from "./components/HeroSection";
import MoviesSection from "./components/MoviesSection";
import MusicSection from "./components/MusicSection";
import NavBar from "./components/NavBar";
import ToolsSection from "./components/ToolsSection";

export type Section =
  | "home"
  | "games"
  | "ai"
  | "music"
  | "movies"
  | "browser"
  | "tools"
  | "chat";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("home");

  const navigate = (section: Section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar activeSection={activeSection} onNavigate={navigate} />
      <main>
        {activeSection === "home" && (
          <div key="home" className="section-enter">
            <HeroSection onNavigate={navigate} />
          </div>
        )}
        {activeSection === "games" && (
          <div key="games" className="section-enter pt-20">
            <GamesSection />
          </div>
        )}
        {activeSection === "ai" && (
          <div key="ai" className="section-enter pt-20">
            <AIChatSection />
          </div>
        )}
        {activeSection === "music" && (
          <div key="music" className="section-enter pt-20">
            <MusicSection />
          </div>
        )}
        {activeSection === "movies" && (
          <div key="movies" className="section-enter pt-20">
            <MoviesSection />
          </div>
        )}
        {activeSection === "browser" && (
          <div key="browser" className="section-enter pt-20">
            <BrowserSection />
          </div>
        )}
        {activeSection === "tools" && (
          <div key="tools" className="section-enter pt-20">
            <ToolsSection />
          </div>
        )}
        {activeSection === "chat" && (
          <div key="chat" className="section-enter pt-20">
            <GlobalChatSection />
          </div>
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
