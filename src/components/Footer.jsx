import { scrollToTop } from "../lib/scroll";

export default function Footer({ text }) {
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <span className="mono muted">{text}</span>
        <a
          href="#home"
          className="muted"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
