import { motion } from "framer-motion";

export const EASE = [0.22, 0.8, 0.3, 1];

export const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const containerVariants = (stagger) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
});

/** Muncul halus saat masuk viewport. */
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div", ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Container yang memunculkan anak-anaknya (motion.* dengan variants={itemVariants}) satu per satu. */
export function Stagger({ children, className = "", stagger = 0.08, ...rest }) {
  return (
    <motion.div
      className={className}
      variants={containerVariants(stagger)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ num, title }) {
  return (
    <Reveal className="sec-head">
      <span className="mono num">{num}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}
