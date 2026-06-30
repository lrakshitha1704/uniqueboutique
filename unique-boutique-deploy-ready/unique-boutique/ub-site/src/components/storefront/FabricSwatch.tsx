const PALETTES: Record<string, [string, string, string]> = {
  "Vana Mahal": ["#0B3D2E", "#1B5A41", "#E8C547"],
  "Moonlit Reverie": ["#2B2640", "#4A4270", "#F3DE8A"],
  "Garden Letters": ["#7A2E2E", "#A85042", "#E8C547"],
};

function hashSeed(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function FabricSwatch({
  seed,
  collection,
  className = "",
}: {
  seed: string;
  collection?: string;
  className?: string;
}) {
  const palette = PALETTES[collection ?? ""] ?? ["#0B3D2E", "#134A37", "#E8C547"];
  const n = hashSeed(seed);
  const angle = 25 + (n % 90);
  const cx = 20 + (n % 60);
  const cy = 20 + ((n >> 3) % 60);
  const r = 60 + ((n >> 6) % 50);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(${angle}deg, ${palette[0]}, ${palette[1]})`,
      }}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-70 mix-blend-soft-light"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id={`g-${seed}`} cx={`${cx}%`} cy={`${cy}%`} r={`${r}%`}>
            <stop offset="0%" stopColor={palette[2]} stopOpacity="0.55" />
            <stop offset="100%" stopColor={palette[2]} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#g-${seed})`} />
      </svg>
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.08]"
        viewBox="0 0 200 200"
      >
        <pattern id={`weave-${seed}`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle % 45})`}>
          <path d="M0 7 H14 M7 0 V14" stroke="#fff" strokeWidth="0.6" />
        </pattern>
        <rect width="200" height="200" fill={`url(#weave-${seed})`} />
      </svg>
    </div>
  );
}
