import { useEffect, useState } from "react";

/** Ambil repo publik dari GitHub API (di-cache 30 menit di sessionStorage). */
export default function useGithubRepos({ username, pinned = [], limit = 6, hideForks = true }) {
  const [state, setState] = useState({ status: username ? "loading" : "empty", repos: [] });
  const pinnedKey = pinned.join(",");

  useEffect(() => {
    if (!username) return;
    const ctrl = new AbortController();
    const key = `gh:${username}`;

    const finish = (list) => {
      let out = hideForks ? list.filter((r) => !r.fork) : list;
      if (pinned.length) {
        out = pinned.map((n) => out.find((r) => r.name === n)).filter(Boolean);
      } else {
        out = [...out].sort(
          (a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at)
        );
      }
      setState({ status: "ok", repos: out.slice(0, limit) });
    };

    try {
      const c = JSON.parse(sessionStorage.getItem(key) || "null");
      if (c && Date.now() - c.t < 30 * 60 * 1000) return finish(c.list);
    } catch { /* abaikan */ }

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
      signal: ctrl.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then((list) => {
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), list })); } catch { /* abaikan */ }
        finish(list);
      })
      .catch((e) => e.name !== "AbortError" && setState({ status: "error", repos: [] }));

    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username, pinnedKey, limit, hideForks]);

  return state;
}
