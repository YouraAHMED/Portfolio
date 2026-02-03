import { useEffect, useMemo, useState } from "react";



const profile = {
  name: "Youra Ahmed",
  location: "France",
  email: "youraahmed2402@gmail.com",
  phoneDisplay: "06 19 42 91 28",
  phoneRaw: "+33619429128",
  links: {
    github: "https://github.com/YouraAHMED",
    linkedin: "https://www.linkedin.com/in/a-youra/",
  },
};

const projectsData = [
  {
    key: "taskflow",
    stack: ["Java 22", "JavaFX", "SQLite", "JDBC", "Maven"],
    github: "https://github.com/YouraAHMED/taskFlow",
    readme: "https://github.com/YouraAHMED/taskFlow#readme",
  },
  {
    key: "librarian",
    stack: ["Python", "Flask", "Vue.js", "NetworkX", "JSON"],
    github: "https://github.com/YouraAHMED/DaarLibrarianApp",
    readme: "https://github.com/YouraAHMED/DaarLibrarianApp#readme",
  },
  {
    key: "aps",
    stack: ["OCaml", "SWI-Prolog", "ocamllex", "ocamlyacc"],
    github: "https://github.com/YouraAHMED/APSProjet",
    readme: "https://github.com/YouraAHMED/APSProjet#readme",
  },
  {
    key: "linkpredict",
    stack: ["Python", "Graphes", "Ranking", "Evaluation", "Plots"],
    github: "https://github.com/YouraAHMED/AAGA",
    readme: "https://github.com/YouraAHMED/AAGA#readme",
  },
];

const skills = {
  Backend: ["Java", "REST", "SQL", "MongoDB", "Python", "Flask", "Node.js"],
  Frontend: ["React", "React Native", "JavaScript", "Vue.js", "Angular"],
  Outils: ["Git", "Linux", "Docker", "Maven", "IntelliJ"],
  Méthodologies: ["Agile", "Scrum"],
};

const translations = {
  fr: {
    nav: {
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      experience: "Formation",
      contact: "Contact",
    },
    buttons: {
      contact: "Me contacter",
      viewProjects: "Voir mes projets",
      downloadCV: "Télécharger mon CV",
      sendMessage: "Envoyer un message",
      github: "GitHub",
      linkedin: "LinkedIn",
      readme: "README",
      langFR: "FR",
      langEN: "EN",
    },
    hero: {
      available: "Disponible pour stage / opportunités",
      role: "Développeuse logiciel • Full-Stack",
      bio:
        "Je construis des applications propres, maintenables et utiles. À l’aise côté back en Java et côté front avec React / Vue.js.",
    },
    sections: {
      aboutTitle: "À propos",
      projectsTitle: "Projets",
      projectsSubtitle:
        "Sélection de 4 projets représentatifs, mettant en valeur mes compétences techniques et mon orientation vers le développement logiciel full-stack.",
      skillsTitle: "Compétences",
      expTitle: "Formation & Objectif",
      expSubtitle:
        "Parcours académique orienté développement logiciel et projets full-stack.",
      contactTitle: "Contact",
      email: "Email",
      phone: "Téléphone",
    },
    skillsLabels: {
      Backend: "Backend",
      Frontend: "Frontend",
      Outils: "Outils",
      Méthodologies: "Méthodologies",
    },
    about: {
      p1:
        "Je suis en fin de Master informatique (Science et Technologie du Logiciel). J’aime produire du code propre, structuré, et livrer des fonctionnalités fiables.",
      p2:
        "Je suis particulièrement à l’aise en Java côté backend et en React/Vue.js côté frontend. Je cherche une équipe où je peux apprendre, être challengée, et contribuer sur des sujets concrets.",
    },
    experience: {
      m2Date: "2024 – 2026",
      m2Title: "Master Informatique – STL",
      m2School: "Sorbonne Université",
      m2Desc:
        "Spécialisation en ingénierie logicielle, conception d’architectures, API REST, bases de données et projets full-stack.",
      licDate: "2021 – 2024",
      licTitle: "Licence Informatique",
      licSchool: "Université de Caen",
      licDesc:
        "Algorithmique, structures de données, programmation système et développement web.",
      stackKicker: "Compétences clés",
      stackTitle: "Stack principale",
      stackDesc:
        "Java • React • Vue.js • Python • SQL • Linux • Git • Clean Code • Tests unitaires • Agile/Scrum",
      goalKicker: "Objectif",
      goalTitle: "Stage fin d’études (6 mois) • dès mars 2026",
      goalDesc:
        "Développement logiciel / full-stack, dans une équipe où je peux monter en compétence et contribuer à des projets concrets à impact réel.",
    },
    projects: {
      taskflow: {
        title: "TaskFlow — Task manager (Desktop)",
        description:
          "Application desktop de gestion de tâches en Java avec interface JavaFX et persistance SQLite. Architecture en couches (model/repository/service/app), filtres (à faire / terminées / en retard), recherche par mot-clé et validation des données.",
      },
      librarian: {
        title: "LibrarianApp — Moteur de recherche (2000+ livres)",
        description:
          "Moteur de recherche textuel sur Project Gutenberg : index inversé, recherche avancée RegEx, classement avec fréquence + PageRank, recommandations via graphe de similarité Jaccard (NetworkX). Front Vue.js + backend Flask.",
      },
      aps: {
        title: "APS — Analyse & Sémantique des Programmes",
        description:
          "Implémentation progressive d’un langage (APS0→APS3) : AST, interprète, typage et évaluation. Scripts d’automatisation, génération des résultats d’analyse (AST/TYPAGE/EVAL).",
      },
      linkpredict: {
        title: "LinkPredict — Similarité & prédiction de liens (Graphes)",
        description:
          "Implémentation et comparaison de mesures de similarité (CN, AA, Jaccard, PA, L3, Katz, RWR) pour retrouver des liens manquants. Évaluation precision@k/recall@k, analyse des temps et génération de graphiques comparatifs.",
      },
    },
    footer: (name) =>
      `© ${new Date().getFullYear()} ${name}. React + Vite + Tailwind.`,
  },

  en: {
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Education",
      contact: "Contact",
    },
    buttons: {
      contact: "Contact me",
      viewProjects: "View projects",
      downloadCV: "Download CV",
      sendMessage: "Send a message",
      github: "GitHub",
      linkedin: "LinkedIn",
      readme: "README",
      langFR: "FR",
      langEN: "EN",
    },
    hero: {
      available: "Available for internship / opportunities",
      role: "Software Developer • Full-Stack",
      bio:
        "I build clean, maintainable and useful applications. Comfortable with Java on the backend and React / Vue.js on the frontend.",
    },
    sections: {
      aboutTitle: "About",
      projectsTitle: "Projects",
      projectsSubtitle:
        "Selection of 4 representative projects showcasing my technical skills and full-stack software development focus.",
      skillsTitle: "Skills",
      expTitle: "Education & Goal",
      expSubtitle:
        "Academic background focused on software engineering and full-stack projects.",
      contactTitle: "Contact",
      email: "Email",
      phone: "Phone",
    },
    skillsLabels: {
      Backend: "Backend",
      Frontend: "Frontend",
      Outils: "Tools",
      Méthodologies: "Methodologies",
    },
    about: {
      p1:
        "I am finishing a Master’s degree in Computer Science (Software Engineering track). I enjoy writing clean, well-structured code and delivering reliable features.",
      p2:
        "I’m especially comfortable with Java on the backend and React/Vue.js on the frontend. I’m looking for a team where I can learn, be challenged, and contribute to real-world projects.",
    },
    experience: {
      m2Date: "2024 – 2026",
      m2Title: "Master’s in Computer Science — STL",
      m2School: "Sorbonne University",
      m2Desc:
        "Focus on software engineering, architecture design, REST APIs, databases, and full-stack projects.",
      licDate: "2021 – 2024",
      licTitle: "Bachelor’s in Computer Science",
      licSchool: "University of Caen",
      licDesc:
        "Algorithms, data structures, systems programming, and web development.",
      stackKicker: "Key skills",
      stackTitle: "Main stack",
      stackDesc:
        "Java • React • Vue.js • Python • SQL • Linux • Git • Clean Code • Unit Testing • Agile/Scrum",
      goalKicker: "Goal",
      goalTitle: "Final-year internship (6 months) • starting March 2026",
      goalDesc:
        "Software / full-stack development, in a team where I can grow and contribute to concrete, real-impact projects.",
    },
    projects: {
      taskflow: {
        title: "TaskFlow — Task manager (Desktop)",
        description:
          "Desktop task manager in Java with a JavaFX UI and SQLite persistence. Layered architecture (model/repository/service/app), filters (to-do / completed / overdue), keyword search and data validation.",
      },
      librarian: {
        title: "LibrarianApp — Search engine (2000+ books)",
        description:
          "Text search engine on Project Gutenberg: inverted index, advanced RegEx search, ranking with term frequency + PageRank, and recommendations using a Jaccard similarity graph (NetworkX). Vue.js frontend + Flask backend.",
      },
      aps: {
        title: "APS — Program Analysis & Semantics",
        description:
          "Progressive implementation of a language (APS0→APS3): AST, interpreter, typing and evaluation. Automation scripts and generated outputs (AST/TYPING/EVAL results).",
      },
      linkpredict: {
        title: "LinkPredict — Graph similarity & link prediction",
        description:
          "Implementation and comparison of similarity measures (CN, AA, Jaccard, PA, L3, Katz, RWR) to recover missing links. precision@k/recall@k evaluation, runtime analysis, and comparison plots.",
      },
    },
    footer: (name) =>
      `© ${new Date().getFullYear()} ${name}. React + Vite + Tailwind.`,
  },
};



function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200">
      {children}
    </span>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={
        "group rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur " +
        "transition hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-lg " +
        className
      }
    >
      {children}
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3">
        <div className="h-5 w-1.5 rounded-full bg-gradient-to-b from-indigo-400 to-fuchsia-400" />
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="mt-3 max-w-3xl text-zinc-300/90">{subtitle}</p>
      ) : null}
    </div>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="text-sm text-zinc-300/90 transition hover:text-white"
    >
      {children}
    </a>
  );
}



export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "fr");

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const t = useMemo(() => translations[lang] || translations.fr, [lang]);

  const projects = useMemo(() => {
    return projectsData.map((p) => ({
      ...p,
      title: t.projects?.[p.key]?.title ?? p.key,
      description: t.projects?.[p.key]?.description ?? "",
    }));
  }, [t]);

  return (
    <div className="dark min-h-screen text-zinc-100">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-zinc-950" />
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute top-40 right-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/95 to-zinc-950" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-white/10 bg-zinc-950/60 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-sm" />
            <div className="leading-tight">
              <p className="text-sm font-semibold text-white">{profile.name}</p>
              <p className="text-xs text-zinc-300/80">{t.hero.role}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 sm:flex">
            <NavLink href="#about">{t.nav.about}</NavLink>
            <NavLink href="#projects">{t.nav.projects}</NavLink>
            <NavLink href="#skills">{t.nav.skills}</NavLink>
            <NavLink href="#experience">{t.nav.experience}</NavLink>
            <NavLink href="#contact">{t.nav.contact}</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language switch */}
            <div className="flex rounded-xl border border-white/10 bg-white/5 p-1">
              <button
                onClick={() => setLang("fr")}
                className={
                  "rounded-lg px-3 py-1 text-sm transition " +
                  (lang === "fr"
                    ? "bg-white/15 text-white"
                    : "text-zinc-200 hover:bg-white/10")
                }
                aria-label="Passer en français"
              >
                {t.buttons.langFR}
              </button>
              <button
                onClick={() => setLang("en")}
                className={
                  "rounded-lg px-3 py-1 text-sm transition " +
                  (lang === "en"
                    ? "bg-white/15 text-white"
                    : "text-zinc-200 hover:bg-white/10")
                }
                aria-label="Switch to English"
              >
                {t.buttons.langEN}
              </button>
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="hidden rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-90 hover:shadow sm:inline-block"
            >
              {t.buttons.contact}
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4">
        {/* Hero */}
        <section className="py-14 sm:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {t.hero.available}
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-3 text-lg text-zinc-300/90">
            {t.hero.role} • {profile.location}
          </p>

          <p className="mt-6 max-w-2xl text-zinc-300/90">{t.hero.bio}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Pill>Java</Pill>
            <Pill>React</Pill>
            <Pill>Vue.js</Pill>
            <Pill>SQL</Pill>
            <Pill>Git</Pill>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/15"
            >
              {t.buttons.viewProjects}
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/10"
            >
              {t.buttons.github}
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/10"
            >
              {t.buttons.linkedin}
            </a>

            <a
              href="/CV_YouraAHMED.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/10"
            >
              {t.buttons.downloadCV}
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-14">
          <SectionTitle title={t.sections.aboutTitle} />
          <Card>
            <p className="text-zinc-200">{t.about.p1}</p>
            <p className="mt-4 text-zinc-200">{t.about.p2}</p>
          </Card>
        </section>

        {/* Projects */}
        <section id="projects" className="py-14">
          <SectionTitle
            title={t.sections.projectsTitle}
            subtitle={t.sections.projectsSubtitle}
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.key}>
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-zinc-300/90">{p.description}</p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Stack
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
                  >
                    {t.buttons.github}
                  </a>

                  <a
                    href={p.readme}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:bg-white/10"
                  >
                    {t.buttons.readme}
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-14">
          <SectionTitle title={t.sections.skillsTitle} />

          <div className="grid gap-6 sm:grid-cols-3">
            {Object.entries(skills).map(([cat, items]) => (
              <Card key={cat}>
                <h3 className="text-sm font-semibold text-white">
                  {(t.skillsLabels && t.skillsLabels[cat]) ? t.skillsLabels[cat] : cat}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((x) => (
                    <Pill key={x}>{x}</Pill>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience / Formation */}
        <section id="experience" className="py-14">
          <SectionTitle title={t.sections.expTitle} subtitle={t.sections.expSubtitle} />

          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <p className="text-sm text-zinc-400">{t.experience.m2Date}</p>
              <h3 className="mt-1 font-semibold text-white">{t.experience.m2Title}</h3>
              <p className="text-zinc-300/90">{t.experience.m2School}</p>
              <p className="mt-2 text-sm text-zinc-200">{t.experience.m2Desc}</p>
            </Card>

            <Card>
              <p className="text-sm text-zinc-400">{t.experience.licDate}</p>
              <h3 className="mt-1 font-semibold text-white">{t.experience.licTitle}</h3>
              <p className="text-zinc-300/90">{t.experience.licSchool}</p>
              <p className="mt-2 text-sm text-zinc-200">{t.experience.licDesc}</p>
            </Card>

            <Card>
              <p className="text-sm text-zinc-400">{t.experience.stackKicker}</p>
              <h3 className="mt-1 font-semibold text-white">{t.experience.stackTitle}</h3>
              <p className="mt-2 text-sm text-zinc-200">{t.experience.stackDesc}</p>
            </Card>

            <Card>
              <p className="text-sm text-zinc-400">{t.experience.goalKicker}</p>
              <h3 className="mt-1 font-semibold text-white">{t.experience.goalTitle}</h3>
              <p className="mt-2 text-sm text-zinc-200">{t.experience.goalDesc}</p>
            </Card>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-14">
          <SectionTitle title={t.sections.contactTitle} />
          <Card>
            <p className="text-sm text-zinc-400">{t.sections.email}</p>
            <a className="text-lg font-semibold text-white hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>

            <p className="mt-4 text-sm text-zinc-400">{t.sections.phone}</p>
            <a className="text-lg font-semibold text-white hover:underline" href={`tel:${profile.phoneRaw}`}>
              {profile.phoneDisplay}
            </a>

            <div className="mt-4 flex gap-4 text-sm">
              <a className="text-zinc-300/90 hover:text-white" href={profile.links.github} target="_blank" rel="noreferrer">
                {t.buttons.github}
              </a>
              <a className="text-zinc-300/90 hover:text-white" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                {t.buttons.linkedin}
              </a>
            </div>

            <div className="mt-6">
              <a
                href={`mailto:${profile.email}`}
                className="inline-block rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                {t.buttons.sendMessage}
              </a>
            </div>
          </Card>

          <footer className="py-10 text-center text-sm text-zinc-400">
            {t.footer(profile.name)}
          </footer>
        </section>
      </main>
    </div>
  );
}
