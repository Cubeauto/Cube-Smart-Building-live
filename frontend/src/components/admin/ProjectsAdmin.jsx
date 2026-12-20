import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Loader2, Upload, X, Star, Home as HomeIcon, EyeOff, Quote } from "lucide-react";
import { API } from "../../lib/api";
import { CATEGORIES, photoUrl } from "../../lib/portfolio";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";

const EMPTY = { title: "", category: CATEGORIES[0], location: "", summary: "", systems: [], photos: [], before_photo: "", after_photo: "", review: { quote: "", name: "" }, homepage: false, published: true, order: 100 };
const errMsg = (e, fallback) => (typeof e?.response?.data?.detail === "string" ? e.response.data.detail : fallback);

// Shrinks big photos in the browser so uploads stay fast.
const compress = (file) => new Promise((resolve) => {
  if (file.size < 1.5 * 1024 * 1024) { resolve(file); return; }
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 2200 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: img.width * scale, height: img.height * scale });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    c.toBlob((b) => resolve(b ? new File([b], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file), "image/jpeg", 0.85);
  };
  img.onerror = () => resolve(file);
  img.src = URL.createObjectURL(file);
});

const Field = ({ label, children }) => (
  <label className="block text-sm font-medium text-[#111111]">{label}<div className="mt-1.5">{children}</div></label>
);

const uploadOne = async (f, headers) => {
  if (!/\.(jpe?g|png|webp)$/i.test(f.name)) throw new Error(`${f.name}: use JPG, PNG or WebP`);
  const fd = new FormData();
  fd.append("file", await compress(f));
  try {
    const r = await axios.post(`${API}/admin/uploads`, fd, { headers: await headers() });
    return r.data.url;
  } catch (e) { throw new Error(errMsg(e, `${f.name} could not be uploaded`)); }
};

const SinglePhoto = ({ label, value, onChange, headers, testid }) => {
  const [busy, setBusy] = useState(false);
  const pick = async (f) => {
    setBusy(true);
    try { onChange(await uploadOne(f, headers)); } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };
  return (
    <div>
      <p className="text-xs font-medium text-[#5F6368]">{label}</p>
      {value ? (
        <div className="relative mt-1 h-24 w-32 overflow-hidden rounded-xl border border-[#EDEDED]">
          <img src={photoUrl(value)} alt="" className="h-full w-full object-cover" />
          <button type="button" data-testid={`${testid}-remove`} onClick={() => onChange("")} className="absolute bottom-1 right-1 rounded bg-white/90 p-1" title="Remove"><X className="h-3.5 w-3.5" /></button>
        </div>
      ) : (
        <label className={`mt-1 flex h-24 w-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#111111]/20 text-xs text-[#5F6368] hover:border-[#F26A1B] ${busy ? "pointer-events-none opacity-60" : ""}`}>
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}{busy ? "Uploading…" : "Add photo"}
          <input data-testid={`${testid}-input`} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { if (e.target.files[0]) pick(e.target.files[0]); e.target.value = ""; }} />
        </label>
      )}
    </div>
  );
};

const Photos = ({ photos, setPhotos, headers }) => {
  const [busy, setBusy] = useState(false);
  const upload = async (files) => {
    setBusy(true);
    const added = [];
    for (const f of files) {
      try { added.push(await uploadOne(f, headers)); } catch (e) { toast.error(e.message); }
    }
    setPhotos((p) => [...p, ...added]);
    setBusy(false);
  };
  return (
    <div>
      <div className="flex flex-wrap gap-3" data-testid="project-form-photos">
        {photos.map((src, i) => (
          <div key={src} className="relative h-24 w-32 overflow-hidden rounded-xl border border-[#EDEDED]">
            <img src={photoUrl(src)} alt="" className="h-full w-full object-cover" />
            {i === 0 && <span className="absolute left-1 top-1 rounded bg-[#F26A1B] px-1.5 text-[11px] font-semibold text-[#111111]">Cover</span>}
            <div className="absolute bottom-1 right-1 flex gap-1">
              {i > 0 && <button type="button" data-testid={`project-photo-cover-${i}`} title="Make cover" onClick={() => setPhotos((p) => [p[i], ...p.filter((_, n) => n !== i)])} className="rounded bg-white/90 p-1"><Star className="h-3.5 w-3.5" /></button>}
              <button type="button" data-testid={`project-photo-remove-${i}`} title="Remove" onClick={() => setPhotos((p) => p.filter((_, n) => n !== i))} className="rounded bg-white/90 p-1"><X className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
        <label className={`flex h-24 w-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#111111]/20 text-xs text-[#5F6368] hover:border-[#F26A1B] ${busy ? "pointer-events-none opacity-60" : ""}`}>
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}{busy ? "Uploading…" : "Add photos"}
          <input data-testid="project-form-photo-input" type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" onChange={(e) => { upload([...e.target.files]); e.target.value = ""; }} />
        </label>
      </div>
      <p className="mt-2 text-xs text-[#5F6368]">The first photo is the cover. Up to 8 MB each.</p>
    </div>
  );
};

const Editor = ({ initial, onClose, onSaved, headers }) => {
  const [f, setF] = useState(initial.data);
  const [systems, setSystems] = useState((initial.data.systems ?? []).join("\n"));
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const setPhotos = (fn) => setF((s) => ({ ...s, photos: typeof fn === "function" ? fn(s.photos) : fn }));
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    const body = { ...f, order: Number(f.order) || 100, systems: systems.split("\n").map((s) => s.trim()).filter(Boolean) };
    try {
      const h = { headers: await headers() };
      if (initial.id) await axios.put(`${API}/admin/projects/${initial.id}`, body, h);
      else await axios.post(`${API}/admin/projects`, body, h);
      toast.success("Project saved");
      onSaved();
    } catch (err) { toast.error(errMsg(err, "Could not save. Check the title and category.")); } finally { setSaving(false); }
  };
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto bg-[#FAFAF8]" data-testid="project-editor">
        <DialogHeader><DialogTitle className="font-display text-2xl">{initial.id ? "Edit project" : "Add project"}</DialogTitle></DialogHeader>
        <form onSubmit={save} className="space-y-5">
          <Field label="Title"><input data-testid="project-form-title" required minLength={2} value={f.title} onChange={set("title")} className="field-dark" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Category">
              <input data-testid="project-form-category" required list="project-cats" value={f.category} onChange={set("category")} className="field-dark" />
              <datalist id="project-cats">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
            </Field>
            <Field label="Location (optional)"><input data-testid="project-form-location" value={f.location} onChange={set("location")} className="field-dark" /></Field>
          </div>
          <Field label="About the project"><textarea data-testid="project-form-summary" rows={4} value={f.summary} onChange={set("summary")} className="field-dark" /></Field>
          <Field label="Systems installed (one per line)"><textarea data-testid="project-form-systems" rows={4} value={systems} onChange={(e) => setSystems(e.target.value)} className="field-dark" /></Field>
          <Field label="Photos"><Photos photos={f.photos} setPhotos={setPhotos} headers={headers} /></Field>
          <div className="rounded-2xl border border-[#EDEDED] bg-white p-4">
            <p className="text-sm font-medium">Before and after (optional)</p>
            <p className="text-xs text-[#5F6368]">Add both to show a drag slider on the project page. Best taken from the same spot.</p>
            <div className="mt-3 flex gap-4">
              <SinglePhoto label="Before" testid="project-form-before" value={f.before_photo} headers={headers} onChange={(u) => setF((s) => ({ ...s, before_photo: u }))} />
              <SinglePhoto label="After" testid="project-form-after" value={f.after_photo} headers={headers} onChange={(u) => setF((s) => ({ ...s, after_photo: u }))} />
            </div>
          </div>
          <div className="rounded-2xl border border-[#EDEDED] bg-white p-4">
            <p className="text-sm font-medium">Customer review (optional, real quotes only)</p>
            <textarea data-testid="project-form-review-quote" rows={3} placeholder="What the customer said" value={f.review.quote} onChange={(e) => setF((s) => ({ ...s, review: { ...s.review, quote: e.target.value } }))} className="field-dark mt-2" />
            <input data-testid="project-form-review-name" placeholder="Customer name, e.g. Sarah, Brisbane" value={f.review.name} onChange={(e) => setF((s) => ({ ...s, review: { ...s.review, name: e.target.value } }))} className="field-dark mt-2" />
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <label className="flex items-center gap-2"><input data-testid="project-form-homepage" type="checkbox" checked={f.homepage} onChange={set("homepage")} className="h-4 w-4 accent-[#F26A1B]" /> Show on home page (max 3)</label>
            <label className="flex items-center gap-2"><input data-testid="project-form-published" type="checkbox" checked={f.published} onChange={set("published")} className="h-4 w-4 accent-[#F26A1B]" /> Visible on the site</label>
            <label className="flex items-center gap-2">Order <input data-testid="project-form-order" type="number" value={f.order} onChange={set("order")} className="field-dark w-20" /></label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost" data-testid="project-form-cancel">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60" data-testid="project-form-save">{saving && <Loader2 className="h-4 w-4 animate-spin" />} Save project</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const ReviewEditor = ({ p, onClose, onSaved, headers }) => {
  const [r, setR] = useState({ quote: p.review?.quote ?? "", name: p.review?.name ?? "" });
  const [saving, setSaving] = useState(false);
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`${API}/admin/projects/${p.id}`, { ...EMPTY, ...p, review: { quote: r.quote.trim(), name: r.name.trim() } }, { headers: await headers() });
      toast.success(r.quote.trim() ? "Review saved" : "Review removed");
      onSaved();
    } catch (err) { toast.error(errMsg(err, "Could not save the review")); } finally { setSaving(false); }
  };
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg bg-[#FAFAF8]" data-testid="review-editor">
        <DialogHeader><DialogTitle className="font-display text-2xl">Review for {p.title}</DialogTitle></DialogHeader>
        <form onSubmit={save} className="space-y-4">
          <p className="text-sm text-[#5F6368]">Paste the customer's own words. It shows on the project card and project page. Only use quotes the customer has agreed to share.</p>
          <textarea data-testid="review-editor-quote" rows={5} maxLength={600} autoFocus placeholder="What the customer said" value={r.quote} onChange={(e) => setR((s) => ({ ...s, quote: e.target.value }))} className="field-dark" />
          <p className="text-right text-xs text-[#5F6368]" data-testid="review-editor-count">{r.quote.length} / 600</p>
          <input data-testid="review-editor-name" maxLength={80} placeholder="Customer name, e.g. Sarah, Brisbane" value={r.name} onChange={(e) => setR((s) => ({ ...s, name: e.target.value }))} className="field-dark" />
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost" data-testid="review-editor-cancel">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60" data-testid="review-editor-save">{saving && <Loader2 className="h-4 w-4 animate-spin" />} Save review</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const Row = ({ p, onEdit, onRemove, onReview }) => (
  <li data-testid={`admin-project-${p.id}`} className="flex items-center gap-4 rounded-2xl border border-[#EDEDED] bg-white p-3 sm:p-4">
    <img src={photoUrl(p.photos?.[0])} alt="" className="h-16 w-20 shrink-0 rounded-lg bg-[#EDEDED] object-cover" />
    <div className="min-w-0 flex-1">
      <p className="truncate font-display text-lg font-bold">{p.title}</p>
      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#5F6368]">
        <span>{p.category}</span>
        {p.homepage && <span className="inline-flex items-center gap-1 rounded-full bg-[#F26A1B]/10 px-2 py-0.5 text-[#B84A0B]"><HomeIcon className="h-3 w-3" /> Home page</span>}
        {!p.published && <span className="inline-flex items-center gap-1 rounded-full bg-[#EDEDED] px-2 py-0.5"><EyeOff className="h-3 w-3" /> Hidden</span>}
        {p.review?.quote && <span className="rounded-full bg-[#EDEDED] px-2 py-0.5">Review</span>}
        <span>{p.photos?.length ?? 0} photo(s)</span>
      </div>
    </div>
    <button data-testid={`admin-project-review-${p.id}`} onClick={() => onReview(p)} className="btn-ghost !px-3" aria-label="Customer review" title={p.review?.quote ? "Edit review" : "Add review"}><Quote className="h-4 w-4" /><span className="hidden sm:inline">{p.review?.quote ? "Edit review" : "Add review"}</span></button>
    <button data-testid={`admin-project-edit-${p.id}`} onClick={() => onEdit(p)} className="btn-ghost !px-3" aria-label="Edit"><Pencil className="h-4 w-4" /></button>
    <button data-testid={`admin-project-remove-${p.id}`} onClick={() => onRemove(p)} className="btn-ghost !px-3" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
  </li>
);

export const ProjectsAdmin = ({ headers }) => {
  const [items, setItems] = useState(null);
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [reviewing, setReviewing] = useState(null);
  const load = useCallback(async () => {
    try {
      const r = await axios.get(`${API}/admin/projects`, { headers: await headers() });
      setItems(Array.isArray(r.data) ? r.data : []);
    } catch { toast.error("Could not load projects"); setItems([]); }
  }, [headers]);
  useEffect(() => { load(); }, [load]);
  const remove = async () => {
    try {
      await axios.delete(`${API}/admin/projects/${removing.id}`, { headers: await headers() });
      toast.success("Project removed");
      load();
    } catch { toast.error("Could not remove project"); } finally { setRemoving(null); }
  };
  if (!items) return <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-[#F26A1B]" /></div>;
  return (
    <div data-testid="admin-projects">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#5F6368]">{items.length} projects · {items.filter((p) => p.homepage).length} of 3 on the home page</p>
        <button data-testid="admin-project-add" onClick={() => setEditing({ id: null, data: EMPTY })} className="btn-primary"><Plus className="h-4 w-4" /> Add project</button>
      </div>
      <ul className="mt-6 space-y-3">{items.map((p) => <Row key={p.id} p={p} onEdit={(x) => setEditing({ id: x.id, data: { ...EMPTY, ...x, review: { ...EMPTY.review, ...x.review } } })} onRemove={setRemoving} onReview={setReviewing} />)}</ul>
      {reviewing && <ReviewEditor p={reviewing} headers={headers} onClose={() => setReviewing(null)} onSaved={() => { setReviewing(null); load(); }} />}
      {editing && <Editor initial={editing} headers={headers} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
      <AlertDialog open={Boolean(removing)} onOpenChange={(o) => !o && setRemoving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove "{removing?.title}"?</AlertDialogTitle>
            <AlertDialogDescription>It will no longer show on the website.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="admin-project-remove-cancel">Cancel</AlertDialogCancel>
            <AlertDialogAction data-testid="admin-project-remove-confirm" onClick={remove}>Remove</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
