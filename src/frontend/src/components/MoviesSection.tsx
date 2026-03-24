import { Film, Maximize2, X } from "lucide-react";
import { useState } from "react";

interface Movie {
  title: string;
  imdbId: string;
  genre: string;
  year: string;
  color: string;
  emoji: string;
}

const MOVIES: Movie[] = [
  {
    title: "The Dark Knight",
    imdbId: "tt0468569",
    genre: "Action",
    year: "2008",
    color: "from-slate-800 to-gray-900",
    emoji: "🦇",
  },
  {
    title: "Inception",
    imdbId: "tt1375666",
    genre: "Sci-Fi",
    year: "2010",
    color: "from-blue-900 to-indigo-950",
    emoji: "🌀",
  },
  {
    title: "Interstellar",
    imdbId: "tt0816692",
    genre: "Sci-Fi",
    year: "2014",
    color: "from-sky-900 to-blue-950",
    emoji: "🪐",
  },
  {
    title: "Avengers: Endgame",
    imdbId: "tt4154796",
    genre: "Action",
    year: "2019",
    color: "from-purple-900 to-violet-950",
    emoji: "⚡",
  },
  {
    title: "Spider-Man: NWH",
    imdbId: "tt10872600",
    genre: "Action",
    year: "2021",
    color: "from-red-900 to-rose-950",
    emoji: "🕷️",
  },
  {
    title: "Top Gun: Maverick",
    imdbId: "tt1745960",
    genre: "Action",
    year: "2022",
    color: "from-orange-900 to-amber-950",
    emoji: "✈️",
  },
  {
    title: "The Matrix",
    imdbId: "tt0133093",
    genre: "Sci-Fi",
    year: "1999",
    color: "from-green-900 to-emerald-950",
    emoji: "💊",
  },
  {
    title: "John Wick",
    imdbId: "tt2911666",
    genre: "Action",
    year: "2014",
    color: "from-zinc-900 to-neutral-950",
    emoji: "🔫",
  },
  {
    title: "Parasite",
    imdbId: "tt6751668",
    genre: "Thriller",
    year: "2019",
    color: "from-yellow-900 to-amber-950",
    emoji: "🏠",
  },
  {
    title: "Everything Everywhere",
    imdbId: "tt6710474",
    genre: "Comedy",
    year: "2022",
    color: "from-pink-900 to-rose-950",
    emoji: "🥢",
  },
  {
    title: "Oppenheimer",
    imdbId: "tt15398776",
    genre: "Drama",
    year: "2023",
    color: "from-orange-900 to-red-950",
    emoji: "☢️",
  },
  {
    title: "Dune",
    imdbId: "tt1160419",
    genre: "Sci-Fi",
    year: "2021",
    color: "from-amber-900 to-yellow-950",
    emoji: "🏜️",
  },
];

const GENRE_COLORS: Record<string, string> = {
  Action: "oklch(0.82 0.15 200)",
  "Sci-Fi": "oklch(0.52 0.26 278)",
  Thriller: "oklch(0.62 0.26 305)",
  Comedy: "oklch(0.78 0.18 60)",
  Drama: "oklch(0.65 0.22 27)",
};

export default function MoviesSection() {
  const [activeMovie, setActiveMovie] = useState<Movie | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3 mb-4">
        <Film className="w-7 h-7" style={{ color: "oklch(0.78 0.18 60)" }} />
        <h1
          className="font-orbitron text-2xl font-bold uppercase tracking-widest"
          style={{
            color: "oklch(0.78 0.18 60)",
            textShadow: "0 0 20px oklch(0.78 0.18 60 / 0.6)",
          }}
        >
          MOVIE VAULT
        </h1>
        <div className="flex-1 h-px bg-gradient-to-r from-[oklch(0.78_0.18_60/0.4)] to-transparent" />
      </div>
      <p className="text-muted-foreground text-sm mb-8">
        Stream movies directly. No account required.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {MOVIES.map((movie, i) => (
          <button
            type="button"
            key={movie.imdbId}
            data-ocid={`movies.item.${i + 1}`}
            onClick={() => setActiveMovie(movie)}
            className={`group relative bg-gradient-to-br ${movie.color} glass-card rounded-xl overflow-hidden hover:scale-105 transition-all duration-200 flex flex-col`}
          >
            <div className="aspect-[2/3] flex flex-col items-center justify-center p-3 gap-2">
              <span className="text-4xl">{movie.emoji}</span>
              <span
                className="text-xs font-orbitron font-bold text-center uppercase tracking-wide leading-tight"
                style={{ color: GENRE_COLORS[movie.genre] || "white" }}
              >
                {movie.genre}
              </span>
              <span className="text-xs text-muted-foreground">
                {movie.year}
              </span>
            </div>
            <div className="p-2 bg-background/50">
              <p className="text-xs font-medium text-foreground text-center leading-tight">
                {movie.title}
              </p>
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/80">
              <div
                className="px-3 py-1.5 rounded-full font-orbitron text-xs font-bold"
                style={{
                  background: "oklch(0.78 0.18 60)",
                  color: "oklch(0.09 0.03 264)",
                }}
              >
                WATCH
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Movie Modal */}
      {activeMovie && (
        <div
          data-ocid="movies.modal"
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col"
        >
          <div
            className="glass-card flex items-center justify-between px-6 py-3"
            style={{ borderRadius: 0 }}
          >
            <span
              className="font-orbitron text-sm font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.78 0.18 60)" }}
            >
              {activeMovie.emoji} {activeMovie.title} ({activeMovie.year})
            </span>
            <button
              type="button"
              data-ocid="movies.modal.close_button"
              onClick={() => setActiveMovie(null)}
              className="p-2 rounded neon-text-magenta hover:bg-secondary/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <iframe
              src={`https://vidsrc.to/embed/movie/${activeMovie.imdbId}`}
              className="w-full h-full border-0"
              title={activeMovie.title}
              allow="fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
