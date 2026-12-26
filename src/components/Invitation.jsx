import { useEffect, useRef } from "react";
import { wedding } from "../data/wedding";
import { KrishnaEmblem, LotusFlower } from "./Ornaments";
import Reveal from "./Reveal";

function Person({ p, role, side }) {
  return (
    <div className={`leaf leaf--${side}`}>
      <p className="leaf__role">{role}</p>
      <h3 className="leaf__name">{p.name}</h3>
      <p className="leaf__rel">
        {p.relation}
        <br />
        {p.relation2}
      </p>
      <p className="leaf__home">{p.home}</p>
    </div>
  );
}

// A royal scroll that unrolls as it comes into view.
export default function Invitation() {
  const { letter, hosts } = wedding;
  const bodyRef = useRef(null);
  const rodRef = useRef(null);

  // The bottom rod starts tucked under the top one and slides down by the
  // paper's height. Measured, not animated as layout, so the page never jumps.
  useEffect(() => {
    const body = bodyRef.current;
    const rod = rodRef.current;
    if (!body || !rod) return;
    const set = () => rod.style.setProperty("--unroll", `${body.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(body);
    return () => ro.disconnect();
  }, []);
  return (
    <section className="section invite" id="invite">
      <div className="container">
        <Reveal className="scroll">
          <div className="scroll__rod" aria-hidden="true" />
          <div className="scroll__body" ref={bodyRef}>
            <div className="scroll__paper">
              <div className="scroll__content">
                <p className="invite__om">Sri Ganeshaya Namah</p>
                <KrishnaEmblem className="invite__emblem" />
                <p className="invite__blessing">
                  {wedding.blessing[0]}
                  <br />
                  {wedding.blessing[1]}
                </p>

                <p className="invite__greeting">{letter.greeting}</p>
                <p className="invite__announce">{letter.announce}</p>

                <div className="couple">
                  <Person p={wedding.bride} role="The Bride" side="left" />
                  <div className="couple__knot" aria-hidden="true">
                    <LotusFlower className="couple__lotus" />
                  </div>
                  <Person p={wedding.groom} role="The Groom" side="right" />
                </div>

                <div className="invite__request">
                  <p className="invite__request-en">{letter.request}</p>
                </div>

                <div className="invite__hosts">
                  <p className="invite__hosts-lead">{hosts.lead}</p>
                  <p className="invite__hosts-names">{hosts.names}</p>
                  <p className="invite__hosts-home">{hosts.home}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll__rod scroll__rod--bottom" ref={rodRef} aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
