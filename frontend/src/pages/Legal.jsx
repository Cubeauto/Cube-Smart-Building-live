import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CONTACT } from "../lib/content";
import { useSeo } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { Eyebrow } from "../components/site/Reveal";

const UPDATED = "December 2026";
const contactLine = `Email ${CONTACT.email} or call ${CONTACT.phone} (${CONTACT.hours}).`;

const PRIVACY = {
  id: "privacy", title: "Privacy Policy", other: ["/terms", "Terms & Conditions"],
  description: "How Cube Smart Building Group collects, uses, stores and protects personal information gathered through this website, in line with the Australian Privacy Principles.",
  intro: `${CONTACT.company} ("Cube", "we", "us") respects your privacy. This policy explains what personal information we collect through this website, why we collect it and what you can do about it. We handle personal information in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles.`,
  sections: [
    ["What we collect", [
      "Details you give us in an enquiry or package request: your name, email address, phone number, suburb or location, the home, package or project you are interested in, and anything you write in your message.",
      "Chat conversations: the questions you type into the 24-hour chat and the AI assistant's answers. If you request a call back through the chat we also collect your name, phone number and, if you provide it, your email address.",
      "Basic usage information: pages visited, approximate device and browser details, and a random identifier stored in your browser so that a blog article you open is counted once.",
      "We do not ask for payment details, identity documents or sensitive information through this website. Please do not put sensitive information into the enquiry form or chat.",
    ]],
    ["How we use it", [
      "To reply to your enquiry, prepare information or a quote, and call you back when you have asked us to.",
      "To send you a confirmation email after you submit an enquiry.",
      "To review chat conversations so we can follow up and improve the answers the website gives.",
      "To understand how the website is used and to keep it secure, including limiting automated or abusive use.",
      "We do not sell your personal information, and we do not use it for unrelated marketing without your consent.",
    ]],
    ["The AI chat", [
      "The chat is answered by an automated AI assistant, not a person. Its answers are general information only and can be wrong.",
      "Your chat messages are sent to an AI service provider to generate a reply and are saved so the Cube team can read them.",
    ]],
    ["Who we share it with", [
      "Service providers that help us run this website, such as hosting, database, email delivery, sign-in, analytics and AI providers. Some of these providers may store or process information outside Australia.",
      "Cube staff and contractors who need the information to respond to you or deliver a project.",
      "Authorities or other parties where the law requires or permits it.",
    ]],
    ["Storage and security", [
      "We take reasonable steps to protect personal information from misuse, loss and unauthorised access. Access to enquiries and chat conversations is limited to authorised Cube administrators.",
      "No website or method of transmission is completely secure, so we cannot guarantee the security of information you send us online.",
      "We keep personal information only for as long as we need it for the purposes above or as the law requires.",
    ]],
    ["Cookies and browser storage", [
      "Essential cookies and browser storage keep the website working: they hold the chat session together, remember your cookie choice and remember prompts you have dismissed. These are always on.",
      "Analytics cookies and storage measure how the website is used and count each blog article view once per browser. These are only used if you choose \"Accept all\" on the cookie notice. If you choose \"Essential only\", they are switched off.",
      "To change your choice, clear this website's data in your browser settings and the cookie notice will appear again.",
    ]],
    ["Links to other sites", [
      "This website links to other sites, including social media pages and Google. We are not responsible for the privacy practices of those sites.",
    ]],
    ["Access, correction and complaints", [
      "You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it where we are not required to keep it.",
      `To make a request or a privacy complaint, contact us. ${contactLine} We will respond within a reasonable time.`,
      "If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner at oaic.gov.au.",
    ]],
    ["Changes to this policy", [
      "We may update this policy from time to time. The current version is always published on this page.",
    ]],
  ],
};

const TERMS = {
  id: "terms", title: "Terms & Conditions", other: ["/privacy", "Privacy Policy"],
  description: "Terms and conditions for using the Cube Smart Building Group website, including information about indicative pricing, plans, timeframes and the AI chat.",
  intro: `These terms apply to your use of this website, which is operated by ${CONTACT.company} ("Cube", "we", "us"). By using the website you agree to these terms. If you do not agree, please do not use the website.`,
  sections: [
    ["Information on this website", [
      "The content on this website is general information only. It is not building, engineering, electrical, energy, financial or legal advice, and it does not take your site, budget or circumstances into account.",
      "We take care to keep the content accurate and current but do not promise that it is complete, accurate or up to date at all times.",
    ]],
    ["Prices, plans and timeframes", [
      "Prices, package figures, floor plans, dimensions, images, facade and interior options, inclusions and build timeframes shown on this website and in downloadable brochures are indicative only.",
      "Images may be artist impressions or illustrative examples. Final designs, dimensions, inclusions, pricing and timeframes depend on your site, approvals, selections and supply, and are confirmed in writing for each project.",
      "Nothing on this website, in a brochure or in the package builder is a quote or an offer that can be accepted. A project is only agreed when both you and Cube sign a written contract, and that contract sets out the terms that apply to the work.",
    ]],
    ["Enquiries and the package builder", [
      "Submitting an enquiry, package or call-back request does not create an obligation on you or on Cube. We will use the details you provide to contact you, as described in our Privacy Policy.",
      "Please make sure the details you send us are accurate and are your own.",
    ]],
    ["AI chat", [
      "The 24-hour chat is answered by an automated AI assistant. Its answers are general information, may be incomplete or incorrect, and are not a quote, advice or a commitment by Cube.",
      "Please confirm anything important with the Cube team before relying on it. Chats are saved so the team can review them.",
    ]],
    ["Blog articles and guides", [
      "Articles and guides are general information. Some articles are drafted with the help of AI. Rules, rebates, standards and approval requirements differ between states, territories and councils and change over time, so check current requirements for your location.",
    ]],
    ["Intellectual property", [
      "The content on this website, including text, designs, plans, images, video and logos, belongs to Cube or its licensors. You may view and print it for your own personal use. You may not copy, republish or use it commercially without our written permission.",
      "Product and brand names mentioned on this website belong to their respective owners.",
    ]],
    ["Acceptable use", [
      "You must not misuse this website, including by attempting to gain unauthorised access, interfering with how it works, submitting false or unlawful content, or using automated tools to scrape or overload it.",
    ]],
    ["Links to other sites", [
      "This website contains links to websites we do not control. We are not responsible for their content or availability.",
    ]],
    ["Liability", [
      "Nothing in these terms excludes, restricts or modifies any right or guarantee you have under the Australian Consumer Law or any other law that cannot be excluded.",
      "Subject to that, and to the extent the law allows, Cube is not liable for loss or damage arising from your use of, or reliance on, this website or its content, or from the website being unavailable.",
    ]],
    ["Changes and governing law", [
      "We may change these terms or the website at any time. The current terms are always published on this page.",
      "These terms are governed by the laws applying in Australia.",
    ]],
    ["Contact", [contactLine]],
  ],
};

function LegalPage({ doc }) {
  useEffect(() => {
    const target = window.location.hash && document.querySelector(window.location.hash);
    if (target) target.scrollIntoView(); else { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }
  }, [doc.id]);
  useSeo({ title: `${doc.title} | Cube Smart Building`, description: doc.description });
  return (
    <main data-testid={`${doc.id}-page`} className="bg-[#FAFAF8] text-[#111111]">
      <SmoothScroll />
      <Nav />
      <section className="relative overflow-hidden pb-10 pt-36 lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>Legal</Eyebrow>
          <h1 data-testid={`${doc.id}-heading`} className="font-display mt-6 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">{doc.title}</h1>
          <p className="mt-5 text-sm text-[#5F6368]" data-testid={`${doc.id}-updated`}>Last updated: {UPDATED}</p>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-28 space-y-2 border-l border-[#DADADA] pl-5 text-sm text-[#5F6368]">
              {doc.sections.map(([h], i) => <li key={h}><a href={`#s${i + 1}`} data-testid={`${doc.id}-toc-${i + 1}`} className="transition-colors hover:text-[#F26A1B]">{i + 1}. {h}</a></li>)}
            </ol>
          </nav>
          <div className="max-w-3xl lg:col-span-9">
            <p className="text-base leading-relaxed md:text-lg">{doc.intro}</p>
            {doc.sections.map(([h, paras], i) => (
              <section key={h} id={`s${i + 1}`} className="mt-10 scroll-mt-28 border-t border-[#EDEDED] pt-8">
                <h2 className="font-display text-lg font-bold"><span className="mr-3 text-[#F26A1B]">{String(i + 1).padStart(2, "0")}</span>{h}</h2>
                {paras.map((p) => <p key={p} className="mt-4 text-sm leading-relaxed text-[#3C4043] md:text-base">{p}</p>)}
              </section>
            ))}
            <p className="mt-12 text-sm text-[#5F6368]">See also our <Link to={doc.other[0]} data-testid={`${doc.id}-other-link`} className="font-semibold text-[#111111] underline decoration-[#F26A1B] underline-offset-4">{doc.other[1]}</Link>.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export const PrivacyPage = () => <LegalPage doc={PRIVACY} />;
export const TermsPage = () => <LegalPage doc={TERMS} />;
