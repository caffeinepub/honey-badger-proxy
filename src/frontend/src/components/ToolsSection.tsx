import { AlertTriangle, RefreshCw, Shield } from "lucide-react";
import { useEffect, useState } from "react";

interface CloakPreset {
  id: string;
  name: string;
  title: string;
  favicon: string;
  preview: string;
}

const PRESETS: CloakPreset[] = [
  {
    id: "classroom",
    name: "Google Classroom",
    title: "Google Classroom",
    favicon: "https://www.gstatic.com/classroom/logo_square_rounded.svg",
    preview: "classroom.google.com",
  },
  {
    id: "khan",
    name: "Khan Academy",
    title: "Khan Academy | Free Online Courses",
    favicon: "https://www.khanacademy.org/favicon.ico",
    preview: "khanacademy.org",
  },
  {
    id: "desmos",
    name: "Desmos",
    title: "Desmos | Graphing Calculator",
    favicon: "https://www.desmos.com/assets/img/favicon.ico",
    preview: "desmos.com",
  },
  {
    id: "gdocs",
    name: "Google Docs",
    title: "Untitled document - Google Docs",
    favicon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico",
    preview: "docs.google.com",
  },
  {
    id: "wiki",
    name: "Wikipedia",
    title: "Wikipedia - The Free Encyclopedia",
    favicon: "https://en.wikipedia.org/favicon.ico",
    preview: "en.wikipedia.org",
  },
  {
    id: "schoology",
    name: "Schoology",
    title: "Schoology",
    favicon:
      "https://asset-cdn.schoology.com/sites/all/themes/schoology_theme/favicon.ico",
    preview: "schoology.com",
  },
  {
    id: "quizlet",
    name: "Quizlet",
    title: "Quizlet | Study Tools",
    favicon: "https://quizlet.com/favicon.ico",
    preview: "quizlet.com",
  },
  {
    id: "canvas",
    name: "Canvas LMS",
    title: "Canvas",
    favicon:
      "https://du11hjcvx0uqb.cloudfront.net/dist/images/favicon-e10d657a73.ico",
    preview: "canvas.instructure.com",
  },
];

const ORIGINAL_TITLE = "Honey Badger Proxy";
const ORIGINAL_FAVICON = "/favicon.ico";

function setTabCloak(title: string, faviconUrl: string) {
  document.title = title;
  let link = document.querySelector<HTMLLinkElement>("link[rel*='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = faviconUrl;
}

export default function ToolsSection() {
  const [activeCloak, setActiveCloak] = useState<string | null>(null);
  const [customTitle, setCustomTitle] = useState("");

  useEffect(() => {
    return () => {
      setTabCloak(ORIGINAL_TITLE, ORIGINAL_FAVICON);
    };
  }, []);

  const applyCloak = (preset: CloakPreset) => {
    setActiveCloak(preset.id);
    setTabCloak(preset.title, preset.favicon);
  };

  const resetCloak = () => {
    setActiveCloak(null);
    setCustomTitle("");
    setTabCloak(ORIGINAL_TITLE, ORIGINAL_FAVICON);
  };

  const applyCustom = () => {
    if (!customTitle.trim()) return;
    setActiveCloak("custom");
    setTabCloak(customTitle.trim(), ORIGINAL_FAVICON);
  };

  const panicCloak = () => {
    const classroom = PRESETS.find((p) => p.id === "classroom")!;
    applyCloak(classroom);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3 mb-8">
        <Shield className="w-7 h-7 neon-text-magenta" />
        <h1 className="font-orbitron text-2xl font-bold uppercase tracking-widest neon-text-magenta">
          TAB CLOAKER
        </h1>
        <div className="flex-1 h-px bg-gradient-to-r from-secondary/40 to-transparent" />
      </div>

      {/* Status banner */}
      {activeCloak && (
        <div
          data-ocid="tools.cloak.success_state"
          className="glass-card-magenta rounded-xl p-3 mb-6 flex items-center gap-3"
        >
          <span className="text-lg">🎭</span>
          <span className="text-sm font-inter">
            Tab is cloaked as:{" "}
            <strong className="text-foreground">
              {activeCloak === "custom"
                ? customTitle
                : PRESETS.find((p) => p.id === activeCloak)?.name}
            </strong>
          </span>
          <button
            type="button"
            data-ocid="tools.cloak.reset.button"
            onClick={resetCloak}
            className="ml-auto flex items-center gap-1 text-xs btn-cyber-outline px-3 py-1 rounded"
          >
            <RefreshCw className="w-3 h-3" /> Reset
          </button>
        </div>
      )}

      {/* PANIC BUTTON */}
      <div className="glass-card rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1">
          <h3
            className="font-orbitron text-sm font-bold uppercase tracking-widest mb-1"
            style={{ color: "oklch(0.65 0.22 27)" }}
          >
            PANIC BUTTON
          </h3>
          <p className="text-muted-foreground text-xs">
            Instantly cloak tab as Google Classroom. Use when teacher
            approaches!
          </p>
        </div>
        <button
          type="button"
          data-ocid="tools.panic.primary_button"
          onClick={panicCloak}
          className="px-6 py-3 rounded-xl font-orbitron text-sm font-bold flex items-center gap-2 flex-shrink-0"
          style={{
            background: "oklch(0.58 0.22 27)",
            color: "white",
            boxShadow:
              "0 0 25px oklch(0.58 0.22 27 / 0.6), 0 0 50px oklch(0.58 0.22 27 / 0.3)",
          }}
        >
          <AlertTriangle className="w-4 h-4" /> PANIC!
        </button>
      </div>

      {/* Preset grid */}
      <h2 className="font-orbitron text-sm uppercase tracking-widest text-muted-foreground mb-4">
        CLOAK PRESETS
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {PRESETS.map((preset, i) => (
          <button
            type="button"
            key={preset.id}
            data-ocid={`tools.preset.item.${i + 1}`}
            onClick={() => applyCloak(preset)}
            className={`glass-card rounded-xl p-4 flex flex-col gap-3 text-left hover:scale-105 transition-all duration-200 ${
              activeCloak === preset.id ? "neon-border-magenta" : ""
            }`}
          >
            {/* Tab preview */}
            <div className="flex items-center gap-2 bg-muted/30 rounded px-2 py-1">
              <img
                src={preset.favicon}
                alt=""
                className="w-3 h-3 flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <span className="text-xs text-muted-foreground truncate">
                {preset.title.slice(0, 22)}
                {preset.title.length > 22 ? "..." : ""}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {preset.name}
              </p>
              <p className="text-xs text-muted-foreground">{preset.preview}</p>
            </div>
            {activeCloak === preset.id && (
              <span className="text-xs font-orbitron neon-text-magenta">
                ● ACTIVE
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Custom cloak */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="font-orbitron text-sm font-bold uppercase tracking-widest mb-4 neon-text-cyan">
          CUSTOM CLOAK
        </h3>
        <div className="flex gap-3">
          <input
            data-ocid="tools.custom.input"
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") applyCustom();
            }}
            placeholder="Enter custom tab title..."
            className="flex-1 glass-card rounded-xl px-4 py-2.5 text-sm font-inter text-foreground placeholder:text-muted-foreground/60 outline-none neon-border-cyan"
          />
          <button
            type="button"
            data-ocid="tools.custom.submit_button"
            onClick={applyCustom}
            className="btn-cyber-cyan px-4 py-2.5 rounded-xl text-sm"
          >
            APPLY
          </button>
        </div>
      </div>

      {/* Reset */}
      <div className="mt-6 text-center">
        <button
          type="button"
          data-ocid="tools.reset.button"
          onClick={resetCloak}
          className="btn-cyber-outline px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" /> RESTORE ORIGINAL TAB
        </button>
      </div>
    </div>
  );
}
