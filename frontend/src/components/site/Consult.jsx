import { useState } from "react";
import { Phone, Mail, Clock } from "lucide-react";
import { CONTACT, HOMES, TIMES } from "../../lib/content";
import { Reveal, Eyebrow } from "./Reveal";
import { ContactForm, Field } from "./ContactForm";

const today = () => new Date().toISOString().slice(0, 10);
const METHODS = ["Phone call", "Video call", "On-site visit"];

const BookingFields = ({ b, setB }) => (
  <div className="grid gap-5 sm:grid-cols-3">
    <Field label="Preferred date"><input type="date" required min={today()} value={b.date} onChange={(e) => setB({ ...b, date: e.target.value })} className="field-light" data-testid="booking-form-date-picker" /></Field>
    <Field label="Preferred time">
      <select required value={b.time} onChange={(e) => setB({ ...b, time: e.target.value })} className="field-light" data-testid="booking-form-time-select">
        <option value="">Select</option>{TIMES.map((t) => <option key={t}>{t}</option>)}
      </select>
    </Field>
    <Field label="Meeting type">
      <select value={b.method} onChange={(e) => setB({ ...b, method: e.target.value })} className="field-light" data-testid="booking-form-method-select">
        {METHODS.map((m) => <option key={m}>{m}</option>)}
      </select>
    </Field>
  </div>
);

const QuoteFields = ({ q, setQ }) => (
  <div className="grid gap-5">
    <Field label="Home you're interested in">
      <select value={q.home} onChange={(e) => setQ({ ...q, home: e.target.value })} className="field-light" data-testid="quote-form-home-select">
        <option value="">Not sure yet</option>{HOMES.map((h) => <option key={h.id}>{h.name}</option>)}
      </select>
    </Field>
    <Field label="Tell us about your project"><textarea rows={4} maxLength={3000} value={q.message} onChange={(e) => setQ({ ...q, message: e.target.value })} className="field-light" data-testid="quote-form-message-input" /></Field>
  </div>
);

export const Consult = () => {
  const [tab, setTab] = useState("booking");
  const [b, setB] = useState({ date: "", time: "", method: METHODS[0] });
  const [q, setQ] = useState({ home: "", message: "" });

  return (
    <section id="consult" data-testid="consult-section" className="bg-[#F1EBE1] py-24 text-[#2B2620] lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow light>05 — Talk to us</Eyebrow>
          <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">Book a consult or ask for a quote.</h2>
          <p className="mt-6 text-base text-[#5C554C] md:text-lg">Cube Smart Building works Australia-wide. Tell us where you want to build and we'll take it from there.</p>
          <ul className="mt-10 space-y-5">
            <li><a href={CONTACT.phoneHref} data-testid="consult-phone-link" className="flex items-center gap-4 font-display text-2xl font-bold hover:text-[#9A5220]"><Phone className="h-5 w-5 text-[#9A5220]" />{CONTACT.phone}<span className="font-mono text-xs font-normal text-[#6E665C]">{CONTACT.phoneNote}</span></a></li>
            <li><a href={`mailto:${CONTACT.email}`} data-testid="consult-email-link" className="flex items-center gap-4 text-lg hover:text-[#9A5220]"><Mail className="h-5 w-5 text-[#9A5220]" />{CONTACT.email}</a></li>
            <li className="flex items-center gap-4 text-lg text-[#4A443C]"><Clock className="h-5 w-5 text-[#9A5220]" />{CONTACT.hours}</li>
          </ul>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="rounded-[28px] border border-[#2B2620]/10 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)] sm:p-10">
            <div className="mb-8 flex gap-6 border-b border-[#2B2620]/10">
              {[["booking", "Book a consultation"], ["quote", "Request a quote"]].map(([id, label]) => (
                <button key={id} data-testid={`consult-tab-${id}`} onClick={() => setTab(id)}
                  className={`-mb-px border-b-2 pb-4 text-sm font-semibold transition-colors sm:text-base ${tab === id ? "border-[#2B2620] text-[#2B2620]" : "border-transparent text-[#6E665C] hover:text-[#3D3730]"}`}>{label}</button>
              ))}
            </div>
            {tab === "booking" ? (
              <ContactForm key="booking" kind="booking" prefix="booking" submitLabel="Book consultation"
                extra={{ preferred_date: b.date, preferred_time: b.time, contact_method: b.method }}>
                <BookingFields b={b} setB={setB} />
              </ContactForm>
            ) : (
              <ContactForm key="quote" kind="quote" prefix="quote-form" submitLabel="Send enquiry" extra={{ home_model: q.home, message: q.message }}>
                <QuoteFields q={q} setQ={setQ} />
              </ContactForm>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
