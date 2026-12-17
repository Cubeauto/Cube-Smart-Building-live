import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import axios from "axios";
import { Show, UserButton, useAuth, SignOutButton } from "@clerk/react";
import { Download, RefreshCw, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { API } from "../lib/api";
import { Logo } from "../components/site/Logo";

const STATUSES = ["new", "contacted", "quoted", "won", "closed"];
const KINDS = [["", "All"], ["build", "Package builds"], ["quote", "Quotes"], ["booking", "Bookings"]];
const KIND_LABEL = { build: "Package", quote: "Quote", booking: "Booking" };
const COLS = ["created_at", "kind", "status", "name", "email", "phone", "location", "home_model", "automation", "addons", "preferred_date", "preferred_time", "contact_method", "message"];

const toCsv = (rows) => {
  const esc = (v) => `"${String(Array.isArray(v) ? v.join("; ") : v ?? "").replace(/"/g, '""')}"`;
  return [COLS.join(","), ...rows.map((r) => COLS.map((c) => esc(r[c])).join(","))].join("\n");
};

const Detail = ({ e }) => (
  <div className="grid gap-x-8 gap-y-2 text-sm text-[#5C554C] sm:grid-cols-2">
    {[["Email", e.email], ["Phone", e.phone], ["Location", e.location], ["Home", e.home_model], ["Automation", e.automation],
      ["Add-ons", (e.addons ?? []).join(", ")], ["Preferred", [e.preferred_date, e.preferred_time, e.contact_method].filter(Boolean).join(" · ")], ["Message", e.message]]
      .filter(([, v]) => v).map(([k, v]) => <p key={k}><span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E665C]">{k}: </span>{v}</p>)}
  </div>
);

const Row = ({ e, onStatus }) => (
  <li data-testid={`admin-enquiry-${e.id}`} className="rounded-2xl border border-[#2B2620]/10 bg-white p-5 sm:p-6">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#B0602A]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A5220]">{KIND_LABEL[e.kind]}</span>
          <span className="font-mono text-xs text-[#6E665C]">{new Date(e.created_at).toLocaleString("en-AU")}</span>
        </div>
        <p className="font-display mt-3 text-xl font-bold text-[#2B2620]">{e.name}</p>
      </div>
      <select data-testid="admin-enquiry-row-status-select" value={e.status} onChange={(ev) => onStatus(e.id, ev.target.value)} className="field-dark w-auto capitalize">
        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
    </div>
    <div className="mt-4"><Detail e={e} /></div>
  </li>
);

const Dashboard = () => {
  const { getToken } = useAuth();
  const [state, setState] = useState({ loading: true, admin: false, items: [] });
  const [kind, setKind] = useState("");
  const [status, setStatus] = useState("");

  const headers = useCallback(async () => ({ Authorization: `Bearer ${await getToken()}` }), [getToken]);

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));
    try {
      const h = await headers();
      const me = await axios.get(`${API}/me`, { headers: h });
      if (!me.data?.is_admin) return setState({ loading: false, admin: false, items: [] });
      const res = await axios.get(`${API}/admin/enquiries`, { headers: h });
      setState({ loading: false, admin: true, items: Array.isArray(res.data) ? res.data : [] });
    } catch {
      setState({ loading: false, admin: false, items: [], error: true });
    }
  }, [headers]);

  useEffect(() => { load(); }, [load]);

  const onStatus = async (id, s) => {
    try {
      await axios.patch(`${API}/admin/enquiries/${id}`, { status: s }, { headers: await headers() });
      setState((st) => ({ ...st, items: st.items.map((i) => (i.id === id ? { ...i, status: s } : i)) }));
      toast.success(`Marked as ${s}`);
    } catch { toast.error("Could not update status"); }
  };

  const shown = useMemo(() => state.items.filter((i) => (!kind || i.kind === kind) && (!status || i.status === status)), [state.items, kind, status]);
  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(shown)], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "cube-enquiries.csv" }).click();
    URL.revokeObjectURL(url);
  };

  if (state.loading) return <div className="flex justify-center py-32"><Loader2 className="h-6 w-6 animate-spin text-[#9A5220]" /></div>;
  if (!state.admin) return (
    <div data-testid="admin-no-access" className="mx-auto max-w-lg py-24 text-center">
      <p className="font-display text-3xl font-bold text-[#2B2620]">No admin access</p>
      <p className="mt-3 text-[#5C554C]">This account isn't on the admin list. Sign in with the business admin email.</p>
      <SignOutButton><button data-testid="admin-sign-out" className="btn-primary mt-8">Sign out</button></SignOutButton>
    </div>
  );

  const count = (k) => state.items.filter((i) => i.kind === k).length;
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[["Total", state.items.length], ["New", state.items.filter((i) => i.status === "new").length], ["Packages", count("build")], ["Bookings", count("booking")]].map(([l, v]) => (
          <div key={l} data-testid={`admin-stat-${l.toLowerCase()}`} className="rounded-2xl border border-[#2B2620]/10 bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E665C]">{l}</p>
            <p className="font-display mt-2 text-3xl font-bold text-[#2B2620]">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {KINDS.map(([id, l]) => (
          <button key={id || "all"} data-testid={`admin-kind-${id || "all"}`} onClick={() => setKind(id)}
            className={`rounded-full border px-4 py-2 text-sm ${kind === id ? "border-[#B0602A] bg-[#B0602A]/10 text-[#2B2620]" : "border-[#2B2620]/15 text-[#5C554C]"}`}>{l}</button>
        ))}
        <select data-testid="admin-status-filter" value={status} onChange={(e) => setStatus(e.target.value)} className="field-dark w-auto capitalize">
          <option value="">Any status</option>{STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <div className="ml-auto flex gap-2">
          <button data-testid="admin-refresh-button" onClick={load} className="btn-ghost !px-4"><RefreshCw className="h-4 w-4" /></button>
          <button data-testid="admin-export-csv-button" onClick={exportCsv} className="btn-ghost"><Download className="h-4 w-4" /> CSV</button>
        </div>
      </div>
      <ul className="mt-6 space-y-3">
        {shown.length ? shown.map((e) => <Row key={e.id} e={e} onStatus={onStatus} />) : <li data-testid="admin-empty" className="py-16 text-center text-[#6E665C]">No enquiries yet.</li>}
      </ul>
    </div>
  );
};

export default function AdminPage() {
  return (
    <main data-testid="admin-page" className="min-h-screen bg-[#FAF7F2] text-[#2B2620]">
      <header className="border-b border-[#2B2620]/10">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link to="/" data-testid="admin-home-link"><Logo /></Link>
          <Show when="signed-in"><UserButton /></Show>
        </div>
      </header>
      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9A5220]">Admin</p>
        <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Enquiries</h1>
        <div className="mt-10">
          <Show when="signed-in"><Dashboard /></Show>
          <Show when="signed-out"><Navigate to="/sign-in" replace /></Show>
        </div>
      </section>
    </main>
  );
}
