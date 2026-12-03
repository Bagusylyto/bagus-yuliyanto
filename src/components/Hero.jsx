import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { EASE } from "./Motion";
import { scrollToId } from "../lib/scroll";

const STAGES = ["plan", "build", "test", "deploy", "monitor"];

/** Baris judul dengan efek "naik dari balik garis". */
function Line({ children, delay = 0, className = "" }) {
  return (
    <span className="line">
      <motion.span
        className={`line-in ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export default function Hero({ data }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70]);
  const textY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -30]);

  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section className="hero" id="home">
      <div className="wrap hero-in">
        <motion.div className="hero-text" style={{ y: textY }}>
          <motion.p className="eyebrow mono" {...fade(0.1)}>
            <span className="pulse" /> {data.status}
          </motion.p>

          <h1>
            <Line delay={0.2}>
              Hi, I'm <span className="grad">{data.name}</span>.
            </Line>
            <Line delay={0.32}>{data.role}</Line>
          </h1>

          <motion.p className="lead" {...fade(0.55)}>
            {data.tagline}
          </motion.p>

          <motion.div className="cta" {...fade(0.68)}>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="btn primary" href="#projects" onClick={go("projects")}>
              View projects
            </motion.a>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="btn ghost" href="#contact" onClick={go("contact")}>
              Get in touch
            </motion.a>
          </motion.div>

          <motion.div className="pipeline mono" aria-hidden="true" {...fade(0.8)}>
            {STAGES.map((s, i) => (
              <span key={s} className="pipe-step">
                <span className="stage" style={{ animationDelay: `${i * 1.5}s` }}>{s}</span>
                {i < STAGES.length - 1 && <i />}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-photo"
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
        >
          <div className="photo-glow" />
          <div className="photo-ring" />
          <img src={data.photo} alt={`Portrait of ${data.name}`} />
          <span className="chip c1 mono">k8s</span>
          <span className="chip c2 mono">terraform</span>
          <span className="chip c3 mono">docker</span>
        </motion.div>
      </div>
    </section>
  );
}
