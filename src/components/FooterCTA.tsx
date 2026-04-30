export default function FooterCTA() {
  return (
    <section className="bg-black py-24 px-6 border-t border-[#1a1a1a]">
      <div className="max-w-3xl mx-auto text-center">
        {/* Decorative top line */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#444444]" />
          <span className="text-[#555555] text-xs uppercase tracking-widest font-medium">
            Get started today
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#444444]" />
        </div>

        <h2 className="text-white text-5xl md:text-6xl lg:text-7xl font-extrabold mb-3 leading-tight tracking-tight">
          Start creating
        </h2>
        <h2 className="text-white text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
          for{" "}
          <span className="relative inline-block">
            <span className="relative z-10">$1</span>
            <span
              className="absolute inset-0 rounded-lg"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.10))",
                boxShadow: "0 0 40px rgba(255,255,255,0.08)",
              }}
            />
          </span>
        </h2>

        <p className="text-[#888888] text-lg mb-10 leading-relaxed">
          No commitments. Your first AI portrait for just a dollar.
          <br />
          Cancel anytime, keep your images forever.
        </p>

        <button className="bg-white text-black font-bold text-lg px-14 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] hover:scale-105 active:scale-95 cursor-pointer">
          Try for $1 →
        </button>

        <p className="text-[#555555] text-xs mt-6">
          No credit card required to start. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
