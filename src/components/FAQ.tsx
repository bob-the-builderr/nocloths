import { useState } from "react";

const faqs = [
  {
    q: "What kind of photos work best?",
    a: "Clear, well-lit portrait photos work best. Make sure your face is visible and not obscured. Front-facing photos with good lighting give the most stunning results — though our AI handles most angles well.",
  },
  {
    q: "How long does it take to generate an AI image?",
    a: "Most images are generated within 10–30 seconds depending on server load and the style you've chosen. Pro users get priority processing, so their images are typically ready within 5–10 seconds.",
  },
  {
    q: "Are my uploaded photos stored or shared?",
    a: "Your privacy is our top priority. Uploaded photos are used only for generation and are automatically deleted from our servers after 24 hours. We never share, sell, or use your images for training without explicit consent.",
  },
  {
    q: "Can I use the generated images commercially?",
    a: "Pro and Creator plan users have full commercial rights to generated images. Starter plan images are for personal use only. All generated images include a license certificate you can download alongside your image.",
  },
  {
    q: "What styles are available?",
    a: "We offer 50+ styles including cinematic, fantasy, cyberpunk, editorial fashion, oil painting, anime, watercolor, and many more. Pro users can unlock all styles, and Creator users can train custom styles from their own references.",
  },
  {
    q: "What happens if I run out of credits?",
    a: "You'll be notified when you're running low. You can purchase additional credit packs at any time, or upgrade your plan mid-month. Unused credits roll over for up to 30 days on Pro and Creator plans.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="bg-black py-24 px-6 border-t border-[#1a1a1a]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <h2 className="text-white text-4xl md:text-5xl font-extrabold text-center mb-14 tracking-tight">
          Frequently Asked Questions
        </h2>

        {/* Accordion */}
        <div className="flex flex-col">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border-b border-[#2a2a2a] last:border-b-0"
            >
              <button
                className="w-full flex items-center justify-between py-6 text-left group cursor-pointer"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-white font-semibold text-base pr-8 group-hover:text-white/80 transition-colors">
                  {faq.q}
                </span>
                <span
                  className={`flex-none w-7 h-7 rounded-full border border-[#444444] flex items-center justify-center text-white transition-all duration-300 group-hover:border-white/60
                    ${openIndex === i ? "rotate-45 bg-white text-black border-white" : "rotate-0"}`}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 1V11M1 6H11"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>

              {/* Collapsible content */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out
                  ${openIndex === i ? "max-h-48 opacity-100 pb-6" : "max-h-0 opacity-0"}`}
              >
                <p className="text-[#888888] text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
