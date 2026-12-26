import { useEffect, useState } from "react";
import { wedding } from "../data/wedding";
import { FeatherHalo, Flute, LotusFlower, Waves } from "./Ornaments";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lotuses and lamps floating on the Yamuna (left %, size px, bob delay s).
const FLOATERS = [
  { kind: "lotus", left: 8, size: 54, d: 0 },
  { kind: "diya", left: 22, size: 22, d: -1.2 },
  { kind: "lotus", left: 36, size: 40, d: -2.1 },
  { kind: "diya", left: 63, size: 20, d: -0.6 },
  { kind: "lotus", left: 76, size: 50, d: -1.6 },
  { kind: "diya", left: 90, size: 22, d: -2.6 },
];

/**
 * Moonlit Vrindavan: the names sit in a full moon crowned by a turning ring
 * of peacock feathers, above the Yamuna. Opening it widens the moon into a
 * window that reveals the invitation.
 */
export default function Cover({ opened, onOpen }) {
  const [gone, setGone] = useState(opened);

  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => setGone(true), reduceMotion() ? 50 : 1500);
    return () => clearTimeout(t);
  }, [opened]);

  if (gone) return null;

  return (
    <div className={`cover${opened ? " is-open" : ""}`} role="dialog" aria-label="Wedding invitation cover">
      <span className="cover__stars" aria-hidden="true" />
      <span className="cover__mist" aria-hidden="true" />

      <div className="cover__center">
        <div className="cover__halo-wrap">
          <FeatherHalo className="cover__halo" count={26} inner={96} outer={198} />
          <div className="moon">
            <p className="moon__ml">The Wedding of</p>
            <Flute className="moon__flute" />
            <h1 className="moon__names">
              <span>{wedding.bride.name}</span>
              <span className="moon__amp">&amp; {wedding.groom.name}</span>
            </h1>
            <p className="moon__place">{wedding.place}</p>
          </div>
        </div>

        <button id="openBtn" className="btn btn--gold cover__btn" type="button" onClick={onOpen}>
          Open Invitation
        </button>
        <p className="cover__hint">with love, from Guruvayur</p>
      </div>

      <div className="cover__river" aria-hidden="true">
        <Waves className="cover__waves" />
        {FLOATERS.map((f, i) => (
          <span
            key={i}
            className={`floater floater--${f.kind}`}
            style={{ left: `${f.left}%`, width: f.size, "--d": `${f.d}s` }}
          >
            {f.kind === "lotus" ? <LotusFlower /> : <span className="floater__flame" />}
          </span>
        ))}
      </div>
    </div>
  );
}
