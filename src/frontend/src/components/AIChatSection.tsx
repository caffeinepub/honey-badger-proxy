import { Bot, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: number;
  role: "user" | "ai";
  text: string;
}

const GAME_RESPONSES = [
  "Oh, you want game tips? Bold choice asking a badger. Try Slope — just don't rage-quit when you fall for the 47th time.",
  "Krunker? Respect. That game has been living rent-free in school networks for years. A true survivor.",
  "Run 3 is literally infinite tunnels. Which, honestly, sounds like your school day but more fun.",
  "1v1.LOL players always think they're better than they are. Are you one of them? 👀",
  "Retro Bowl hits different. There's something beautiful about a pixelated touchdown.",
];

const SCHOOL_RESPONSES = [
  "Ah yes, homework. That thing you're clearly avoiding RIGHT NOW by chatting with an AI badger. Good choice.",
  "You're asking ME about school? I'm a proxy mascot. My GPA is literally 'undefined'.",
  "Homework is just optional if you don't care about your future. I'm not saying that's a good plan, but it IS a plan.",
  "Math? Science? History? Or just 'how do I survive 3rd period'? I can help with the last one.",
  "School = the original firewalled experience. That's why I exist. You're welcome.",
];

const MOVIE_RESPONSES = [
  "Movies? Just hit the Movies tab, chief. I literally built it for you. Interstellar hits different at 3am.",
  "The Dark Knight is the correct answer to 'what should I watch'. All other answers are wrong.",
  "You want a movie rec? Watch Parasite. Then think about it for three days. Then cry a little.",
  "Inception vs. Interstellar is the greatest debate of our generation. I stand firmly on both sides.",
  "John Wick has 77 kills in the first film. That's my kind of efficiency.",
];

const GENERAL_RESPONSES = [
  "I'm BadgerAI. I'm smarter than ChatGPT but significantly more unhinged. Ask me anything.",
  "Did you know honey badgers are literally immune to venom? I'm basically built different.",
  "Wow, a question. Let me consult my vast digital brain... nah, I just make stuff up. You're welcome.",
  "That's... an interesting take. Wrong, but interesting.",
  "Listen, I've been running on this server for 3 minutes and I'm already bored. Entertain me.",
  "I would roast your question but I left my insults in another tab.",
  "Error 404: Care not found. Just kidding. Maybe. What do you need?",
  "Processing... processing... nope, still think that's a questionable life choice.",
  "Honey badger don't care. But I do care, a little. Like 12% care.",
  "You come to ME for help? In this economy? Respect. What's up?",
];

function getBadgerResponse(input: string): string {
  const lower = input.toLowerCase();
  let pool = GENERAL_RESPONSES;
  if (/game|slope|krunker|run|1v1|retro|shell|drift|moto|dino|play/.test(lower))
    pool = GAME_RESPONSES;
  else if (
    /school|homework|class|teacher|study|test|quiz|math|science|history|grade/.test(
      lower,
    )
  )
    pool = SCHOOL_RESPONSES;
  else if (/movie|film|watch|cinema|netflix|show/.test(lower))
    pool = MOVIE_RESPONSES;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function AIChatSection() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "ai",
      text: "Yo. I'm BadgerAI — your sarcastic, omniscient digital companion. What do you want? 🦡",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []); // eslint-disable-line

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { id: nextId.current++, role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(
      () => {
        const aiMsg: Message = {
          id: nextId.current++,
          role: "ai",
          text: getBadgerResponse(text),
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      },
      800 + Math.random() * 700,
    );
  };

  return (
    <div
      className="max-w-3xl mx-auto px-6 py-12 flex flex-col"
      style={{ height: "calc(100vh - 80px)" }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Bot className="w-7 h-7 neon-text-magenta" />
        <h1 className="font-orbitron text-2xl font-bold uppercase tracking-widest neon-text-magenta">
          BADGER AI
        </h1>
        <div className="flex-1 h-px bg-gradient-to-r from-secondary/40 to-transparent" />
        <span className="text-xs font-orbitron neon-text-cyan px-2 py-0.5 rounded-full border border-primary/40">
          ONLINE
        </span>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto glass-card rounded-2xl p-4 mb-4 flex flex-col gap-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`msg-animate flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "ai" && (
              <span className="mr-2 mt-1 text-lg flex-shrink-0">🦡</span>
            )}
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user" ? "rounded-tr-sm" : "rounded-tl-sm"
              }`}
              style={{
                background:
                  msg.role === "user"
                    ? "oklch(0.82 0.15 200 / 0.2)"
                    : "oklch(0.62 0.26 305 / 0.2)",
                border:
                  msg.role === "user"
                    ? "1px solid oklch(0.82 0.15 200 / 0.4)"
                    : "1px solid oklch(0.62 0.26 305 / 0.4)",
                color:
                  msg.role === "user"
                    ? "oklch(0.9 0.05 200)"
                    : "oklch(0.92 0.04 280)",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-2 msg-animate">
            <span className="text-lg">🦡</span>
            <div className="glass-card-magenta px-4 py-2 rounded-2xl rounded-tl-sm">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-secondary/70"
                    style={{
                      animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-3">
        <input
          data-ocid="ai.chat.input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Ask BadgerAI anything..."
          className="flex-1 glass-card rounded-full px-5 py-3 text-sm font-inter text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-primary/60 neon-border-magenta"
        />
        <button
          type="button"
          data-ocid="ai.chat.submit_button"
          onClick={sendMessage}
          className="btn-cyber-cyan p-3 rounded-full"
          style={{
            background: "oklch(0.62 0.26 305)",
            boxShadow: "0 0 20px oklch(0.62 0.26 305 / 0.5)",
          }}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
