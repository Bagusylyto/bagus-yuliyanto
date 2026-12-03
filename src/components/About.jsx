import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { Reveal, SectionHead } from "./Motion";

export default function About({ data }) {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead num="01" title="About me" />
        <div className="about-grid">
          <Reveal className="card about-text">
            {data.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="card about-side" delay={0.12}>
            <h3>What I do</h3>
            <ul className="do-list">
              {data.doing.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="btn primary full" href={data.cv} download>
              <FiDownload /> Download CV
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
