import {
  Bot,
  Film,
  Gamepad2,
  Globe,
  Music,
  Search,
  Shield,
} from "lucide-react";
import { useState } from "react";
import type { Section } from "../App";

interface HeroSectionProps {
  onNavigate: (section: Section) => void;
}

const FEATURES: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  section: Section;
  color: string;
}[] = [
  {
    icon: <Gamepad2 className="w-7 h-7" />,
    title: "GAMES",
    desc: "Unblock Linewize-blocked games. Play instantly, no installs.",
    section: "games",
    color: "oklch(0.82 0.15 200)",
  },
  {
    icon: <Bot className="w-7 h-7" />,
    title: "AI CHAT",
    desc: "BadgerAI — sarcastic, smart, always ready to roast.",
    section: "ai",
    color: "oklch(0.62 0.26 305)",
  },
  {
    icon: <Music className="w-7 h-7" />,
    title: "MUSIC",
    desc: "Vibe out with our built-in music player. Lo-fi & beyond.",
    section: "music",
    color: "oklch(0.52 0.26 278)",
  },
  {
    icon: <Film className="w-7 h-7" />,
    title: "MOVIES",
    desc: "Watch any movie, right in your browser. Zero hassle.",
    section: "movies",
    color: "oklch(0.78 0.18 60)",
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: "BROWSER",
    desc: "Built-in browser to search anything, anywhere.",
    section: "browser",
    color: "oklch(0.7 0.2 140)",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "TAB CLOAK",
    desc: "Instantly disguise your tab as Google Classroom or Docs.",
    section: "tools",
    color: "oklch(0.65 0.22 27)",
  },
];

const TRENDING_GAMES = [
  { name: "Slope", emoji: "🏂", color: "from-cyan-900 to-blue-900" },
  { name: "Run 3", emoji: "🏃", color: "from-purple-900 to-indigo-900" },
  { name: "1v1.LOL", emoji: "🔫", color: "from-pink-900 to-rose-900" },
  { name: "Retro Bowl", emoji: "🏈", color: "from-amber-900 to-orange-900" },
  { name: "Shell Shockers", emoji: "🥚", color: "from-lime-900 to-green-900" },
  { name: "Krunker", emoji: "🎯", color: "from-red-900 to-rose-900" },
];

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      onNavigate("browser");
    }
  };

  return (
    <div className="cyber-grid-bg min-h-screen pt-16">
      {/* Hero */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="mb-4 flex justify-center">
          <img
            src="/assets/generated/badger-mascot-transparent.dim_300x300.png"
            alt="Honey Badger Mascot"
            className="w-28 h-28 object-contain animate-pulse-glow drop-shadow-[0_0_30px_oklch(0.82_0.15_200/0.6)]"
          />
        </div>
        <h1 className="font-orbitron font-black text-4xl md:text-6xl lg:text-7xl uppercase tracking-widest leading-tight title-gradient mb-4">
          HONEY BADGER PROXY
        </h1>
        <p className="text-muted-foreground font-inter text-lg md:text-xl mb-8 tracking-wide">
          Your gateway to the unrestricted web
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            type="button"
            data-ocid="hero.explore.primary_button"
            onClick={() => onNavigate("games")}
            className="btn-cyber-cyan px-8 py-3 rounded-full text-sm"
          >
            EXPLORE HUB
          </button>
          <button
            type="button"
            data-ocid="hero.ai.secondary_button"
            onClick={() => onNavigate("ai")}
            className="btn-cyber-outline px-8 py-3 rounded-full text-sm"
          >
            CHAT WITH BADGERAI
          </button>
        </div>

        {/* Quick search */}
        <form onSubmit={handleSearch} className="max-w-lg mx-auto">
          <div className="relative">
            <input
              data-ocid="hero.search.input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search anything..."
              className="w-full bg-muted/30 border border-border neon-border-cyan rounded-full px-6 py-3 pr-14 text-sm font-inter text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-primary/70"
            />
            <button
              type="submit"
              data-ocid="hero.search.submit_button"
              className="absolute right-2 top-1/2 -translate-y-1/2 btn-cyber-cyan p-2 rounded-full"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Feature cards */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-16">
        <h2 className="font-orbitron text-sm uppercase tracking-widest text-muted-foreground mb-6 text-center">
          FEATURES
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {FEATURES.map((f) => (
            <button
              type="button"
              key={f.section}
              data-ocid={`feature.${f.section}.card`}
              onClick={() => onNavigate(f.section)}
              className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2 text-center hover:scale-105 transition-transform duration-200 group"
              style={{ borderColor: `${f.color}40` }}
            >
              <div
                style={{ color: f.color }}
                className="group-hover:scale-110 transition-transform"
              >
                {f.icon}
              </div>
              <span
                className="font-orbitron text-xs font-bold tracking-wider"
                style={{ color: f.color }}
              >
                {f.title}
              </span>
              <span className="text-muted-foreground text-xs leading-snug hidden lg:block">
                {f.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Trending games */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="font-orbitron text-lg font-bold uppercase tracking-widest neon-text-cyan">
            CURRENTLY BUZZING
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-primary/40 to-transparent" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {TRENDING_GAMES.map((g, i) => (
            <button
              type="button"
              key={g.name}
              data-ocid={`trending.item.${i + 1}`}
              onClick={() => onNavigate("games")}
              className={`group relative bg-gradient-to-br ${g.color} rounded-xl aspect-square flex flex-col items-center justify-center gap-2 overflow-hidden hover:scale-105 transition-all duration-200 border border-border`}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-primary/10" />
              <span className="text-3xl">{g.emoji}</span>
              <span className="font-orbitron text-xs font-bold text-foreground uppercase tracking-wide">
                {g.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
