import { motion } from "framer-motion";
import { FiArrowUpRight, FiGitBranch, FiStar } from "react-icons/fi";
import useGithubRepos from "../hooks/useGithubRepos";
import { Tags } from "./Experience";
import { Reveal, SectionHead, Stagger, itemVariants } from "./Motion";

const ext = { target: "_blank", rel: "noopener noreferrer" };

function RepoCard({ r }) {
  return (
    <motion.a className="card proj" href={r.html_url} {...ext} variants={itemVariants} whileHover={{ y: -5 }}>
      <h3>
        {r.name}
        <FiArrowUpRight />
      </h3>
      <p>{r.description || "No description."}</p>
      <div className="foot">
        {r.language && (
          <span>
            <i className="dot-lang" />
            {r.language}
          </span>
        )}
        <span className="ico-text"><FiStar /> {r.stargazers_count}</span>
        <span className="ico-text"><FiGitBranch /> {r.forks_count}</span>
      </div>
    </motion.a>
  );
}

export default function Projects({ featured, github }) {
  const { status, repos } = useGithubRepos(github);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead num="05" title="Projects" />

        <Stagger className="proj-grid">
          {featured.map((p) => (
            <motion.article key={p.title} className="card proj" variants={itemVariants} whileHover={{ y: -5 }}>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <Tags items={p.tags} />
              {(p.repo || p.demo) && (
                <div className="foot">
                  {p.repo && <a href={p.repo} {...ext}>GitHub →</a>}
                  {p.demo && <a href={p.demo} {...ext}>Live demo →</a>}
                </div>
              )}
            </motion.article>
          ))}
        </Stagger>

        <Reveal className="sub-head">
          <h3>From GitHub</h3>
          {github.username && (
            <a className="link-arrow" href={`https://github.com/${github.username}`} {...ext}>
              All repositories →
            </a>
          )}
        </Reveal>

        {status === "ok" && repos.length > 0 && (
          <Stagger className="proj-grid" key="repos">
            {repos.map((r) => (
              <RepoCard key={r.id} r={r} />
            ))}
          </Stagger>
        )}
        {status === "loading" && (
          <div className="proj-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="card shimmer" />
            ))}
          </div>
        )}
        {status === "ok" && repos.length === 0 && <div className="card skeleton">Belum ada repository publik.</div>}
        {status === "error" && <div className="card skeleton">Repository belum bisa dimuat saat ini. Coba muat ulang halaman.</div>}
        {status === "empty" && <div className="card skeleton">Isi github.username di src/data/portfolio.js untuk menampilkan repository.</div>}
      </div>
    </section>
  );
}
