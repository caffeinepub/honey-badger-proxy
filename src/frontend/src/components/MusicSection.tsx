import { Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Drift",
    artist: "Cyber.wav",
    duration: "3:42",
    color: "from-cyan-600 to-blue-700",
  },
  {
    id: 2,
    title: "Midnight Protocol",
    artist: "Lo-Fi Labs",
    duration: "4:15",
    color: "from-purple-600 to-indigo-700",
  },
  {
    id: 3,
    title: "Static Rain",
    artist: "GlitchBeat",
    duration: "2:58",
    color: "from-pink-600 to-rose-700",
  },
  {
    id: 4,
    title: "Grid Runner",
    artist: "Synthwave X",
    duration: "3:33",
    color: "from-amber-600 to-orange-700",
  },
  {
    id: 5,
    title: "Echo Chamber",
    artist: "Void Audio",
    duration: "5:01",
    color: "from-emerald-600 to-teal-700",
  },
  {
    id: 6,
    title: "Photon Highway",
    artist: "Neon Rift",
    duration: "3:19",
    color: "from-violet-600 to-purple-700",
  },
  {
    id: 7,
    title: "Binary Sunset",
    artist: "Cyber.wav",
    duration: "4:44",
    color: "from-red-600 to-rose-700",
  },
  {
    id: 8,
    title: "Quantum Pulse",
    artist: "Lo-Fi Labs",
    duration: "3:07",
    color: "from-sky-600 to-cyan-700",
  },
];

export default function MusicSection() {
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
            const next = TRACKS[(idx + 1) % TRACKS.length];
            setCurrentTrack(next);
            return 0;
          }
          return prev + 0.3;
        });
      }, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, currentTrack]);

  const selectTrack = (track: Track) => {
    setCurrentTrack(track);
    setProgress(0);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prev = TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length];
    setCurrentTrack(prev);
    setProgress(0);
  };

  const nextTrack = () => {
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const next = TRACKS[(idx + 1) % TRACKS.length];
    setCurrentTrack(next);
    setProgress(0);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3 mb-8">
        <h1
          className="font-orbitron text-2xl font-bold uppercase tracking-widest"
          style={{
            color: "oklch(0.52 0.26 278)",
            textShadow: "0 0 20px oklch(0.52 0.26 278 / 0.6)",
          }}
        >
          MUSIC PLAYER
        </h1>
        <div className="flex-1 h-px bg-gradient-to-r from-accent/40 to-transparent" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Player */}
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center gap-6">
          {/* Album art */}
          <div
            className={`w-48 h-48 rounded-2xl bg-gradient-to-br ${currentTrack.color} flex items-center justify-center relative overflow-hidden`}
            style={{
              boxShadow: isPlaying
                ? "0 0 40px oklch(0.52 0.26 278 / 0.5)"
                : "none",
              transition: "box-shadow 0.5s",
            }}
          >
            <span className="text-6xl">{isPlaying ? "🎵" : "🎶"}</span>
            {isPlaying && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            )}
          </div>

          <div className="text-center">
            <h3 className="font-orbitron font-bold text-base text-foreground">
              {currentTrack.title}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              {currentTrack.artist}
            </p>
          </div>

          {/* Progress bar */}
          <div className="w-full">
            <div className="w-full h-1.5 bg-muted/50 rounded-full overflow-hidden cursor-pointer">
              <div
                className="h-full rounded-full transition-none"
                style={{
                  width: `${progress}%`,
                  background:
                    "linear-gradient(90deg, oklch(0.82 0.15 200), oklch(0.52 0.26 278))",
                  boxShadow: "0 0 8px oklch(0.82 0.15 200 / 0.7)",
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>
                {Math.floor(
                  (progress / 100) *
                    Number.parseFloat(currentTrack.duration.replace(":", ".")),
                )}
                .0s
              </span>
              <span>{currentTrack.duration}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              data-ocid="music.prev.button"
              onClick={prevTrack}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SkipBack className="w-6 h-6" />
            </button>
            <button
              type="button"
              data-ocid="music.play.toggle"
              onClick={() => setIsPlaying(!isPlaying)}
              className="btn-cyber-cyan w-14 h-14 rounded-full flex items-center justify-center"
              style={{
                background: "oklch(0.52 0.26 278)",
                boxShadow: isPlaying
                  ? "0 0 30px oklch(0.52 0.26 278 / 0.7)"
                  : "0 0 15px oklch(0.52 0.26 278 / 0.4)",
              }}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6" />
              )}
            </button>
            <button
              type="button"
              data-ocid="music.next.button"
              onClick={nextTrack}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SkipForward className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center gap-2 w-full">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <div className="flex-1 h-1 bg-muted/50 rounded-full">
              <div
                className="w-3/4 h-full rounded-full"
                style={{ background: "oklch(0.52 0.26 278 / 0.7)" }}
              />
            </div>
          </div>
        </div>

        {/* Track list */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <span className="font-orbitron text-xs uppercase tracking-widest text-muted-foreground">
              PLAYLIST
            </span>
          </div>
          <div className="divide-y divide-border">
            {TRACKS.map((track, i) => (
              <button
                type="button"
                key={track.id}
                data-ocid={`music.track.item.${i + 1}`}
                onClick={() => selectTrack(track)}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/20 transition-colors text-left ${
                  currentTrack.id === track.id ? "bg-muted/30" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${track.color} flex items-center justify-center text-sm flex-shrink-0`}
                >
                  {currentTrack.id === track.id && isPlaying ? "▶" : i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium truncate ${currentTrack.id === track.id ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {track.title}
                  </p>
                  <p className="text-xs text-muted-foreground/70 truncate">
                    {track.artist}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0">
                  {track.duration}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
