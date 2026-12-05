/* ============================================================
   EDIT FILE INI SAJA untuk mengisi konten portofolio.
   Gambar/CV diletakkan di folder public/assets/ dan dipanggil
   dengan path yang diawali "/assets/...".
   ============================================================ */
const portfolio = {
  name: "Bagus Yuliyanto",
  brand: "Bagus Yuliyanto",
  role: "DevOps Engineer",
  status: "Open to opportunities",
  tagline:
    "Saya membangun pipeline CI/CD, infrastruktur cloud, dan sistem observability agar aplikasi bisa dirilis dengan cepat, aman, dan stabil.",
  photo: "/assets/bagus-photo.png", // ganti mis. "/assets/photo.png" (PNG transparan / background polos paling bagus)
  cv: "/assets/cv.pdf",

  about: [
    "Saya seorang engineer yang fokus pada software infrastructure dan DevOps, dengan latar belakang web development (Golang backend & React frontend). Latar belakang ini membuat saya memahami kebutuhan developer sekaligus tantangan operasionalnya.",
    "Saya terbiasa mengotomasi proses deployment, mengelola container dan Kubernetes cluster, menulis Infrastructure as Code, serta memantau sistem dengan Prometheus dan Grafana.",
  ],
  doing: [
    "Container & Kubernetes orchestration",
    "Google Cloud Platform",
    "CI/CD pipeline (Jenkins, GitHub Actions)",
    "Infrastructure as Code (Terraform, Ansible)",
    "Monitoring & alerting (Prometheus, Grafana)",
  ],

  experience: [
    {
      role: "DevOps Engineer — Apprenticeship",
      org: "PT. NTT DATA Inc.",
      date: "Nov 2026 — Present",
      points: [
        "Membangun pipeline CI/CD untuk deployment otomatis aplikasi web ke server dan cluster Kubernetes.",
        "Menyediakan infrastruktur dengan Terraform dan konfigurasi server dengan Ansible.",
        "Menyiapkan monitoring dengan Prometheus & Grafana.",
      ],
      tags: ["Jenkins", "Docker", "Terraform", "Kubernetes"],
    },
    {
      role: "Web Developer — Intern",
      org: "Diskominfo Kota Semarang",
      date: "April — May 2025",
      points: [
        "Mengembangkan REST API dengan Golang dan antarmuka dengan React.",
        "Mengelola database dan deployment aplikasi.",
      ],
      tags: ["React", "Supabase"],
    },
  ],

  education: [
    {
      degree: "S1 Teknik Informatika",
      school: "Universitas Dian Nuswantoro",
      date: "GPA: 3.46 | 2022 — 2026",
      desc: "Fokus pada jaringan, sistem operasi, dan pengembangan perangkat lunak.",
    },
    {
      degree: "DevOps Engineer Bootcamp",
      school: "PT. DumbWays Indonesia Technology",
      date: "Aug — Oct 2026",
      desc: "Pelatihan intensif: Linux, Docker, CI/CD, Terraform, Ansible, Kubernetes, monitoring.",
    },
  ],

  skills: [
    { icon: "cloud", title: "Cloud & Infrastructure", items: ["GCP", "Terraform", "Ansible", "Linux", "Nginx"] },
    { icon: "box", title: "Containers & Orchestration", items: ["Docker", "Kubernetes", "k3s", "Helm", "Ingress NGINX", "cert-manager"] },
    { icon: "repeat", title: "CI/CD", items: ["Jenkins", "GitHub Actions", "GitLab CI", "Docker Hub"] },
    { icon: "activity", title: "Monitoring", items: ["Prometheus", "Grafana", "Loki", "Alertmanager"] },
    { icon: "code", title: "Development", items: ["Golang", "React", "JavaScript", "Bash", "Git"] },
    { icon: "db", title: "Databases", items: ["MySQL", "PostgreSQL", "Redis"] },
  ],

  /* ---------- PROJECTS ----------
     github.username -> repo diambil otomatis dari GitHub API (tanpa token)
     github.pinned   -> nama repo pilihan (kosongkan [] untuk otomatis: bintang & terbaru)
     github.limit    -> jumlah repo maksimal
     featured        -> project unggulan yang ditulis manual */
  github: {
    username: "bagusylyto", // <-- ganti dengan username GitHub Anda
    pinned: [],
    limit: 6,
    hideForks: true,
  },
  featured: [
    {
      title: "DumbMerch — Full DevOps Pipeline",
      desc: "Deploy aplikasi fe-dumbmerch & be-dumbmerch end-to-end: provisioning dengan Terraform & Ansible, containerization Docker, CI/CD Jenkins, monitoring Prometheus + Grafana, dan orkestrasi k3s/Kubernetes.",
      tags: ["Terraform", "Ansible", "Docker", "Jenkins", "Prometheus", "Grafana", "k3s"],
      repo: "",
      demo: "",
    },
    {
      title: "WaysHub on Kubernetes",
      desc: "Cluster Kubernetes di GCP VM untuk aplikasi WaysHub: MySQL StatefulSet, ingress-nginx, dan TLS otomatis dengan cert-manager.",
      tags: ["Kubernetes", "GCP", "ingress-nginx", "cert-manager", "MySQL"],
      repo: "",
      demo: "",
    },
  ],

  /* ---------- CERTIFICATIONS ----------
     Taruh gambar di public/assets/certs/ lalu isi path-nya di 'image'. */
  certifications: [
    { title: "DevOps Engineer — Bootcamp", issuer: "PT DumbWays Indonesia", date: "2026", image: "/assets/certs/Sertifikasi-Dumbways.svg" },
    { title: "Web Developer — BNSP", issuer: "Universitas Dian Nuswantoro", date: "2026", image: "/assets/certs/Sertifikasi-Bnsp.svg" },
    { title: "Center of Foreign Language", issuer: "Universitas Dian Nuswantoro", date: "2025", image: "/assets/certs/Sertifikasi-Toefl.svg" },
  ],

  /* ---------- CONTACT ----------
     type: linkedin | email | github | instagram | twitter | whatsapp | youtube | telegram | website */
  contactTitle: "Let's build something reliable.",
  contactText:
    "Terbuka untuk peluang kerja, kolaborasi, atau sekadar diskusi soal DevOps. Hubungi saya lewat kanal berikut.",
  socials: [
    { type: "linkedin", label: "LinkedIn", handle: "linkedin.com/in/bagusyuliyanto", url: "https://www.linkedin.com/in/bagusyuliyanto" },
    { type: "email", label: "Email", handle: "bagusylyto@gmail.com", url: "mailto:bagusylyto@google.com" },
    { type: "github", label: "GitHub", handle: "github.com/bagusylyto", url: "https://github.com/bagusylyto" },
    // { type: "instagram", label: "Instagram", handle: "@username", url: "https://instagram.com/username" },
    // { type: "whatsapp", label: "WhatsApp", handle: "+62 8xx xxxx xxxx", url: "https://wa.me/628xxxxxxxxxx" },
  ],

  footer: `© ${new Date().getFullYear()} Bagus Yuliyanto — built with React & Vite · deployed on Vercel`,
};

export default portfolio;
