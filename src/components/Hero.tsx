import { useState, useRef } from "react";

const CloudUploadIcon = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M32 32L24 24L16 32"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 24V42"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M40.74 36.74A10 10 0 0 0 34 18h-2.52A16 16 0 1 0 8 34"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LogoSmall = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      width="44"
      height="44"
      rx="11"
      fill="white"
      fillOpacity="0.06"
    />
    <rect
      x="0.5"
      y="0.5"
      width="43"
      height="43"
      rx="10.5"
      stroke="white"
      strokeOpacity="0.2"
    />
    <path
      d="M11 22C11 16.477 15.477 12 21 12C27.523 12 32 16.477 32 22"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="22" cy="27" r="5.5" fill="white" fillOpacity="0.85" />
    <circle cx="22" cy="27" r="2.2" fill="black" fillOpacity="0.85" />
  </svg>
);

const portraits = [
  "/images/portrait1.jpg",
  "/images/portrait2.jpg",
  "/images/portrait3.jpg",
  "/images/portrait4.jpg",
  "/images/portrait5.jpg",
];

const styleLabels = ["Cinematic", "Noir", "Fantasy", "Cyberpunk", "Editorial"];

export default function Hero() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setUploadedFile(url);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedFile(url);
    }
  };

  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Subtle radial glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 70%)",
        }}
      />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Small logo icon */}
        <div className="mb-6 animate-fade-in animate-float">
          <LogoSmall />
        </div>

        {/* Eyebrow tag */}
        <div className="mb-5 flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[#aaaaaa] text-xs font-semibold uppercase tracking-widest">
            AI-Powered Portrait Generator
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-extrabold text-center leading-[1.05] mb-5 tracking-tight max-w-4xl">
          Create Stunning
          <br />
          AI Photos in Seconds
        </h1>

        {/* Subtitle */}
        <p className="text-[#888888] text-lg sm:text-xl text-center max-w-lg mb-10 leading-relaxed">
          Upload your photo and let AI transform it into something
          extraordinary.
        </p>

        {/* Upload Box */}
        <div
          className={`relative w-full max-w-lg cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-10 flex flex-col items-center justify-center gap-4 mb-5 group
            ${
              isDragging
                ? "border-white shadow-[0_0_40px_rgba(255,255,255,0.2)] bg-white/[0.04]"
                : uploadedFile
                ? "border-white bg-white/[0.04]"
                : "border-[#3a3a3a] hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.12)] hover:bg-white/[0.03]"
            }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          {uploadedFile ? (
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <img
                  src={uploadedFile}
                  alt="Uploaded preview"
                  className="w-28 h-28 rounded-xl object-cover border border-white/20"
                />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <p className="text-white font-semibold text-sm">
                Photo ready! Click Generate below.
              </p>
              <p className="text-[#666666] text-xs">Click to change photo</p>
            </div>
          ) : (
            <>
              <div
                className={`p-3 rounded-xl bg-white/5 border border-white/10 transition-all duration-300 ${isDragging ? "scale-110" : "group-hover:scale-110 group-hover:bg-white/10"}`}
              >
                <CloudUploadIcon />
              </div>
              <div className="text-center">
                <p className="text-white font-semibold text-base">
                  Drag & drop your photo here
                </p>
                <p className="text-[#666666] text-sm mt-1.5">
                  or click to browse
                </p>
              </div>
              <p className="text-[#444444] text-xs">
                JPG, PNG, WEBP supported · Max 10MB
              </p>
            </>
          )}
        </div>

        {/* Generate CTA */}
        <button className="mb-14 bg-white text-black font-bold text-base px-12 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.45)] hover:scale-105 active:scale-95 cursor-pointer">
          Generate Now →
        </button>

        {/* Sample portraits */}
        <div className="w-full max-w-2xl">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#2a2a2a]" />
            <p className="text-[#555555] text-xs text-center uppercase tracking-widest font-medium whitespace-nowrap">
              Sample AI portraits
            </p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#2a2a2a]" />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory">
            {portraits.map((src, i) => (
              <div
                key={i}
                className="flex-none w-[120px] sm:w-[134px] rounded-xl bg-[#1a1a1a] overflow-hidden snap-start border border-[#2a2a2a] hover:border-[#555555] transition-all duration-300 hover:scale-105 cursor-pointer group"
              >
                <div className="relative">
                  <img
                    src={src}
                    alt={`AI Portrait ${i + 1}`}
                    className="w-full h-[150px] sm:h-[168px] object-cover object-top opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                    <span className="text-white text-[10px] font-semibold uppercase tracking-wider">
                      {styleLabels[i]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
