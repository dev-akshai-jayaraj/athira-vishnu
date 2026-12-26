/* Krishna & Radha ornaments: peacock feather (mayilpeeli), bansuri flute,
   feather halo, Yamuna waves, Radha's lotus, temple & mandapam icons. */

const r1 = (n) => Math.round(n * 10) / 10;

// Half-width of the feather vane at height y (viewBox 0 0 60 200, eye at y≈46).
function vaneWidth(y) {
  if (y < 46) return 27 * Math.sqrt(Math.max(0, 1 - ((46 - y) / 33) ** 2));
  return 27 * Math.pow(Math.max(0, 1 - (y - 46) / 152), 1.35) + 1.5;
}

// Fine barbs sweeping up and out from the shaft.
const BARBS = (() => {
  let d = "";
  for (let y = 15; y <= 194; y += 2.6) {
    const w = vaneWidth(y);
    const lift = 5 + w * 0.18;
    d += `M30 ${r1(y)}Q${r1(30 - w * 0.5)} ${r1(y - 1.5)} ${r1(30 - w)} ${r1(y - lift)}`;
    d += `M30 ${r1(y)}Q${r1(30 + w * 0.5)} ${r1(y - 1.5)} ${r1(30 + w)} ${r1(y - lift)}`;
  }
  return d;
})();

// Soft vane silhouette beneath the barbs.
const VANE = (() => {
  const left = [];
  const right = [];
  for (let y = 13; y <= 196; y += 4) {
    const w = vaneWidth(y);
    left.push(`${r1(30 - w)} ${r1(y - 4)}`);
    right.unshift(`${r1(30 + w)} ${r1(y - 4)}`);
  }
  return `M30 9L${left.join("L")}L30 196L${right.join("L")}Z`;
})();

// A seamless wave band twice the viewBox width, so it can drift and loop.
function wavePath(base, amp, wl, width = 2400, height = 80) {
  let d = `M0 ${base}`;
  for (let x = 0; x < width; x += wl) {
    d += `Q${x + wl / 4} ${base - amp} ${x + wl / 2} ${base}T${x + wl} ${base}`;
  }
  return `${d}L${width} ${height}L0 ${height}Z`;
}
const WAVES = [wavePath(30, 10, 300), wavePath(44, 12, 400), wavePath(58, 7, 240)];

// Gradients + reusable symbols, rendered once at the app root.
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7d5a1e" />
          <stop offset=".45" stopColor="#f1d58a" />
          <stop offset=".6" stopColor="#d7b05a" />
          <stop offset="1" stopColor="#7d5a1e" />
        </linearGradient>
        <linearGradient id="brassV" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6dd94" />
          <stop offset=".5" stopColor="#c99a43" />
          <stop offset="1" stopColor="#7d5a1e" />
        </linearGradient>

        {/* peacock feather */}
        <linearGradient id="fBarb" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="196">
          <stop offset="0" stopColor="#d2c650" />
          <stop offset=".22" stopColor="#8fb23e" />
          <stop offset=".55" stopColor="#3f8a4e" />
          <stop offset="1" stopColor="#2a5f52" />
        </linearGradient>
        <radialGradient id="fEyeOuter" cx=".5" cy=".55" r=".6">
          <stop offset="0" stopColor="#e9d35a" />
          <stop offset=".7" stopColor="#a7b83f" />
          <stop offset="1" stopColor="#6f9b3a" />
        </radialGradient>
        <radialGradient id="fEyeTeal" cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#47c9b8" />
          <stop offset="1" stopColor="#11706f" />
        </radialGradient>
        <radialGradient id="fEyeBlue" cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#3474c9" />
          <stop offset="1" stopColor="#163d86" />
        </radialGradient>
        <linearGradient id="bamboo" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6dd94" />
          <stop offset=".45" stopColor="#d3a24c" />
          <stop offset="1" stopColor="#7d5a1e" />
        </linearGradient>
        <radialGradient id="lotusPink" cx=".5" cy=".9" r="1">
          <stop offset="0" stopColor="#fff1f6" />
          <stop offset=".45" stopColor="#f3a3c2" />
          <stop offset="1" stopColor="#c23f78" />
        </radialGradient>
        <linearGradient id="lotusLeaf" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5fae6a" />
          <stop offset="1" stopColor="#2a6b4c" />
        </linearGradient>
      </defs>

      <symbol id="feather" viewBox="0 0 60 200">
        <path d={VANE} fill="url(#fBarb)" opacity=".38" />
        <path d={BARBS} fill="none" stroke="url(#fBarb)" strokeWidth=".6" strokeLinecap="round" />
        <path d="M30 18V200" stroke="#efe0a6" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M30 150V200" stroke="#c8b27a" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="30" cy="46" rx="17" ry="22" fill="url(#fEyeOuter)" />
        <ellipse cx="30" cy="47.5" rx="13" ry="17.5" fill="#a8722a" />
        <ellipse cx="30" cy="48.5" rx="10.4" ry="14" fill="url(#fEyeTeal)" />
        <ellipse cx="30" cy="50" rx="7.4" ry="10" fill="url(#fEyeBlue)" />
        <path d="M30 43.5C26.6 45.5 25.4 50 26.6 53.6C27.5 56.2 29 57.4 30 58.2C31 57.4 32.5 56.2 33.4 53.6C34.6 50 33.4 45.5 30 43.5Z" fill="#0a1c48" />
        <ellipse cx="27.6" cy="44" rx="1.4" ry="3.2" fill="#fff" opacity=".28" />
      </symbol>

      {/* bansuri flute with a red tassel */}
      <symbol id="flute" viewBox="0 0 220 52">
        <rect x="8" y="14" width="204" height="11" rx="5.5" fill="url(#bamboo)" stroke="#6e4c17" strokeWidth=".6" />
        <path d="M14 16.5H206" stroke="#fff3c4" strokeOpacity=".6" strokeWidth="1" />
        <g fill="#a8285a">
          <rect x="20" y="14" width="3.5" height="11" />
          <rect x="190" y="14" width="3.5" height="11" />
        </g>
        <g fill="#f1d58a">
          <rect x="25" y="14" width="1.6" height="11" />
          <rect x="196" y="14" width="1.6" height="11" />
        </g>
        <g fill="#3a2410">
          <ellipse cx="46" cy="19.5" rx="3" ry="2.3" />
          <ellipse cx="112" cy="19.5" rx="2.4" ry="2" />
          <ellipse cx="126" cy="19.5" rx="2.4" ry="2" />
          <ellipse cx="140" cy="19.5" rx="2.4" ry="2" />
          <ellipse cx="154" cy="19.5" rx="2.4" ry="2" />
          <ellipse cx="168" cy="19.5" rx="2.4" ry="2" />
          <ellipse cx="182" cy="19.5" rx="2.4" ry="2" />
        </g>
        <path d="M22 25C21 30 23 33 21 37" fill="none" stroke="#b3182a" strokeWidth="1.4" />
        <circle cx="21" cy="38" r="2.8" fill="url(#brassV)" />
        <g stroke="#c21f35" strokeWidth="1" strokeLinecap="round">
          <path d="M21 40L17 51M21 40L19.5 51.5M21 40L22.5 51.5M21 40L25 51" />
        </g>
      </symbol>

      {/* Radha's pink lotus */}
      <symbol id="lotus-flower" viewBox="-60 -50 120 62">
        <path d="M-58 6Q-30 -6 0 6Q30 -6 58 6Q30 14 0 10Q-30 14 -58 6Z" fill="url(#lotusLeaf)" />
        <g fill="url(#lotusPink)" stroke="#a8285a" strokeWidth=".7" strokeOpacity=".5">
          <path d="M0 6C-18 0-40-10-48-22C-30-24-12-14 0 6Z" />
          <path d="M0 6C18 0 40-10 48-22C30-24 12-14 0 6Z" />
          <path d="M0 6C-16-6-30-24-30-40C-14-34-4-18 0 6Z" />
          <path d="M0 6C16-6 30-24 30-40C14-34 4-18 0 6Z" />
          <path d="M0 6C-10-10-12-32 0-48C12-32 10-10 0 6Z" />
        </g>
        <path d="M0 2V-40" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" />
      </symbol>

      {/* Kerala temple, line-drawn (Guruvayur) */}
      <symbol id="temple" viewBox="0 0 64 64">
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M32 3V9" />
          <circle cx="32" cy="10.5" r="1.6" fill="currentColor" />
          <path d="M17 25Q25 21 32 12Q39 21 47 25Z" />
          <path d="M20 25V30M44 25V30" />
          <path d="M7 39Q20 34 32 26Q44 34 57 39Z" />
          <path d="M14 39V55M50 39V55M22 39V55M42 39V55" />
          <path d="M28 55V45Q32 41 36 45V55" />
          <path d="M8 55H56M5 59H59" />
        </g>
      </symbol>

      {/* wedding mandapam: canopy, four pillars and a garland */}
      <symbol id="mandapam" viewBox="0 0 64 64">
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M32 4V9" />
          <path d="M8 22Q20 10 32 9Q44 10 56 22Z" />
          <path d="M6 22H58" />
          <path d="M12 22V54M52 22V54M22 22V54M42 22V54" />
          <path d="M12 26Q17 33 22 26M22 26Q32 36 42 26M42 26Q47 33 52 26" />
          <path d="M6 54H58M3 59H61" />
        </g>
        <g fill="currentColor">
          <circle cx="32" cy="31" r="1.6" />
          <circle cx="17" cy="29.5" r="1.2" />
          <circle cx="47" cy="29.5" r="1.2" />
        </g>
      </symbol>

      {/* temple filigree corner (RSVP card) */}
      <symbol id="corner" viewBox="0 0 80 80">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M4 78V22C4 12 12 4 22 4H78" strokeWidth="1.2" />
          <path d="M10 46C19 46 24 40 24 33C24 27 19 24 15 27" strokeWidth=".9" />
          <path d="M46 10C46 19 40 24 33 24C27 24 24 19 27 15" strokeWidth=".9" />
        </g>
        <path d="M14 14C21 14 26 19 26 26C19 26 14 21 14 14Z" fill="currentColor" />
      </symbol>
    </svg>
  );
}

export const PeacockFeather = ({ className = "", style }) => (
  <svg className={className} style={style} viewBox="0 0 60 200" aria-hidden="true">
    <use href="#feather" />
  </svg>
);

export const Flute = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 220 52" aria-hidden="true">
    <use href="#flute" />
  </svg>
);

export const LotusFlower = ({ className = "" }) => (
  <svg className={className} viewBox="-60 -50 120 62" aria-hidden="true">
    <use href="#lotus-flower" x="-60" y="-50" width="120" height="62" />
  </svg>
);

// Krishna's emblem: a peacock feather tucked behind the flute.
export const KrishnaEmblem = ({ className = "" }) => (
  <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true">
    <g transform="rotate(16)">
      <use href="#feather" x="-26" y="-98" width="52" height="174" />
    </g>
    <g transform="rotate(-24) translate(0 14)">
      <use href="#flute" x="-96" y="-12" width="192" height="45" />
    </g>
  </svg>
);

/**
 * A ring of peacock feathers radiating outward, like a peacock's crown.
 * Drawn in a -200…200 box; `inner`/`outer` are the radii of feather base and tip.
 */
export function FeatherHalo({ className = "", count = 24, inner = 100, outer = 196 }) {
  const h = outer - inner;
  const w = h * 0.32;
  return (
    <svg className={className} viewBox="-200 -200 400 400" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`rotate(${(360 / count) * i})`}>
          <use href="#feather" x={-w / 2} y={-outer} width={w} height={h} />
        </g>
      ))}
    </svg>
  );
}

// Yamuna: three drifting wave bands. Colour comes from CSS `color`.
export function Waves({ className = "" }) {
  return (
    <svg className={`waves ${className}`} viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
      {WAVES.map((d, i) => (
        <g key={i} className={`waves__band waves__band--${i + 1}`}>
          <path d={d} />
        </g>
      ))}
    </svg>
  );
}

export function FrameCorners() {
  return (
    <>
      {["tl", "tr", "bl", "br"].map((p) => (
        <svg key={p} className={`corner corner--${p}`} viewBox="0 0 80 80" aria-hidden="true">
          <use href="#corner" />
        </svg>
      ))}
    </>
  );
}

export const TempleIcon = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
    <use href="#temple" />
  </svg>
);

export const MandapamIcon = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
    <use href="#mandapam" />
  </svg>
);

// Small divider used by the RSVP card: a flute.
export const Lotus = ({ className = "" }) => <Flute className={`divider-flute ${className}`} />;
