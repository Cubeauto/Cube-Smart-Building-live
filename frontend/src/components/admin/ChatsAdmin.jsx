import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, RefreshCw, ChevronDown, Phone } from "lucide-react";
import { API } from "../../lib/api";

const when = (iso) => new Date(iso).toLocaleString("en-AU", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

const Chat = ({ c }) => {
  const [open, setOpen] = useState(false);
  const first = c.messages.find((m) => m.role === "user")?.content ?? "";
  const asked = c.messages.filter((m) => m.role === "user").length;
  return (
    <li data-testid={`admin-chat-${c.session_id}`} className="rounded-2xl border border-[#EDEDED] bg-white">
      <button type="button" data-testid={`admin-chat-toggle-${c.session_id}`} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-start gap-4 p-4 text-left sm:p-5">
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5F6368]">
            <span>{when(c.started_at)}</span><span>·</span><span>{asked} {asked === 1 ? "question" : "questions"}</span>
            {c.lead && <span data-testid={`admin-chat-lead-${c.session_id}`} className="inline-flex items-center gap-1 rounded-full bg-[#F26A1B]/10 px-2 py-0.5 text-[#B84A0B]"><Phone className="h-3 w-3" />Call back: {c.lead.name}, {c.lead.phone}</span>}
          </span>
          <span className="mt-1.5 block truncate font-medium text-[#111111]">{first}</span>
        </span>
        <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-[#5F6368] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="space-y-3 border-t border-[#EDEDED] bg-[#FAFAF8] p-4 sm:p-5" data-testid={`admin-chat-messages-${c.session_id}`}>
          {c.messages.map((m, i) => (
            <p key={i} className={`max-w-[85%] whitespace-pre-wrap px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-[#F26A1B] text-[#111111]" : "border border-[#EDEDED] bg-white text-[#111111]"}`}>
              <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">{m.role === "user" ? "Visitor" : "AI assistant"}</span>{m.content}
            </p>
          ))}
        </div>
      )}
    </li>
  );
};

export const ChatsAdmin = ({ headers }) => {
  const [chats, setChats] = useState(null);
  const load = useCallback(async () => {
    try { setChats((await axios.get(`${API}/admin/chats`, { headers: await headers() })).data); }
    catch { toast.error("Could not load the chats"); setChats((c) => c ?? []); }
  }, [headers]);
  useEffect(() => { load(); }, [load]);
  if (!chats) return <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-[#F26A1B]" /></div>;
  return (
    <div data-testid="admin-chats">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#5F6368]" data-testid="admin-chats-count">{chats.length} {chats.length === 1 ? "conversation" : "conversations"} with the website AI chat, newest first. Call-back requests also appear under Enquiries.</p>
        <button data-testid="admin-chats-refresh" onClick={load} className="btn-ghost !px-4"><RefreshCw className="h-4 w-4" /> Refresh</button>
      </div>
      <ul className="mt-5 space-y-3">
        {chats.map((c) => <Chat key={c.session_id} c={c} />)}
        {!chats.length && <li data-testid="admin-chats-empty" className="py-12 text-center text-[#5F6368]">No chats yet.</li>}
      </ul>
    </div>
  );
};
