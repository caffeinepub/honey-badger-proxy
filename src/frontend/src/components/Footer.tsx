import { ArrowUp } from "lucide-react";
import type { Section } from "../App";

interface FooterProps {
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
];

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="glass-card mt-16"
      style={{
        borderTop: "1px solid oklch(0.82 0.15 200 / 0.2)",
        borderRadius: 0,
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">🦡</span>
            <span className="font-orbitron font-black text-sm tracking-widest uppercase title-gradient">
              HONEY BADGER PROXY
            </span>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.section}
                data-ocid={`footer.${link.section}.link`}
                onClick={() => onNavigate(link.section)}
                className="font-orbitron text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Back to top */}
          <button
            type="button"
            data-ocid="footer.back_to_top.button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-cyber-outline p-2 rounded-full"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} Honey Badger Proxy. Stay unrestricted. Stay based.</p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
