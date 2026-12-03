import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { lockScroll, unlockScroll } from "../lib/scroll";
import { EASE, Reveal, SectionHead, Stagger, itemVariants } from "./Motion";

const slide = {
  enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.4, ease: EASE } },
  exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.97, transition: { duration: 0.25 } }),
};

function Lightbox({ items, index, direction, onClose, onNav }) {
  const c = items[index];

  useEffect(() => {
    lockScroll();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNav(-1);
      if (e.key === "ArrowRight") onNav(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button className="icon-btn lb-close" onClick={onClose} aria-label="Close" autoFocus>
        <FiX />
      </button>
      {items.length > 1 && (
        <>
          <button className="icon-btn lb-nav prev" onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label="Previous">
            <FiChevronLeft />
          </button>
          <button className="icon-btn lb-nav next" onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label="Next">
            <FiChevronRight />
          </button>
        </>
      )}

      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.figure
          key={index}
          custom={direction}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.4}
          onDragEnd={(_, info) => {
            if (info.offset.x < -80) onNav(1);
            else if (info.offset.x > 80) onNav(-1);
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <img src={c.image} alt={c.title} draggable={false} />
          <figcaption>
            {c.title} — {c.issuer} ({c.date})
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>
  );
}

export default function Certifications({ items }) {
  const [open, setOpen] = useState(null); // index | null
  const [dir, setDir] = useState(1);

  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback(
    (d) => {
      setDir(d);
      setOpen((i) => (i === null ? i : (i + d + items.length) % items.length));
    },
    [items.length]
  );

  return (
    <section id="certification" className="section">
      <div className="wrap">
        <SectionHead num="06" title="Certification & training" />
        <Reveal className="hint">Klik sertifikat untuk melihat gambar penuh.</Reveal>

        <Stagger className="cert-grid">
          {items.map((c, i) => (
            <motion.button
              key={c.title}
              className="card cert"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setDir(1);
                setOpen(i);
              }}
              aria-label={`View ${c.title}`}
            >
              <div className="cert-img">
                <img loading="lazy" src={c.image} alt={c.title} />
                <span className="zoom mono"><FiMaximize2 /> view full</span>
              </div>
              <div className="cert-body">
                <b>{c.title}</b>
                <span>{c.issuer} · {c.date}</span>
              </div>
            </motion.button>
          ))}
        </Stagger>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox items={items} index={open} direction={dir} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </section>
  );
}
