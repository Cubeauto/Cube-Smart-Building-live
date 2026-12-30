import { useNavigate } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { CONTACT } from "../../lib/content";
import { enquiryPath } from "../../lib/api";

export const PageCTA = ({ title, about = "", type = "" }) => {
  const navigate = useNavigate();
  const enquire = () => navigate(enquiryPath(about, type));
  return (
    <section className="bg-[#FAFAF8] pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 rounded-[28px] bg-[#1A1A1A] p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
            <p className="mt-2 text-zinc-300">Tell us about your home or project and we'll call you back.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button data-testid="page-cta-enquire" onClick={enquire} className="btn-primary">Start an enquiry <ArrowRight className="h-4 w-4" /></button>
            <a href={CONTACT.phoneHref} data-testid="page-cta-call" className="btn-ghost"><Phone className="h-4 w-4" /> {CONTACT.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
};
