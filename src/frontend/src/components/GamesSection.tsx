import { Maximize2, Play, X } from "lucide-react";
import { useState } from "react";

interface Game {
  name: string;
  url: string;
  emoji: string;
  desc: string;
  color: string;
}

const GAMES: Game[] = [
  {
    name: "Slope",
    url: "https://slope-game.github.io/",
    emoji: "🏂",
    desc: "Race down the endless slope!",
    color: "from-cyan-900 to-blue-950",
  },
  {
    name: "Run 3",
    url: "https://run3.io/",
    emoji: "🏃",
    desc: "Run through space tunnels",
    color: "from-purple-900 to-indigo-950",
  },
  {
    name: "1v1.LOL",
    url: "https://1v1.lol/",
    emoji: "🔫",
    desc: "Battle royale building game",
    color: "from-pink-900 to-rose-950",
  },
  {
    name: "Retro Bowl",
    url: "https://retrobowl.me/",
    emoji: "🏈",
    desc: "Classic football manager",
    color: "from-amber-900 to-orange-950",
  },
  {
    name: "Happy Wheels",
    url: "https://www.happywheels.com/",
    emoji: "🚲",
    desc: "Ragdoll physics carnage",
    color: "from-red-900 to-orange-950",
  },
  {
    name: "Drift Hunters",
    url: "https://drifthunters.io/",
    emoji: "🚗",
    desc: "Extreme car drifting",
    color: "from-slate-900 to-gray-950",
  },
  {
    name: "Shell Shockers",
    url: "https://shellshock.io/",
    emoji: "🥚",
    desc: "Egg-based FPS shooter",
    color: "from-lime-900 to-green-950",
  },
  {
    name: "Krunker",
    url: "https://krunker.io/",
    emoji: "🎯",
    desc: "Fast-paced FPS browser game",
    color: "from-red-900 to-rose-950",
  },
  {
    name: "Moto X3M",
    url: "https://moto-x3m.com/",
    emoji: "🏍️",
    desc: "Extreme motorcycle stunts",
    color: "from-orange-900 to-yellow-950",
  },
  {
    name: "Google Dino",
    url: "https://chromedino.com/",
    emoji: "🦕",
    desc: "The classic endless runner",
    color: "from-neutral-900 to-stone-950",
  },
];

export default function GamesSection() {
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="font-orbitron text-2xl font-bold uppercase tracking-widest neon-text-cyan">
          GAME VAULT
        </h1>
        <div className="flex-1 h-px bg-gradient-to-r from-primary/40 to-transparent" />
      </div>
      <p className="text-muted-foreground text-sm mb-8">
        All games run directly in-browser. Bypass Linewize and other filters
        instantly.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {GAMES.map((game, i) => (
          <button
            type="button"
            key={game.name}
            data-ocid={`games.item.${i + 1}`}
            onClick={() => {
              setActiveGame(game);
              setFullscreen(false);
            }}
            className={`group relative bg-gradient-to-br ${game.color} glass-card rounded-xl overflow-hidden hover:scale-105 transition-all duration-200 flex flex-col`}
          >
            <div className="aspect-square flex items-center justify-center text-5xl">
              {game.emoji}
            </div>
            <div className="p-3 flex flex-col gap-1">
              <span className="font-orbitron text-xs font-bold text-foreground uppercase tracking-wide">
                {game.name}
              </span>
              <span className="text-muted-foreground text-xs leading-snug">
                {game.desc}
              </span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/70">
              <div className="btn-cyber-cyan p-3 rounded-full">
                <Play className="w-6 h-6" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Game Modal */}
      {activeGame && (
        <div
          data-ocid="games.modal"
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col"
        >
          <div
            className="glass-card flex items-center justify-between px-6 py-3"
            style={{ borderRadius: 0 }}
          >
            <span className="font-orbitron text-sm font-bold neon-text-cyan uppercase tracking-widest">
              {activeGame.emoji} {activeGame.name}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-ocid="games.modal.toggle"
                onClick={() => setFullscreen(!fullscreen)}
                className="btn-cyber-outline px-3 py-1.5 rounded text-xs flex items-center gap-1"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                {fullscreen ? "Exit" : "Fullscreen"}
              </button>
              <button
                type="button"
                data-ocid="games.modal.close_button"
                onClick={() => setActiveGame(null)}
                className="p-2 rounded neon-text-magenta hover:bg-secondary/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <iframe
              src={activeGame.url}
              className="w-full h-full border-0"
              title={activeGame.name}
              allow="fullscreen"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </div>
      )}
    </div>
  );
}
