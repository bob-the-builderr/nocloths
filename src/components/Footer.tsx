const LogoIcon = () => (
  <svg
    width="24"
    height="24"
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

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#2a2a2a] py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-white font-bold text-lg tracking-tight">
              PixelForge
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[#888888] hover:text-white text-sm transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[#555555] text-sm">
            © {new Date().getFullYear()} PixelForge AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
