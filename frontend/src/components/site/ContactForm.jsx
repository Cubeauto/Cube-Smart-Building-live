import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitEnquiry } from "../../lib/api";

export const Field = ({ label, children }) => (
  <label className="block">
    <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">{label}</span>
    <div className="mt-2">{children}</div>
  </label>
);

const EMPTY = { name: "", email: "", phone: "", location: "" };

// Shared contact fields + submit; `extra` merges the section-specific payload.
export const ContactForm = ({ kind, extra = {}, dark = false, submitLabel, prefix, onDone, children, disabled }) => {
  const [v, setV] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const input = dark ? "field-dark" : "field-light";
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await submitEnquiry({ kind, ...v, ...extra });
      setDone(true);
      setV(EMPTY);
      toast.success("Thanks — we've received it and will be in touch shortly.");
      onDone?.();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div data-testid={`${prefix}-success`} className={`rounded-2xl border p-8 ${dark ? "border-[#D4FF00]/40 bg-[#D4FF00]/5" : "border-[#0A0A0C]/20 bg-[#D4FF00]/25"}`}>
        <p className="font-display text-2xl font-bold">Received. Talk soon.</p>
        <p className="mt-2 text-sm opacity-80">Our team will contact you within one business day. Need us sooner? Call 1300 991 272.</p>
        <button data-testid={`${prefix}-again`} onClick={() => setDone(false)} className="mt-5 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5" data-testid={`${prefix}-form`}>
      {children}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name"><input required minLength={2} value={v.name} onChange={set("name")} className={input} data-testid={`${prefix}-name-input`} /></Field>
        <Field label="Phone"><input required minLength={6} value={v.phone} onChange={set("phone")} className={input} data-testid={`${prefix}-phone-input`} /></Field>
        <Field label="Email"><input required type="email" value={v.email} onChange={set("email")} className={input} data-testid={`${prefix}-email-input`} /></Field>
        <Field label="Build location (suburb, state)"><input value={v.location} onChange={set("location")} className={input} data-testid={`${prefix}-location-input`} /></Field>
      </div>
      <button type="submit" disabled={busy || disabled} data-testid={`${prefix}-submit-button`} className={`${dark ? "btn-primary" : "btn-dark"} w-full justify-center disabled:opacity-50 sm:w-auto`}>
        {busy && <Loader2 className="h-4 w-4 animate-spin" />}{submitLabel}
      </button>
    </form>
  );
};
