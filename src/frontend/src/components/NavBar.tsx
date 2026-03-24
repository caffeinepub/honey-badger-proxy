import { LogIn, Menu, X } from "lucide-react";
import { useState } from "react";
import type { Section } from "../App";

interface NavBarProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

const NAV_LINKS: { label: string; section: Section }[] = [
  { label: "Home", section: "home" },
  { label: "Games", section: "games" },
  { label: "AI", section: "ai" },
  { label: "Music", section: "music" },
  { label: "Movies", section: "movies" },
  { label: "Browser", section: "browser" },
  { label: "Tools", section: "tools" },
  { label: "Chat", section: "chat" },
];

export default function NavBar({ activeSection, onNavigate }: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: Section) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 glass-card"
      style={{
        borderBottom: "1px solid oklch(0.82 0.15 200 / 0.25)",
        borderRadius: 0,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          type="button"
          data-ocid="nav.home.link"
          onClick={() => handleNav("home")}
          className="flex items-center gap-2 group"
        >
          <span className="text-2xl">🦡</span>
          <span
            className="font-orbitron font-black text-sm md:text-base tracking-widest uppercase"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.82 0.15 200), oklch(0.62 0.26 305))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
              filter: "drop-shadow(0 0 8px oklch(0.82 0.15 200 / 0.5))",
            }}
          >
            HONEY BADGER PROXY
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.section}
              data-ocid={`nav.${link.section}.link`}
              onClick={() => handleNav(link.section)}
              className={`px-3 py-1 font-orbitron text-xs uppercase tracking-widest transition-all duration-200 border-b-2 ${
                activeSection === link.section
                  ? "nav-link-active border-b-[oklch(0.82_0.15_200)]"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            className="ml-3 p-2 rounded-full btn-cyber-outline"
          >
            <LogIn className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          data-ocid="nav.mobile.toggle"
          className="md:hidden p-2 neon-text-cyan"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-card border-t border-border px-4 py-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.section}
              data-ocid={`nav.mobile.${link.section}.link`}
              onClick={() => handleNav(link.section)}
              className={`text-left py-2 px-3 rounded font-orbitron text-xs uppercase tracking-widest ${
                activeSection === link.section
                  ? "neon-text-cyan"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
