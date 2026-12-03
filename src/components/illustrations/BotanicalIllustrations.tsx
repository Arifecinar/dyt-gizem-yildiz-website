interface IllustrationProps {
  alt: string;
  className?: string;
}

export function HeroBotanicalIllustration({
  alt,
  className = "",
}: IllustrationProps) {
  return (
    <figure
      className={`rounded-[5px] border border-line bg-surface p-6 shadow-[5px_5px_0_0_#d9d1bf] sm:p-8 ${className}`}
    >
      <svg
        viewBox="0 0 380 340"
        role="img"
        aria-label={alt}
        className="h-auto w-full text-ink"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>{alt}</title>

        {/* Notebook margin & ruling */}
        <rect
          x="14"
          y="14"
          width="352"
          height="312"
          rx="4"
          fill="#F6F1E7"
          stroke="#D9D1BF"
          strokeWidth="1.2"
        />
        <line x1="56" y1="14" x2="56" y2="326" stroke="#E8A13A" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="14" y1="74" x2="366" y2="74" stroke="#D9D1BF" strokeWidth="0.9" />
        <line x1="14" y1="126" x2="366" y2="126" stroke="#D9D1BF" strokeWidth="0.9" />
        <line x1="14" y1="178" x2="366" y2="178" stroke="#D9D1BF" strokeWidth="0.9" />
        <line x1="14" y1="230" x2="366" y2="230" stroke="#D9D1BF" strokeWidth="0.9" />
        <line x1="14" y1="282" x2="366" y2="282" stroke="#D9D1BF" strokeWidth="0.9" />

        {/* Ceramic plate outline */}
        <circle
          cx="210"
          cy="176"
          r="92"
          fill="#FBF8F1"
          stroke="#23291C"
          strokeWidth="1.35"
          className="botanical-draw"
          style={{ ["--stroke-len" as string]: "580" }}
        />
        <circle
          cx="210"
          cy="176"
          r="66"
          stroke="#5C6B3A"
          strokeWidth="1.15"
          strokeDasharray="4 4"
        />

        {/* Self-drawing olive branch */}
        <path
          d="M156 244C178 198 214 148 274 96"
          stroke="#5C6B3A"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="botanical-draw"
          style={{ ["--stroke-len" as string]: "260" }}
        />
        <path
          d="M192 190C166 182 154 162 162 140C186 144 198 164 192 190Z"
          fill="#F6F1E7"
          stroke="#5C6B3A"
          strokeWidth="1.4"
          className="botanical-draw"
          style={{ ["--stroke-len" as string]: "180" }}
        />
        <path
          d="M214 156C240 144 264 148 278 168C254 184 228 180 214 156Z"
          fill="#F6F1E7"
          stroke="#5C6B3A"
          strokeWidth="1.4"
          className="botanical-draw"
          style={{ ["--stroke-len" as string]: "180" }}
        />
        <path
          d="M236 126C216 116 208 98 214 80C234 86 244 104 236 126Z"
          fill="#F6F1E7"
          stroke="#2F5D62"
          strokeWidth="1.35"
          className="botanical-draw"
          style={{ ["--stroke-len" as string]: "150" }}
        />
        {/* Small citrus fruit accent */}
        <circle
          cx="188"
          cy="218"
          r="15"
          fill="#E8A13A"
          fillOpacity="0.22"
          stroke="#8B550E"
          strokeWidth="1.35"
        />
        <circle
          cx="236"
          cy="202"
          r="6"
          fill="#5C6B3A"
        />
      </svg>
    </figure>
  );
}
