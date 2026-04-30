const plans = [
  {
    name: "Starter",
    price: "$9",
    period: "/mo",
    credits: "50 credits/month",
    features: [
      "50 AI image generations",
      "5 style presets",
      "Standard resolution",
      "Email support",
      "7-day history",
    ],
    cta: "Get Started",
    popular: false,
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    credits: "200 credits/month",
    features: [
      "200 AI image generations",
      "All style presets",
      "4K resolution output",
      "Priority processing",
      "30-day history",
      "Priority support",
    ],
    cta: "Start Pro",
    popular: true,
    highlight: true,
  },
  {
    name: "Creator",
    price: "$59",
    period: "/mo",
    credits: "Unlimited credits",
    features: [
      "Unlimited generations",
      "Custom style training",
      "8K resolution output",
      "API access",
      "90-day history",
      "Dedicated support",
    ],
    cta: "Go Creator",
    popular: false,
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-black py-24 px-6 border-t border-[#1a1a1a]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-white text-4xl md:text-5xl font-extrabold text-center mb-4 tracking-tight">
          Simple, transparent pricing
        </h2>
        <p className="text-[#888888] text-center text-lg mb-14">
          No hidden fees. Cancel anytime.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 flex flex-col gap-6 transition-all duration-300 hover:scale-[1.02] cursor-pointer
                bg-[#111111] border
                ${
                  plan.highlight
                    ? "border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.12)]"
                    : "border-[#2a2a2a] hover:border-white/20"
                }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-white text-black text-xs font-bold px-4 py-1.5 rounded-full tracking-wide uppercase">
                    Popular
                  </span>
                </div>
              )}

              {/* Plan name + price */}
              <div>
                <h3 className="text-[#888888] text-sm font-semibold uppercase tracking-widest mb-3">
                  {plan.name}
                </h3>
                <div className="flex items-end gap-1">
                  <span className="text-white text-5xl font-extrabold leading-none">
                    {plan.price}
                  </span>
                  <span className="text-[#888888] text-lg mb-1">
                    {plan.period}
                  </span>
                </div>
                <p className="text-[#555555] text-sm mt-2">{plan.credits}</p>
              </div>

              {/* Divider */}
              <div className="border-t border-[#2a2a2a]" />

              {/* Features */}
              <ul className="flex flex-col gap-3 flex-1">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-2.5">
                    <span className="text-white text-lg leading-none">✓</span>
                    <span className="text-[#cccccc] text-sm">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3.5 rounded-full font-bold text-sm transition-all duration-300 cursor-pointer
                  bg-white text-black hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:scale-[1.02] active:scale-95`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-[#555555] text-center text-sm mt-10">
          All plans include a 7-day free trial. No credit card required to start.
        </p>
      </div>
    </section>
  );
}
