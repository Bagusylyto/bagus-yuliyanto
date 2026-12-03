import { motion } from "framer-motion";
import { FiActivity, FiBox, FiCloud, FiCode, FiDatabase, FiRepeat } from "react-icons/fi";
import { SectionHead, Stagger, itemVariants } from "./Motion";

const ICONS = { cloud: FiCloud, box: FiBox, repeat: FiRepeat, activity: FiActivity, code: FiCode, db: FiDatabase };

export default function Skills({ items }) {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead num="04" title="Skills" />
        <Stagger className="skills-grid">
          {items.map((s) => {
            const Icon = ICONS[s.icon] || FiCode;
            return (
              <motion.article key={s.title} className="card skill-card" variants={itemVariants} whileHover={{ y: -4 }}>
                <h3>
                  <span className="skill-ico"><Icon /></span>
                  {s.title}
                </h3>
                <div className="pills">
                  {s.items.map((i) => (
                    <motion.span key={i} className="pill" whileHover={{ y: -2, scale: 1.04 }}>
                      {i}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
