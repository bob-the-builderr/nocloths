const steps = [
  {
    number: "01",
    title: "Upload Your Photo",
    desc: "Drop in any clear photo of yourself — portrait or selfie works great.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 8L12 3L7 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 3V15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Choose a Style",
    desc: "Pick from dozens of AI styles — cinematic, fantasy, editorial, and more.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
        <path d="M12 8V12L15 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Get Your AI Image",
    desc: "Your transformed AI photo is ready in seconds, download it instantly.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 10L12 15L17 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 15V3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const floatingPortraits = [
  { src: "/images/portrait3.jpg", label: "Original", rotateClass: "-rotate-6", offsetX: "-120px", zIndex: 10 },
  { src: "/images/portrait1.jpg", label: "AI Styled", rotateClass: "rotate-1", offsetX: "0px", zIndex: 20 },
  { src: "/images/portrait5.jpg", label: "Final Art", rotateClass: "rotate-6", offsetX: "120px", zIndex: 10 },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-black py-28 px-6 border-t border-[#1a1a1a]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-white text-4xl md:text-5xl font-extrabold text-center mb-20 tracking-tight">
          How it works
        </h2>

        {/* Floating Portrait Cards */}
        <div className="relative flex items-end justify-center mb-24 h-64 md:h-72">
          {floatingPortraits.map((card, i) => (
            <div
              key={i}
              className={`absolute w-36 h-48 md:w-44 md:h-56 rounded-2xl bg-[#111111] border border-white/10 overflow-hidden shadow-2xl transform ${card.rotateClass} hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer`}
              style={{
                left: `calc(50% + ${card.offsetX} - ${i === 1 ? "88px" : "72px"})`,
                zIndex: card.zIndex,
                boxShadow:
                  i === 1
                    ? "0 0 35px rgba(255,255,255,0.07), 0 25px 50px rgba(0,0,0,0.7)"
                    : "0 20px 40px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src={card.src}
                alt={card.label}
                className="w-full h-full object-cover object-top"
                style={{ filter: i !== 1 ? "brightness(0.6)" : "brightness(0.85)" }}
              />
              {/* Label overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                <span className="bg-white/10 backdrop-blur-sm border border-white/10 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
                  {card.label}
                </span>
              </div>
            </div>
          ))}

          {/* Arrow indicators between cards */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none">
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#444] to-transparent" />
            <span className="text-[#333] text-sm">→</span>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#444] to-transparent" />
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {steps.map((step, i) => (
            <div
              key={i}
              className="group flex flex-col gap-4 p-7 rounded-2xl bg-[#111111] border border-[#2a2a2a] hover:border-white/20 hover:scale-[1.02] transition-all duration-300 cursor-default"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  {step.icon}
                </div>
                <span className="text-[#333333] text-4xl font-black leading-none">
                  {step.number}
                </span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-[#888888] text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Step flow line */}
        <div className="hidden md:flex items-center justify-center gap-0 mb-16 -mt-10">
          <span className="text-[#888888] text-sm font-medium">Upload Your Photo</span>
          <span className="text-[#444444] text-xl mx-4">→</span>
          <span className="text-[#888888] text-sm font-medium">Choose a Style</span>
          <span className="text-[#444444] text-xl mx-4">→</span>
          <span className="text-[#888888] text-sm font-medium">Get Your AI Image</span>
        </div>

        {/* "This simple." tagline */}
        <div className="text-center">
          <p className="text-white text-5xl md:text-6xl font-extrabold italic tracking-tight">
            This simple.
          </p>
        </div>
      </div>
    </section>
  );
}
