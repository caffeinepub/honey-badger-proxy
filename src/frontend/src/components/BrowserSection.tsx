import { ExternalLink, Globe, Search } from "lucide-react";
import { useState } from "react";

const QUICK_LINKS = [
  { label: "Google", url: "https://www.google.com", emoji: "🔍" },
  { label: "YouTube", url: "https://www.youtube.com", emoji: "📺" },
  { label: "Wikipedia", url: "https://en.wikipedia.org", emoji: "📚" },
  { label: "Reddit", url: "https://www.reddit.com", emoji: "🤖" },
  { label: "GitHub", url: "https://github.com", emoji: "💻" },
];

export default function BrowserSection() {
  const [query, setQuery] = useState("");
  const [iframeUrl, setIframeUrl] = useState("");
  const [inputVal, setInputVal] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setQuery(inputVal.trim());
    setIframeUrl(
      `https://duckduckgo.com/?q=${encodeURIComponent(inputVal.trim())}&ia=web`,
    );
  };

  const loadQuick = (url: string) => {
    setIframeUrl(url);
    setInputVal(url);
    setQuery(url);
  };

  return (
    <div
      className="max-w-6xl mx-auto px-6 py-12 flex flex-col"
      style={{ minHeight: "calc(100vh - 80px)" }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Globe className="w-7 h-7" style={{ color: "oklch(0.7 0.2 140)" }} />
        <h1
          className="font-orbitron text-2xl font-bold uppercase tracking-widest"
          style={{
            color: "oklch(0.7 0.2 140)",
            textShadow: "0 0 20px oklch(0.7 0.2 140 / 0.6)",
          }}
        >
          BADGER BROWSER
        </h1>
        <div className="flex-1 h-px bg-gradient-to-r from-[oklch(0.7_0.2_140/0.4)] to-transparent" />
      </div>

      {/* Warning */}
      <div
        className="glass-card rounded-xl p-3 mb-4 border-l-4 flex items-start gap-3"
        style={{ borderLeftColor: "oklch(0.78 0.18 60)" }}
      >
        <span className="text-lg flex-shrink-0">⚠️</span>
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Note:</strong> Some sites may not
          load due to security restrictions (they block iframes). Try DuckDuckGo
          search below for best results!
        </p>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="relative">
          <input
            data-ocid="browser.search.input"
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Search anything or enter a URL..."
            className="w-full glass-card rounded-xl px-5 py-3 pr-14 text-sm font-inter text-foreground placeholder:text-muted-foreground/60 outline-none"
            style={{
              border: "1px solid oklch(0.7 0.2 140 / 0.5)",
              boxShadow: "0 0 12px oklch(0.7 0.2 140 / 0.2)",
            }}
          />
          <button
            type="submit"
            data-ocid="browser.search.submit_button"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg"
            style={{
              background: "oklch(0.7 0.2 140)",
              color: "oklch(0.09 0.03 264)",
              boxShadow: "0 0 12px oklch(0.7 0.2 140 / 0.4)",
            }}
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Quick links */}
      <div className="flex flex-wrap gap-2 mb-6">
        {QUICK_LINKS.map((link) => (
          <button
            type="button"
            key={link.label}
            data-ocid={`browser.${link.label.toLowerCase()}.link`}
            onClick={() => loadQuick(link.url)}
            className="flex items-center gap-2 glass-card px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>{link.emoji}</span>
            <span>{link.label}</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        ))}
      </div>

      {/* Browser frame */}
      <div className="flex-1 glass-card rounded-2xl overflow-hidden min-h-[500px]">
        {iframeUrl ? (
          <iframe
            src={iframeUrl}
            className="w-full h-full border-0 min-h-[500px]"
            title="Badger Browser"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
          />
        ) : (
          <div className="w-full h-full min-h-[500px] flex flex-col items-center justify-center gap-6 p-8">
            <div className="text-6xl animate-pulse-glow">🦡</div>
            <div className="text-center">
              <h2 className="font-orbitron text-xl font-bold neon-text-cyan mb-2">
                BADGER BROWSER
              </h2>
              <p className="text-muted-foreground text-sm">
                Search anything above or click a quick link to start browsing.
              </p>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {QUICK_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  data-ocid={`browser.start.${link.label.toLowerCase()}.link`}
                  onClick={() => loadQuick(link.url)}
                  className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:scale-105 transition-transform"
                >
                  <span className="text-2xl">{link.emoji}</span>
                  <span className="text-xs font-orbitron text-muted-foreground">
                    {link.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {query && (
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Searching for: <span className="text-foreground">{query}</span>
        </p>
      )}
    </div>
  );
}
