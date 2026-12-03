import { motion } from "framer-motion";
import { SectionHead, Stagger, itemVariants } from "./Motion";

export default function Education({ items }) {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHead num="03" title="Education" />
        <Stagger className="edu-grid">
          {items.map((e) => (
            <motion.article key={e.degree + e.school} className="card" variants={itemVariants} whileHover={{ y: -4 }}>
              <div className="deg">{e.degree}</div>
              <div className="sch">{e.school}</div>
              <div className="meta mono">{e.date}</div>
              <p>{e.desc}</p>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
