import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Crown,
  Loader2,
  MessageSquare,
  Pencil,
  Send,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Message } from "../backend";
import { useActor } from "../hooks/useActor";

const OWNER_NAME = "xXHoneyBadgerXx";
const STORAGE_KEY = "hbp_username";

function OwnerBadge() {
  return (
    <span
      style={{
        background: "#FFD700",
        color: "#111",
        fontSize: "11px",
        padding: "2px 8px",
        borderRadius: "999px",
        fontWeight: 700,
        display: "inline-flex",
        alignItems: "center",
        gap: "3px",
        marginLeft: "6px",
        verticalAlign: "middle",
      }}
    >
      <Crown style={{ width: 10, height: 10 }} />
      OWNER
    </span>
  );
}

function formatTime(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const d = new Date(ms);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function GlobalChatSection() {
  const { actor, isFetching } = useActor();
  // Cast to any to access sendMessageAnon which is added to the backend but
  // the auto-generated backend.ts interface hasn't been regenerated yet.
  const anonActor = actor as any;

  const [username, setUsername] = useState<string>(
    () => localStorage.getItem(STORAGE_KEY) ?? "",
  );
  const [nameInput, setNameInput] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [newNameInput, setNewNameInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([]);
  const [msgText, setMsgText] = useState("");
  const [sending, setSending] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Poll messages once username is set
  useEffect(() => {
    if (!username || !actor) return;
    const fetchMessages = async () => {
      try {
        const msgs = await actor.getMessages();
        setMessages(msgs);
      } catch {
        /* ignore */
      }
    };
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [username, actor]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSetName = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    localStorage.setItem(STORAGE_KEY, trimmed);
    setUsername(trimmed);
  };

  const handleSaveName = () => {
    const trimmed = newNameInput.trim();
    if (!trimmed) return;
    localStorage.setItem(STORAGE_KEY, trimmed);
    setUsername(trimmed);
    setEditingName(false);
    setNewNameInput("");
  };

  const handleSend = async () => {
    if (!anonActor || !msgText.trim() || sending || !username) return;
    setSending(true);
    try {
      await anonActor.sendMessageAnon(username, msgText.trim());
      setMsgText("");
      const msgs = await actor!.getMessages();
      setMessages(msgs);
      inputRef.current?.focus();
    } catch {
      /* ignore */
    } finally {
      setSending(false);
    }
  };

  // Loading actor
  if (isFetching) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <Loader2
          className="w-8 h-8 animate-spin"
          style={{ color: "oklch(0.82 0.15 200)" }}
        />
      </div>
    );
  }

  // No username yet — show name picker
  if (!username) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div
          data-ocid="chat.setname.card"
          className="glass-card rounded-2xl p-8 max-w-md w-full text-center"
          style={{ border: "1px solid oklch(0.82 0.15 200 / 0.3)" }}
        >
          <User
            className="w-12 h-12 mx-auto mb-4"
            style={{ color: "oklch(0.82 0.15 200)" }}
          />
          <h2
            className="font-orbitron font-black text-2xl mb-2 tracking-wider"
            style={{ color: "oklch(0.82 0.15 200)" }}
          >
            JOIN GLOBAL CHAT
          </h2>
          <p className="text-muted-foreground mb-6 text-sm">
            Choose a username to start chatting. No account needed.
          </p>
          <div className="flex flex-col gap-3">
            <Input
              data-ocid="chat.setname.input"
              placeholder="Enter your username"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSetName()}
              className="bg-background/60 border-border font-mono text-sm"
              autoFocus
            />
            <Button
              data-ocid="chat.setname.submit_button"
              onClick={handleSetName}
              disabled={!nameInput.trim()}
              className="btn-cyber w-full font-orbitron text-xs tracking-widest uppercase"
            >
              Enter Chat
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Main chat UI
  return (
    <section
      data-ocid="chat.section"
      className="max-w-3xl mx-auto px-4 py-6 flex flex-col gap-4"
      style={{ height: "calc(100vh - 80px)" }}
    >
      {/* Profile bar */}
      <div
        className="glass-card rounded-xl px-4 py-3 flex items-center justify-between gap-3"
        style={{
          border: "1px solid oklch(0.82 0.15 200 / 0.2)",
          flexShrink: 0,
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-xs font-orbitron uppercase tracking-wider">
            Chatting as:
          </span>
          <span
            className="font-bold text-sm"
            style={{ color: "oklch(0.82 0.15 200)" }}
          >
            {username}
          </span>
          {username === OWNER_NAME && <OwnerBadge />}
        </div>
        <div className="flex items-center gap-2">
          {editingName ? (
            <>
              <Input
                data-ocid="chat.editname.input"
                value={newNameInput}
                onChange={(e) => setNewNameInput(e.target.value)}
                placeholder="New username"
                className="h-7 text-xs w-36 bg-background/60"
                onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
                autoFocus
              />
              <Button
                data-ocid="chat.editname.save_button"
                size="sm"
                onClick={handleSaveName}
                className="h-7 text-xs btn-cyber px-3"
              >
                Save
              </Button>
              <Button
                data-ocid="chat.editname.cancel_button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  setEditingName(false);
                  setNewNameInput("");
                }}
                className="h-7 text-xs px-3"
              >
                Cancel
              </Button>
            </>
          ) : (
            <Button
              data-ocid="chat.editname.button"
              size="sm"
              variant="ghost"
              onClick={() => {
                setEditingName(true);
                setNewNameInput(username);
              }}
              className="h-7 text-xs gap-1 text-muted-foreground hover:text-foreground"
            >
              <Pencil className="w-3 h-3" /> Edit Name
            </Button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div
        className="glass-card rounded-xl flex-1 overflow-hidden flex flex-col"
        style={{
          border: "1px solid oklch(0.82 0.15 200 / 0.15)",
          minHeight: 0,
        }}
      >
        <div
          ref={scrollRef}
          data-ocid="chat.messages.panel"
          className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3"
          style={{ scrollbarColor: "oklch(0.82 0.15 200 / 0.3) transparent" }}
        >
          {messages.length === 0 && (
            <div
              data-ocid="chat.messages.empty_state"
              className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground"
            >
              <MessageSquare className="w-10 h-10 opacity-30" />
              <p className="text-sm font-orbitron tracking-wider">
                No messages yet. Say hello!
              </p>
            </div>
          )}
          {messages.map((msg, i) => {
            const isOwn = msg.authorName === username;
            const isOwner = msg.authorName === OWNER_NAME;
            return (
              <div
                key={`${msg.author.toString()}-${msg.timestamp.toString()}-${i}`}
                data-ocid={`chat.messages.item.${i + 1}`}
                className={`flex flex-col gap-0.5 ${
                  isOwn ? "items-end" : "items-start"
                }`}
              >
                <div className="flex items-center gap-1 mb-0.5">
                  <span
                    className="text-xs font-bold"
                    style={{
                      color: isOwn
                        ? "oklch(0.62 0.26 305)"
                        : "oklch(0.82 0.15 200)",
                    }}
                  >
                    {msg.authorName}
                  </span>
                  {isOwner && <OwnerBadge />}
                  <span className="text-xs text-muted-foreground ml-1">
                    {formatTime(msg.timestamp)}
                  </span>
                </div>
                <div
                  className="max-w-[75%] rounded-xl px-3 py-2 text-sm"
                  style={{
                    background: isOwn
                      ? "oklch(0.62 0.26 305 / 0.18)"
                      : "oklch(0.82 0.15 200 / 0.1)",
                    border: isOwn
                      ? "1px solid oklch(0.62 0.26 305 / 0.3)"
                      : "1px solid oklch(0.82 0.15 200 / 0.2)",
                    wordBreak: "break-word",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Input bar */}
        <div
          className="px-4 py-3 flex gap-2"
          style={{ borderTop: "1px solid oklch(0.82 0.15 200 / 0.15)" }}
        >
          <Input
            data-ocid="chat.message.input"
            ref={inputRef}
            value={msgText}
            onChange={(e) => setMsgText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-background/40 border-border font-mono text-sm"
            disabled={sending}
          />
          <Button
            data-ocid="chat.message.submit_button"
            onClick={handleSend}
            disabled={sending || !msgText.trim()}
            className="btn-cyber px-4"
            style={{ flexShrink: 0 }}
          >
            {sending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}
