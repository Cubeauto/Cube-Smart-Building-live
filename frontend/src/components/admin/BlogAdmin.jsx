import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Sparkles, Pencil, Trash2, Loader2, Plus, Eye, EyeOff, ExternalLink } from "lucide-react";
import { API } from "../../lib/api";
import { photoUrl } from "../../lib/portfolio";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";

const EMPTY = { title: "", excerpt: "", body: "", meta_title: "", meta_description: "", keywords: [], faq: [], cover: "" };
const errMsg = (e, fallback) => (typeof e?.response?.data?.detail === "string" ? e.response.data.detail : fallback);
const Field = ({ label, hint, children }) => (
  <label className="block text-sm font-medium text-[#111111]">{label}{hint && <span className="ml-2 font-normal text-[#5F6368]">{hint}</span>}<div className="mt-1.5">{children}</div></label>
);

const Editor = ({ initial, headers, onClose, onSaved }) => {
  const [f, setF] = useState(initial.data);
  const [keywords, setKeywords] = useState((initial.data.keywords ?? []).join(", "));
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const setFaq = (i, k, v) => setF((s) => ({ ...s, faq: s.faq.map((x, n) => (n === i ? { ...x, [k]: v } : x)) }));
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    const body = { ...f, keywords: keywords.split(",").map((k) => k.trim()).filter(Boolean), faq: f.faq.filter((x) => x.q.trim() && x.a.trim()) };
    try {
      const h = { headers: await headers() };
      if (initial.id) await axios.put(`${API}/admin/blog/${initial.id}`, body, h);
      else await axios.post(`${API}/admin/blog`, body, h);
      toast.success("Article saved");
      onSaved();
    } catch (err) { toast.error(errMsg(err, "Could not save. Check the title.")); } finally { setSaving(false); }
  };
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto bg-[#FAFAF8]" data-testid="blog-editor">
        <DialogHeader><DialogTitle className="font-display text-2xl">{initial.id ? "Edit article" : "Write an article"}</DialogTitle></DialogHeader>
        <form onSubmit={save} className="space-y-5">
          <Field label="Title"><input data-testid="blog-form-title" required minLength={4} maxLength={120} value={f.title} onChange={set("title")} className="field-dark" /></Field>
          <Field label="Short summary" hint="shown on the blog list"><textarea data-testid="blog-form-excerpt" rows={2} maxLength={300} value={f.excerpt} onChange={set("excerpt")} className="field-dark" /></Field>
          <Field label="Article" hint="start headings with ## and list items with -"><textarea data-testid="blog-form-body" rows={16} value={f.body} onChange={set("body")} className="field-dark font-mono text-sm" /></Field>
          <div className="rounded-2xl border border-[#EDEDED] bg-white p-4">
            <p className="text-sm font-medium">Common questions</p>
            <p className="text-xs text-[#5F6368]">Shown at the end of the article. Search and AI assistants often quote these.</p>
            {f.faq.map((x, i) => (
              <div key={i} className="mt-3 space-y-2">
                <input data-testid={`blog-form-faq-q-${i}`} placeholder="Question" maxLength={200} value={x.q} onChange={(e) => setFaq(i, "q", e.target.value)} className="field-dark" />
                <textarea data-testid={`blog-form-faq-a-${i}`} placeholder="Answer" rows={2} maxLength={800} value={x.a} onChange={(e) => setFaq(i, "a", e.target.value)} className="field-dark" />
              </div>
            ))}
            {f.faq.length < 8 && <button type="button" data-testid="blog-form-faq-add" onClick={() => setF((s) => ({ ...s, faq: [...s.faq, { q: "", a: "" }] }))} className="mt-3 text-sm font-semibold text-[#111111] underline decoration-[#F26A1B] underline-offset-4">Add a question</button>}
          </div>
          <div className="rounded-2xl border border-[#EDEDED] bg-white p-4">
            <p className="text-sm font-medium">Search settings</p>
            <div className="mt-3 space-y-4">
              <Field label="Search title" hint={`${f.meta_title.length}/60`}><input data-testid="blog-form-meta-title" maxLength={80} value={f.meta_title} onChange={set("meta_title")} className="field-dark" /></Field>
              <Field label="Search description" hint={`${f.meta_description.length}/160`}><textarea data-testid="blog-form-meta-description" rows={2} maxLength={200} value={f.meta_description} onChange={set("meta_description")} className="field-dark" /></Field>
              <Field label="Search phrases" hint="separate with commas"><input data-testid="blog-form-keywords" value={keywords} onChange={(e) => setKeywords(e.target.value)} className="field-dark" /></Field>
              <Field label="Cover image link"><input data-testid="blog-form-cover" maxLength={400} value={f.cover} onChange={set("cover")} className="field-dark" /></Field>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost" data-testid="blog-form-cancel">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60" data-testid="blog-form-save">{saving && <Loader2 className="h-4 w-4 animate-spin" />} Save article</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const Row = ({ p, onEdit, onToggle, onRemove }) => {
  const live = p.status === "published";
  return (
    <li data-testid={`admin-post-${p.id}`} className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#EDEDED] bg-white p-3 sm:p-4">
      <img src={photoUrl(p.cover)} alt="" className="h-16 w-20 shrink-0 rounded-lg bg-[#EDEDED] object-cover" />
      <div className="min-w-0 flex-1 basis-56">
        <p className="font-display text-lg font-bold leading-tight">{p.title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#5F6368]">
          <span data-testid={`admin-post-status-${p.id}`} className={`rounded-full px-2 py-0.5 ${live ? "bg-[#F26A1B]/10 text-[#B84A0B]" : "bg-[#EDEDED]"}`}>{live ? "Live on site" : "Draft, waiting for approval"}</span>
          <span>{p.source === "ai" ? "Written by AI" : "Written by you"}</span>
          <span>{new Date(p.created_at).toLocaleDateString("en-AU")}</span>
          {(live || p.views > 0) && <span data-testid={`admin-post-views-${p.id}`} className="font-semibold text-[#111111]">Opened by {p.views} visitor{p.views === 1 ? "" : "s"}</span>}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {live && <a href={`/blog/${p.id}`} target="_blank" rel="noopener noreferrer" data-testid={`admin-post-view-${p.id}`} className="btn-ghost !px-3" aria-label="View on site"><ExternalLink className="h-4 w-4" /></a>}
        <button data-testid={`admin-post-edit-${p.id}`} onClick={() => onEdit(p)} className="btn-ghost !px-3"><Pencil className="h-4 w-4" /> Read / edit</button>
        <button data-testid={`admin-post-toggle-${p.id}`} onClick={() => onToggle(p)} className={live ? "btn-ghost !px-3" : "btn-primary !px-4"}>{live ? <><EyeOff className="h-4 w-4" /> Hide</> : <><Eye className="h-4 w-4" /> Publish</>}</button>
        <button data-testid={`admin-post-remove-${p.id}`} onClick={() => onRemove(p)} className="btn-ghost !px-3" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
      </div>
    </li>
  );
};

export const BlogAdmin = ({ headers }) => {
  const [data, setData] = useState(null);
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [topic, setTopic] = useState("");
  const load = useCallback(async () => {
    try {
      const r = await axios.get(`${API}/admin/blog`, { headers: await headers() });
      setData(r.data);
    } catch { toast.error("Could not load the blog"); setData((d) => d ?? { posts: [], settings: {} }); }
  }, [headers]);
  useEffect(() => { load(); }, [load]);
  const writing = Boolean(data?.settings?.generating);
  useEffect(() => {
    if (!writing) return undefined;
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [writing, load]);

  const call = async (fn, ok, fail) => {
    try { await fn({ headers: await headers() }); if (ok) toast.success(ok); await load(); } catch (e) { toast.error(errMsg(e, fail)); }
  };
  const generate = () => call((h) => axios.post(`${API}/admin/blog/generate`, { topic }, h), "Writing a draft. This takes about a minute.", "Could not start writing").then(() => setTopic(""));
  const toggleAuto = () => call((h) => axios.put(`${API}/admin/blog/settings`, { auto_enabled: !data.settings.auto_enabled }, h), null, "Could not change the setting");
  const togglePublish = () => call((h) => axios.put(`${API}/admin/blog/settings`, { auto_publish: !data.settings.auto_publish }, h), data.settings.auto_publish ? "Auto-publish turned off" : "Auto-publish turned on", "Could not change the setting");
  const toggle = (p) => call((h) => axios.post(`${API}/admin/blog/${p.id}/${p.status === "published" ? "unpublish" : "publish"}`, {}, h), p.status === "published" ? "Article hidden" : "Article is now live", "Could not update the article");
  const remove = () => call((h) => axios.delete(`${API}/admin/blog/${removing.id}`, h), "Article removed", "Could not remove the article").finally(() => setRemoving(null));

  if (!data) return <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-[#F26A1B]" /></div>;
  const { posts, settings } = data;
  const drafts = posts.filter((p) => p.status !== "published").length;
  return (
    <div data-testid="admin-blog">
      <div className="rounded-2xl border border-[#EDEDED] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-display text-xl font-bold">Weekly AI drafts</p>
            <p className="mt-1 text-sm text-[#5F6368]">Every Monday at 9 am Sydney time a new article is written and saved here. You get an email each time.</p>
          </div>
          <label className="flex items-center gap-3 text-sm font-medium">
            <input data-testid="blog-auto-toggle" type="checkbox" checked={Boolean(settings.auto_enabled)} onChange={toggleAuto} className="h-5 w-5 accent-[#F26A1B]" />
            {settings.auto_enabled ? "Weekly articles are on" : "Weekly articles are paused"}
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4 border-t border-[#EDEDED] pt-4">
          <p className="max-w-xl text-sm text-[#5F6368]">{settings.auto_publish
            ? "Auto-publish is on: each Monday's article goes live on the website without waiting for you. You get an email when it is published and can edit or hide it here."
            : "Auto-publish is off: nothing goes live until you press Publish."}</p>
          <label className="flex items-center gap-3 text-sm font-medium">
            <input data-testid="blog-auto-publish-toggle" type="checkbox" checked={Boolean(settings.auto_publish)} onChange={togglePublish} className="h-5 w-5 accent-[#F26A1B]" />
            Publish weekly articles automatically
          </label>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <input data-testid="blog-topic-input" value={topic} maxLength={200} onChange={(e) => setTopic(e.target.value)} placeholder="Topic (optional), e.g. solar batteries for Queensland homes" className="field-dark min-w-0 flex-1 basis-72" />
          <button data-testid="blog-generate-button" onClick={generate} disabled={writing} className="btn-primary disabled:opacity-60">{writing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {writing ? "Writing…" : "Write a draft now"}</button>
          <button data-testid="blog-add-button" onClick={() => setEditing({ id: null, data: EMPTY })} className="btn-ghost"><Plus className="h-4 w-4" /> Write my own</button>
        </div>
        {settings.last_error && !writing && <p data-testid="blog-error" className="mt-3 text-sm text-red-700">{settings.last_error}</p>}
      </div>
      <p className="mt-8 text-sm text-[#5F6368]" data-testid="blog-counts">{posts.length} articles · {drafts} waiting for approval</p>
      <ul className="mt-4 space-y-3">
        {posts.map((p) => <Row key={p.id} p={p} onToggle={toggle} onRemove={setRemoving} onEdit={(x) => setEditing({ id: x.id, data: { ...EMPTY, ...x } })} />)}
        {!posts.length && <li data-testid="blog-admin-empty" className="py-12 text-center text-[#5F6368]">No articles yet. Press "Write a draft now" to create the first one.</li>}
      </ul>
      {editing && <Editor initial={editing} headers={headers} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
      <AlertDialog open={Boolean(removing)} onOpenChange={(o) => !o && setRemoving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove "{removing?.title}"?</AlertDialogTitle>
            <AlertDialogDescription>It will no longer show on the website or in this list.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="blog-remove-cancel">Cancel</AlertDialogCancel>
            <AlertDialogAction data-testid="blog-remove-confirm" onClick={remove}>Remove</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
