import { useState, useEffect } from "react";

const LogoIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="28" height="28" rx="6" fill="white" />
    <path
      d="M7 14C7 10.134 10.134 7 14 7C17.866 7 21 10.134 21 14"
      stroke="black"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="14" cy="17" r="3.5" fill="black" />
    <circle cx="14" cy="17" r="1.5" fill="white" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md border-b border-[#2a2a2a]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <LogoIcon />
          <span className="text-white font-bold text-xl tracking-tight">
            PixelForge
          </span>
        </a>

        {/* Nav Links - hidden on mobile */}
        <div className="hidden md:flex items-center gap-8">
          {["How It Works", "Pricing", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-[#888888] hover:text-white text-sm font-medium transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Log In Button */}
        <button className="border border-white text-white bg-black text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 hover:bg-white hover:text-black cursor-pointer">
          Log In
        </button>
      </div>
    </nav>
  );
}
