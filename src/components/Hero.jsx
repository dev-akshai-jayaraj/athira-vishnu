import { wedding } from "../data/wedding";
import { FeatherHalo, Flute, PeacockFeather } from "./Ornaments";
import Reveal from "./Reveal";

// Feathers hanging on threads from the top edge (left %, thread length px, sway delay s).
const HANGING = [
  { left: 3, len: 70, d: 0 },
  { left: 9, len: 150, d: -1.4 },
  { left: 15, len: 40, d: -2.3 },
  { left: 85, len: 50, d: -0.7 },
  { left: 91, len: 130, d: -1.9 },
  { left: 97, len: 80, d: -2.8 },
];

export default function Hero({ opened }) {
  const { bride, groom, heroPhoto } = wedding;
  return (
    <header className="hero">
      <div className="hanging" aria-hidden="true">
        {HANGING.map((h, i) => (
          <span key={i} className="hang" style={{ left: `${h.left}%`, "--len": `${h.len}px`, "--d": `${h.d}s` }}>
            <span className="hang__thread" />
            <span className="hang__bead" />
            <PeacockFeather className="hang__feather" />
          </span>
        ))}
      </div>

      <div className="hero__inner container">
        <h2 className="visually-hidden">
          The wedding of {bride.name} and {groom.name}
        </h2>

        <Reveal className="hero__stage" show={opened} delay={300}>
          <FeatherHalo className="hero__halo" count={22} inner={108} outer={170} />

          <figure className="hero__portrait">
            <img src={heroPhoto.src} alt={heroPhoto.alt} width={heroPhoto.width} height={heroPhoto.height} fetchPriority="high" />
          </figure>

          {/* names written around the portrait */}
          <svg className="hero__arc" viewBox="-200 -200 400 400" aria-hidden="true">
            <path id="arcTop" d="M-184 0A184 184 0 0 1 184 0" fill="none" />
            <path id="arcBottom" d="M-190 0A190 190 0 0 0 190 0" fill="none" />
            <text className="hero__arc-names">
              <textPath href="#arcTop" startOffset="50%" textAnchor="middle">
                {bride.name} &amp; {groom.name}
              </textPath>
            </text>
            <text className="hero__arc-ml">
              <textPath href="#arcBottom" startOffset="50%" textAnchor="middle">
                Two hearts ❦ one melody
              </textPath>
            </text>
          </svg>
        </Reveal>

        <Reveal className="hero__caption" show={opened} delay={700}>
          <p className="hero__chant">Radhe Krishna</p>
          <p className="hero__tag">are getting married</p>
          <Flute className="hero__flute" />
          <p className="hero__place">{wedding.place}</p>
          <a className="scroll-cue" href="#invite" aria-label="Scroll to the invitation">
            <PeacockFeather className="scroll-cue__feather" />
          </a>
        </Reveal>
      </div>
    </header>
  );
}
