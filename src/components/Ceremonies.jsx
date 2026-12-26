import { wedding } from "../data/wedding";
import { FeatherHalo, Flute, MandapamIcon, TempleIcon } from "./Ornaments";
import Reveal from "./Reveal";

const NUMERALS = ["I", "II", "III", "IV"];

// A timeline strung along a golden flute, one stop per ceremony.
export default function Ceremonies() {
  return (
    <section className="section events" id="events">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="section-head__ml">Join us</p>
          <h2 className="title">Where &amp; When</h2>
          <p className="section-head__sub">The Ceremonies</p>
          <Flute className="section-head__flute" />
        </Reveal>

        <ol className="timeline">
          {wedding.ceremonies.map((ev, i) => (
            <Reveal as="li" className={`stop stop--${i % 2 ? "right" : "left"}`} key={ev.kind} delay={i * 150}>
              <div className="stop__medal" aria-hidden="true">
                <FeatherHalo className="stop__halo" count={14} inner={120} outer={196} />
                <span className="stop__disc">{ev.icon === "temple" ? <TempleIcon /> : <MandapamIcon />}</span>
              </div>

              <div className="stop__wrap">
                <article className="stop__card">
                  <p className="stop__num">{NUMERALS[i]}</p>
                  <p className="stop__kind">
                    {ev.kind}
                  </p>
                  <h3 className="stop__place">{ev.place}</h3>
                  <p className="stop__addr">{ev.addr}</p>
                  <p className="stop__when">
                    <span>{wedding.dateLong}</span>
                    {ev.time && <span className="stop__time">{ev.time}</span>}
                  </p>
                  {ev.note && <p className="stop__note">{ev.note}</p>}
                  <a className="stop__map" href={ev.map} target="_blank" rel="noopener noreferrer">
                    Open in Maps <span aria-hidden="true">→</span>
                  </a>
                </article>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
