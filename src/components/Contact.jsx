import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaGlobe, FaInstagram, FaLinkedin, FaTelegram, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { Reveal, SectionHead, Stagger, itemVariants } from "./Motion";

const ICONS = {
  linkedin: FaLinkedin,
  email: FaEnvelope,
  github: FaGithub,
  instagram: FaInstagram,
  twitter: FaXTwitter,
  whatsapp: FaWhatsapp,
  youtube: FaYoutube,
  telegram: FaTelegram,
  website: FaGlobe,
};

export default function Contact({ data }) {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHead num="07" title="Contact" />
        <Reveal className="contact card">
          <div>
            <h3>{data.connectTitle}</h3>
            <p className="muted">{data.connectText}</p>
          </div>
          <Stagger className="social" stagger={0.07}>
            {data.socials.map((s) => {
              const Icon = ICONS[s.type] || FaGlobe;
              const external = !/^(mailto:|tel:)/.test(s.url);
              return (
                <motion.a
                  key={s.label}
                  className="soc"
                  href={s.url}
                  variants={itemVariants}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon />
                  <div>
                    <b>{s.label}</b>
                    <small>{s.handle}</small>
                  </div>
                </motion.a>
              );
            })}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}
