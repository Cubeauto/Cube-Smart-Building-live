import { Check } from "lucide-react";
import { HOMES, AUTOMATION, ADDONS } from "../../lib/content";
import { DETAILS } from "../../lib/homeDetails";
import { Reveal, Eyebrow } from "./Reveal";
import { scrollToId } from "../../lib/api";

const Step = ({ n, title, children, testid }) => (
  <div data-testid={testid} className="border-t border-[#DADADA] pt-8">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368]">Step {n}</p>
    <h3 className="font-display mt-2 text-2xl font-bold text-[#111111]">{title}</h3>
    <div className="mt-6">{children}</div>
  </div>
);

const Option = ({ active, onClick, title, detail, testid }) => (
  <button type="button" data-testid={testid} onClick={onClick}
    className={`relative w-full rounded-2xl border p-5 text-left transition-[border-color,background-color] duration-300 ${active ? "border-[#F26A1B] bg-[#F26A1B]/10" : "border-[#EDEDED] bg-white hover:border-[#111111]/30"}`}>
    <span className={`absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full border ${active ? "border-[#F26A1B] bg-[#F26A1B] text-[#111111]" : "border-[#111111]/25"}`}>{active && <Check className="h-3 w-3" />}</span>
    <span className="block pr-8 font-semibold text-[#111111]">{title}</span>
    <span className="mt-1 block text-sm text-[#5F6368]">{detail}</span>
  </button>
);

const Summary = ({ home, facade, auto, addons, onContinue }) => (
  <div data-testid="builder-summary" className="rounded-[24px] border border-[#EDEDED] bg-[#EDEDED] p-7">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368]">Your package</p>
    {home && <img src={facade?.[1] ?? home.image} alt={`${home.name}${facade ? `, ${facade[0]} facade` : ""}`} data-testid="summary-image" className="mt-5 aspect-[16/10] w-full rounded-xl object-cover" />}
    <dl className="mt-6 space-y-4 text-sm">
      <div><dt className="text-[#5F6368]">Home</dt><dd data-testid="summary-home" className="mt-1 font-display text-xl font-bold text-[#111111]">{home ? home.name : "Not selected"}</dd>
        {home && <dd className="text-[#5F6368]">{home.storeys === "single" ? "Single" : "Double"} storey · {home.area} · {home.beds} bed</dd>}
        {facade && <dd data-testid="summary-facade" className="text-[#5F6368]">Facade: {facade[0]}</dd>}</div>
      <div><dt className="text-[#5F6368]">Automation</dt><dd data-testid="summary-automation" className="mt-1 text-[#111111]">{auto?.name ?? "Not selected"}</dd></div>
      <div><dt className="text-[#5F6368]">Add-ons</dt>
        <dd data-testid="summary-addons" className="mt-2 flex flex-wrap gap-2">
          {addons.length ? addons.map((a) => <span key={a} className="rounded-full border border-[#111111]/15 px-3 py-1 text-xs text-[#111111]">{a}</span>) : <span className="text-[#5F6368]">None yet</span>}
        </dd></div>
    </dl>
    <p className="mt-6 border-t border-[#DADADA] pt-5 text-xs leading-relaxed text-[#5F6368]">Pricing depends on your site, finishes and system sizes. We'll send a written quote for this package.</p>
    <button data-testid="builder-continue-button" onClick={onContinue} className="btn-primary mt-6 w-full justify-center">Continue to enquiry</button>
  </div>
);

export const Builder = ({ state, setState }) => {
  const { homeId, autoId, addons } = state;
  const facades = DETAILS[homeId]?.facades ?? [];
  const facade = facades.find(([n]) => n === state.facade) ?? facades[0];
  const home = HOMES.find((h) => h.id === homeId);
  const auto = AUTOMATION.find((a) => a.id === autoId);
  const addonNames = ADDONS.filter((a) => addons.includes(a.id)).map((a) => a.name);
  const toggle = (id) => setState({ ...state, addons: addons.includes(id) ? addons.filter((x) => x !== id) : [...addons, id] });

  return (
    <section id="builder" data-testid="builder-section" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-24 text-[#111111] lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-4xl text-center">
          <Eyebrow light>Build your package</Eyebrow>
          <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl lg:text-6xl">Choose your systems. <span className="text-[#5F6368]">Get a quote.</span></h2>
        </Reveal>
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <Step n="1" title="Choose your home (optional)" testid="configurator-step-model-select">
              <div className="grid gap-3 sm:grid-cols-2">
                {HOMES.map((h) => <Option key={h.id} testid={`builder-home-${h.id}`} active={homeId === h.id} onClick={() => setState({ ...state, homeId: h.id, facade: "" })} title={h.name} detail={`${h.storeys === "single" ? "Single" : "Double"} storey · ${h.area} · ${h.beds} bed`} />)}
              </div>
              {facades.length > 1 && (
                <div className="mt-5 flex flex-wrap items-center gap-3" data-testid="builder-facade-options">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368]">Facade</span>
                  <div className="inline-flex flex-wrap rounded-full border border-[#EDEDED] bg-white p-1">
                    {facades.map(([n], idx) => (
                      <button key={n} type="button" data-testid={`builder-facade-${idx}`} aria-pressed={facade[0] === n} onClick={() => setState({ ...state, facade: n })}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${facade[0] === n ? "bg-[#F26A1B] text-[#111111]" : "text-[#5F6368] hover:text-[#111111]"}`}>{n}</button>
                    ))}
                  </div>
                </div>
              )}
            </Step>
            <Step n="2" title="ABB free@home level" testid="configurator-step-smart-select">
              <div className="grid gap-3">
                {AUTOMATION.map((a) => <Option key={a.id} testid={`builder-auto-${a.id}`} active={autoId === a.id} onClick={() => setState({ ...state, autoId: a.id })} title={a.name} detail={a.detail} />)}
              </div>
            </Step>
            <Step n="3" title="Add smart systems" testid="configurator-step-energy-select">
              <div className="grid gap-3 sm:grid-cols-2">
                {ADDONS.map((a) => <Option key={a.id} testid={`builder-addon-${a.id}`} active={addons.includes(a.id)} onClick={() => toggle(a.id)} title={a.name} detail={a.detail} />)}
              </div>
            </Step>
          </div>
          <div className="lg:col-span-5"><div className="lg:sticky lg:top-28"><Summary home={home} facade={facade} auto={auto} addons={addonNames} onContinue={() => { setState(state); scrollToId("consult"); }} /></div></div>
        </div>
      </div>
    </section>
  );
};
