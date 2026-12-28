import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { API } from "../../lib/api";
import { CONTACT } from "../../lib/content";

const HELLO = { role: "assistant", content: "Hi, I'm Cube's AI assistant. I'm here 24 hours a day. Ask me about modular homes, automation, security, networking or energy." };
const TOPICS = [
  { name: "Modular Homes", questions: ["How long does a modular home take to build?", "What does 95% built in the factory mean?", "Which home designs do you offer?"] },
  { name: "Automation", questions: ["What can a smart home system control?", "Can automation be added to an existing home?", "Can I control everything from one app?"] },
  { name: "Security", questions: ["What security systems do you install?", "Do the cameras record in colour at night?", "Can I check my alarm and cameras from my phone?"] },
  { name: "Networking", questions: ["How do I get strong Wi-Fi in every room?", "What is UniFi WiFi 6?", "Should I plan data cabling before building?"] },
  { name: "Energy", questions: ["Can solar and a battery run my home in a blackout?", "What battery systems do you install?", "Can I see my energy use in an app?"] },
];
const PAGE_TOPIC = [[/^\/(modular-homes|homes\/)/, 0], [/^\/services\/automation/, 1], [/^\/services\/security/, 2], [/^\/services\/networking/, 3], [/^\/services\/energy/, 4]];
const pageTopic = (path) => { const hit = PAGE_TOPIC.find(([re]) => re.test(path)); return hit ? TOPICS[hit[1]] : null; };
const sessionId = () => {
  let id = sessionStorage.getItem("cube-chat-id");
  if (!id) { id = crypto.randomUUID(); sessionStorage.setItem("cube-chat-id", id); }
  return id;
};

export const ChatWidget = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([HELLO]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [ended, setEnded] = useState(false);
  const [topic, setTopic] = useState(null);
  const [nudgeOff, setNudgeOff] = useState(() => sessionStorage.getItem("cube-chat-nudge") === "off");
  const hideNudge = () => { sessionStorage.setItem("cube-chat-nudge", "off"); setNudgeOff(true); };
  useEffect(() => { setTopic(pageTopic(pathname)); }, [pathname]);
  const [lead, setLead] = useState({ step: "idle", name: "", phone: "", email: "" });
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [items, busy, open, lead.step]);
  if (/^\/(admin|sign-in|sign-up)/.test(pathname)) return null;

  const send = async (e, quick) => {
    e?.preventDefault();
    const message = (quick || text).trim();
    if (!message || busy || ended) return;
    setItems((m) => [...m, { role: "user", content: message }]);
    setText("");
    setBusy(true);
    try {
      const { data } = await axios.post(`${API}/chat`, { session_id: sessionId(), message });
      setItems((m) => [...m, { role: "assistant", content: data.reply }]);
      setEnded(Boolean(data.ended));
    } catch (err) {
      const detail = err?.response?.data?.detail;
      setItems((m) => [...m, { role: "assistant", content: typeof detail === "string" ? detail : `Sorry, I couldn't answer just now. Please call ${CONTACT.phone} or use the enquiry form.` }]);
    } finally { setBusy(false); }
  };

  const sendLead = async (e) => {
    e.preventDefault();
    setLead((l) => ({ ...l, step: "sending" }));
    try {
      await axios.post(`${API}/chat/lead`, { session_id: sessionId(), name: lead.name.trim(), phone: lead.phone.trim(), email: lead.email.trim() || null });
      setItems((m) => [...m, { role: "assistant", content: `Thanks ${lead.name.trim().split(/\s+/)[0]}. Your details have been sent to the Cube team, who will call you on ${lead.phone.trim()} during office hours (${CONTACT.hours}).` }]);
      setLead((l) => ({ ...l, step: "done" }));
    } catch (err) {
      const detail = err?.response?.data?.detail;
      setItems((m) => [...m, { role: "assistant", content: typeof detail === "string" ? detail : "Sorry, that didn't go through. Please check your name, phone number and email, then try again." }]);
      setLead((l) => ({ ...l, step: "form" }));
    }
  };
  const field = "w-full border border-[#DADADA] px-3 py-2 text-sm text-[#111111] outline-none focus:border-[#F26A1B]";

  return (
    <div className="fixed bottom-5 right-5 z-[900] flex flex-col items-end gap-3" data-testid="chat-widget">
      {open && (
        <div data-testid="chat-panel" data-lenis-prevent className="flex h-[min(34rem,calc(100svh-7rem))] w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden border border-[#EDEDED] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#1A1A1A] px-4 py-3 text-white">
            <div>
              <p className="font-display text-base font-bold">Chat with Cube</p>
              <p className="flex items-center gap-2 text-xs text-zinc-300"><span className="h-2 w-2 rounded-full bg-[#F26A1B]" />AI assistant · 24 hours</p>
            </div>
            <button type="button" aria-label="Close chat" data-testid="chat-close-button" onClick={() => setOpen(false)} className="p-1 text-zinc-300 hover:text-white"><X className="h-5 w-5" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAFAF8] p-4" data-testid="chat-messages" aria-live="polite">
            {items.map((m, i) => (
              <p key={i} data-testid={`chat-message-${m.role}`} className={`max-w-[85%] whitespace-pre-wrap px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-[#F26A1B] text-[#111111]" : "border border-[#EDEDED] bg-white text-[#111111]"}`}>{m.content}</p>
            ))}
            {items.length === 1 && !busy && (
              <div data-testid="chat-quick-options" className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#5F6368]">{topic ? `${topic.name}: tap a question` : "What would you like to know about?"}</p>
                {topic
                  ? <>
                      {topic.questions.map((q, i) => (
                        <button key={q} type="button" data-testid={`chat-quick-question-${i + 1}`} onClick={() => send(null, q)} className="block w-full border border-[#F26A1B] bg-white px-3 py-2 text-left text-sm text-[#111111] transition-colors hover:bg-[#F26A1B]/10">{q}</button>
                      ))}
                      <button type="button" data-testid="chat-quick-back" onClick={() => setTopic(null)} className="text-xs text-[#5F6368] underline">Back to topics</button>
                    </>
                  : TOPICS.map((t, i) => (
                      <button key={t.name} type="button" data-testid={`chat-topic-${i + 1}`} onClick={() => setTopic(t)} className="flex w-full items-center gap-3 border border-[#DADADA] bg-white px-3 py-2 text-left text-sm font-medium text-[#111111] transition-colors hover:border-[#F26A1B]">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#1A1A1A] text-xs font-bold text-white">{i + 1}</span>{t.name}
                      </button>
                    ))}
              </div>
            )}
            {busy && <p data-testid="chat-typing" className="flex w-fit items-center gap-2 border border-[#EDEDED] bg-white px-3.5 py-2.5 text-sm text-[#5F6368]"><Loader2 className="h-4 w-4 animate-spin" /> Typing…</p>}
            {(lead.step === "form" || lead.step === "sending") && (
              <form onSubmit={sendLead} data-testid="chat-lead-form" className="space-y-2 border border-[#F26A1B] bg-white p-3">
                <p className="text-sm font-semibold text-[#111111]">Request a call back</p>
                <input data-testid="chat-lead-name" required minLength={2} maxLength={120} autoComplete="name" placeholder="Your name" aria-label="Your name" value={lead.name} onChange={(e) => setLead((l) => ({ ...l, name: e.target.value }))} className={field} />
                <input data-testid="chat-lead-phone" required type="tel" minLength={6} maxLength={30} pattern="[0-9+() \-]+" autoComplete="tel" placeholder="Phone number" aria-label="Phone number" value={lead.phone} onChange={(e) => setLead((l) => ({ ...l, phone: e.target.value }))} className={field} />
                <input data-testid="chat-lead-email" type="email" maxLength={120} autoComplete="email" placeholder="Email (optional)" aria-label="Email, optional" value={lead.email} onChange={(e) => setLead((l) => ({ ...l, email: e.target.value }))} className={field} />
                <div className="flex gap-2">
                  <button type="submit" data-testid="chat-lead-submit" disabled={lead.step === "sending"} className="flex-1 bg-[#F26A1B] px-3 py-2 text-sm font-semibold text-[#111111] disabled:opacity-60">{lead.step === "sending" ? "Sending…" : "Send to the team"}</button>
                  <button type="button" data-testid="chat-lead-cancel" onClick={() => setLead((l) => ({ ...l, step: "idle" }))} className="border border-[#DADADA] px-3 py-2 text-sm text-[#5F6368]">Cancel</button>
                </div>
              </form>
            )}
            <span ref={endRef} />
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-[#EDEDED] p-3">
            <input data-testid="chat-input" value={text} maxLength={600} disabled={ended} onChange={(e) => setText(e.target.value)} placeholder={ended ? "Chat ended" : "Type your question"} aria-label="Your message"
              className="min-w-0 flex-1 border border-[#DADADA] px-3 py-2 text-sm text-[#111111] outline-none focus:border-[#F26A1B]" />
            <button type="submit" data-testid="chat-send-button" disabled={busy || ended || !text.trim()} aria-label="Send" className="bg-[#F26A1B] px-3 text-[#111111] disabled:opacity-50"><Send className="h-4 w-4" /></button>
          </form>
          {lead.step === "idle" && <button type="button" data-testid="chat-lead-open" onClick={() => setLead((l) => ({ ...l, step: "form" }))} className="mx-3 mb-2 border border-[#F26A1B] px-3 py-2 text-sm font-semibold text-[#111111] hover:bg-[#F26A1B]/10">Request a call back</button>}
          <p className="px-3 pb-3 text-[11px] text-[#5F6368]">AI answers can be wrong. Chats are saved so the Cube team can review them. <Link to="/privacy" data-testid="chat-privacy-link" className="underline">Privacy</Link></p>
        </div>
      )}
      {!open && !nudgeOff && items.length === 1 && pageTopic(pathname) && (
        <div data-testid="chat-nudge" className="chat-nudge flex items-center gap-1 border border-[#EDEDED] bg-white py-1 pl-4 pr-1 text-sm font-medium text-[#111111] shadow-xl">
          <button type="button" data-testid="chat-nudge-open" onClick={() => { hideNudge(); setOpen(true); }} className="py-1.5 text-left hover:text-[#B84A0B]">Questions about {pageTopic(pathname).name}?</button>
          <button type="button" data-testid="chat-nudge-close" aria-label="Dismiss" onClick={hideNudge} className="p-1.5 text-[#5F6368] hover:text-[#111111]"><X className="h-4 w-4" /></button>
        </div>
      )}
      <button type="button" data-testid="chat-toggle-button" aria-expanded={open} onClick={() => { hideNudge(); setOpen((o) => !o); }}
        className="flex items-center gap-2 rounded-full bg-[#F26A1B] px-5 py-3.5 text-sm font-semibold text-[#111111] shadow-xl transition-transform duration-300 hover:-translate-y-0.5">
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}<span>{open ? "Close" : "24hr chat"}</span>
      </button>
    </div>
  );
};
