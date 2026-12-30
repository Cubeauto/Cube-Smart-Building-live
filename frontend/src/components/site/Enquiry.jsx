import { useState } from "react";
import { Loader2, Phone, Mail, Clock, X } from "lucide-react";
import { toast } from "sonner";
import { CONTACT, TIMES } from "../../lib/content";
import { submitEnquiry, PHONE_RULE } from "../../lib/api";
import { Socials } from "./Socials";
import { Reveal, Eyebrow } from "./Reveal";

const TYPES = [["new", "New modular home"], ["upgrade", "Upgrade my existing home"], ["builder", "Builder / developer project"]];
const EMPTY = { name: "", phone: "", email: "", location: "", message: "", date: "", time: "" };
const today = () => new Date().toLocaleDateString("en-CA"); // local date as YYYY-MM-DD
const isWeekend = (date) => [0, 6].includes(new Date(`${date}T12:00:00`).getDay());

const Field = ({ label, children }) => (
  <label className="block"><span className="text-sm font-medium text-[#111111]">{label}</span><div className="mt-1.5">{children}</div></label>
);

const Pills = ({ options, value, onChange, prefix }) => (
  <div className="flex flex-wrap gap-2">
    {options.map(([id, label]) => (
      <button key={id} type="button" data-testid={`${prefix}-${id}`} onClick={() => onChange(id)}
        className={`border px-4 py-2.5 text-sm transition-colors ${value === id ? "border-[#F26A1B] bg-[#F26A1B]/15 text-[#111111]" : "border-[#DADADA] bg-white text-[#5F6368] hover:border-[#111111]/40"}`}>{label}</button>
    ))}
  </div>
);

const PackageNote = ({ pkg, include, setInclude }) => (
  <label className="flex items-start gap-3 border border-[#EDEDED] bg-[#FAFAF8] p-4 text-sm">
    <input type="checkbox" checked={include} onChange={(e) => setInclude(e.target.checked)} data-testid="enquiry-include-package" className="mt-0.5 h-4 w-4 accent-[#F26A1B]" />
    <span><span className="font-medium">Include my package:</span> <span className="text-[#5F6368]">{[pkg.home, pkg.facade && `${pkg.facade} facade`, pkg.automation, ...pkg.addons].filter(Boolean).join(" · ")}</span></span>
  </label>
);

export const Enquiry = ({ type, setType, pkg, project = "", clearProject }) => {
  const [v, setV] = useState(EMPTY);
  const [reach, setReach] = useState("call");
  const [include, setInclude] = useState(true);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const withPkg = pkg.touched && include;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await submitEnquiry({
        kind: reach === "consult" ? "booking" : withPkg ? "build" : "quote",
        project_type: TYPES.find((t) => t[0] === type)?.[1] ?? "",
        name: v.name, phone: v.phone, email: v.email, location: v.location, message: v.message,
        contact_method: reach === "consult" ? "Consultation" : "Call me back",
        preferred_date: reach === "consult" ? v.date : "", preferred_time: reach === "consult" ? v.time : "",
        home_model: withPkg ? pkg.home : "", facade: withPkg ? pkg.facade : "", storeys: withPkg ? pkg.storeys : "", automation: withPkg ? pkg.automation : "", addons: withPkg ? pkg.addons : [],
        source_project: project.slice(0, 100),
      });
      setDone(true);
      setV(EMPTY);
      toast.success("Thanks — we've received your enquiry.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="consult" data-testid="consult-section" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-24 text-[#111111] lg:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow light>Contact</Eyebrow>
          <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">Tell us about your project.</h2>
          <p className="mt-6 text-lg text-[#5F6368]">One short form for quotes, consultations and upgrades. We reply within one business day.</p>
          <ul className="mt-8 flex flex-col items-center gap-x-10 gap-y-4 md:flex-row md:justify-center">
            <li><a href={CONTACT.phoneHref} data-testid="consult-phone-link" className="font-display flex items-center gap-3 text-xl font-bold hover:text-[#F26A1B]"><Phone className="h-5 w-5 text-[#F26A1B]" />{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} data-testid="consult-email-link" className="flex items-center gap-3 text-base hover:text-[#F26A1B]"><Mail className="h-5 w-5 text-[#F26A1B]" />{CONTACT.email}</a></li>
            <li className="flex items-center gap-3 text-base"><Clock className="h-5 w-5 text-[#F26A1B]" />{CONTACT.hours}</li>
          </ul>
          <Socials prefix="consult" className="mt-6 justify-center" />
        </Reveal>
        <div className="mt-12 border border-[#EDEDED] bg-white p-6 sm:p-10">
          {done ? (
            <div data-testid="enquiry-success">
              <p className="font-display text-2xl font-bold">Received. Talk soon.</p>
              <p className="mt-2 text-[#5F6368]">We've emailed you a copy. Need us sooner? Call {CONTACT.phone}.</p>
              <button data-testid="enquiry-again" onClick={() => setDone(false)} className="btn-primary mt-6">Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6" data-testid="enquiry-form">
              {project && (
                <div data-testid="enquiry-project-note" className="flex items-center justify-between gap-3 border border-[#F26A1B]/40 bg-[#F26A1B]/5 px-4 py-3 text-sm">
                  <span><span className="font-medium">Enquiring about:</span> {project}</span>
                  <button type="button" data-testid="enquiry-project-clear" onClick={clearProject} aria-label="Remove project" className="text-[#5F6368] hover:text-[#111111]"><X className="h-4 w-4" /></button>
                </div>
              )}
              <Field label="I'm looking for"><Pills options={TYPES} value={type} onChange={setType} prefix="enquiry-type" /></Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name"><input required minLength={2} value={v.name} onChange={set("name")} className="field-light" data-testid="enquiry-name-input" /></Field>
                <Field label="Phone"><input required {...PHONE_RULE} autoComplete="tel" value={v.phone} onChange={set("phone")} className="field-light" data-testid="enquiry-phone-input" /></Field>
                <Field label="Email"><input required type="email" value={v.email} onChange={set("email")} className="field-light" data-testid="enquiry-email-input" /></Field>
                <Field label="Suburb & state"><input value={v.location} onChange={set("location")} className="field-light" data-testid="enquiry-location-input" /></Field>
              </div>
              <Field label="How should we reach you?"><Pills options={[["call", "Call me back"], ["consult", "Book a consultation"]]} value={reach} onChange={setReach} prefix="enquiry-reach" /></Field>
              {reach === "consult" && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Preferred date"><input type="date" required min={today()} value={v.date} onChange={(e) => { e.target.setCustomValidity(isWeekend(e.target.value) ? "We take consultations Monday to Friday. Please pick a weekday." : ""); set("date")(e); }} className="field-light" data-testid="enquiry-date-input" /></Field>
                  <Field label="Preferred time">
                    <select required value={v.time} onChange={set("time")} className="field-light" data-testid="enquiry-time-select"><option value="">Select</option>{TIMES.map((t) => <option key={t}>{t}</option>)}</select>
                  </Field>
                </div>
              )}
              <Field label="Anything else? (optional)"><textarea rows={3} maxLength={3000} value={v.message} onChange={set("message")} className="field-light" data-testid="enquiry-message-input" /></Field>
              {pkg.touched && <PackageNote pkg={pkg} include={include} setInclude={setInclude} />}
              <button type="submit" disabled={busy} data-testid="enquiry-submit-button" className="btn-primary w-full justify-center disabled:opacity-60 sm:w-auto">
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}Send enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
