import { motion } from "framer-motion";
import { Reveal, SectionHead } from "./Motion";

export const Tags = ({ items }) =>
  items?.length ? (
    <div className="tags">
      {items.map((t) => (
        <span className="tag" key={t}>{t}</span>
      ))}
    </div>
  ) : null;

export default function Experience({ items }) {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead num="02" title="Working experience" />
        <div className="timeline">
          {items.map((e, i) => (
            <Reveal key={e.role + e.date} as="article" className="tl-item card" delay={i * 0.06}>
              <div className="tl-top">
                <div>
                  <div className="tl-role">{e.role}</div>
                  <div className="tl-org">{e.org}</div>
                </div>
                <span className="tl-date mono">{e.date}</span>
              </div>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Tags items={e.tags} />
            </Reveal>
          ))}
          <motion.span className="tl-line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }} />
        </div>
      </div>
    </section>
  );
}
