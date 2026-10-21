const highlights = [
  {
    number: "800+",
    label: "heures de cours dispensées",
  },
  {
    number: "5/5",
    label: "note moyenne sur les plateformes",
  },
  {
    number: "2×",
    label: "admissible à l'ENS Ulm",
  },
];

const pillars = [
  {
    number: "01",
    title: "Comprendre",
    description:
      "Assimiler les notions en profondeur pour ne plus dépendre de l'apprentissage mécanique des formules.",
  },
  {
    number: "02",
    title: "Raisonner",
    description:
      "Apprendre à analyser un problème, identifier les outils pertinents et construire une démonstration rigoureuse.",
  },
  {
    number: "03",
    title: "Progresser",
    description:
      "Développer des méthodes de travail efficaces et gagner progressivement en autonomie et en confiance.",
  },
];

const primaryButtonStyle = {
  display: "inline-flex",
  minHeight: "56px",
  alignItems: "center",
  justifyContent: "center",
  gap: "16px",
  borderRadius: "9999px",
  backgroundColor: "#292820",
  color: "#f7f4ed",
  padding: "16px 28px",
  fontSize: "14px",
  fontWeight: 500,
  textDecoration: "none",
  border: "none",
  cursor: "pointer",
} as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Barre supérieure */}
      <header className="flex items-center justify-between border-b border-border px-6 py-5 sm:px-10 lg:px-16">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          Mathématiques · Physique
        </p>

        <a
          href="/contact"
          className="group flex items-center gap-2 text-sm transition-colors hover:text-accent"
        >
          Parlons de votre projet
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </a>
      </header>

      {/* Introduction */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-16 lg:py-24">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-9 bg-accent" />

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Cours particuliers · En ligne
            </p>
          </div>

          <h1 className="max-w-3xl text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Réussir en sciences.
            <br />

            <span className="font-serif italic text-accent">
              Comprendre en profondeur.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Un accompagnement individuel en mathématiques et en physique,
            du collège aux classes préparatoires. Une pédagogie exigeante,
            adaptée au niveau, aux objectifs et au rythme de chaque élève.
          </p>

          {/* Boutons principaux */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/contact"
              style={primaryButtonStyle}
              className="transition-colors duration-200 hover:!bg-[#625f49] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>Échanger sur vos objectifs</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="/parcours"
              className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full border border-border px-7 py-4 text-sm transition-all duration-200 hover:border-accent hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>Découvrir mon parcours</span>

              <span
                aria-hidden="true"
                className="text-accent transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>

          {/* Matières */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted">
            {["Mathématiques", "Physique", "Méthodologie"].map((subject) => (
              <span key={subject} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {subject}
              </span>
            ))}
          </div>
        </div>

        {/* Illustration mathématique */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-background-secondary p-7 sm:p-10 lg:p-12">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Carnet de recherche
              </p>

              <span className="font-mono text-[10px] text-muted">
                FIG. 001
              </span>
            </div>

            <div className="my-10 flex items-center justify-center">
              <svg
                viewBox="0 0 320 240"
                role="img"
                aria-label="Courbe mathématique représentée dans un repère"
                className="w-full max-w-sm"
              >
                <defs>
                  <pattern
                    id="mathematical-grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="#c9c2b4"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>

                <rect
                  x="20"
                  y="10"
                  width="280"
                  height="210"
                  rx="8"
                  fill="url(#mathematical-grid)"
                  opacity="0.7"
                />

                <path
                  d="M 30 175 H 292"
                  stroke="#77745a"
                  strokeWidth="1.2"
                />

                <path
                  d="M 160 205 V 20"
                  stroke="#77745a"
                  strokeWidth="1.2"
                />

                <path
                  d="M 286 169 L 294 175 L 286 181"
                  fill="none"
                  stroke="#77745a"
                  strokeWidth="1.2"
                />

                <path
                  d="M 154 28 L 160 20 L 166 28"
                  fill="none"
                  stroke="#77745a"
                  strokeWidth="1.2"
                />

                <path
                  d="M 35 65 C 80 195, 115 205, 160 175 S 245 40, 286 55"
                  fill="none"
                  stroke="#77745a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <circle cx="160" cy="175" r="4" fill="#77745a" />

                <text
                  x="270"
                  y="163"
                  fill="#77745a"
                  fontSize="11"
                  fontFamily="serif"
                  fontStyle="italic"
                >
                  x
                </text>

                <text
                  x="170"
                  y="32"
                  fill="#77745a"
                  fontSize="11"
                  fontFamily="serif"
                  fontStyle="italic"
                >
                  y
                </text>
              </svg>
            </div>

            <div className="border-t border-border pt-6">
              <p className="font-serif text-xl italic sm:text-2xl">
                « La méthode avant le résultat. »
              </p>

              <p className="mt-3 max-w-xs text-xs leading-6 text-muted">
                Développer les bons réflexes, structurer sa pensée et
                comprendre pourquoi une méthode fonctionne.
              </p>
            </div>
          </div>

          {/* Étiquette de formation */}
          <div className="absolute -bottom-5 -left-2 rounded-xl border border-border bg-surface px-5 py-4 shadow-sm sm:-left-5">
            <p className="text-[10px] uppercase tracking-[0.15em] text-muted">
              Formation scientifique
            </p>

            <p className="mt-1 text-sm font-medium">CentraleSupélec</p>
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-border px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10 lg:px-16">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="px-5 py-7 sm:px-8 sm:py-9"
            >
              <p className="font-serif text-3xl tracking-tight sm:text-4xl">
                {item.number}
              </p>

              <p className="mt-2 text-xs leading-6 text-muted sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Méthode pédagogique */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Une pédagogie structurée
            </p>

            <h2 className="mt-5 max-w-lg text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Apprendre à penser, pas seulement à appliquer.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-muted sm:text-base">
              L'objectif est de construire des bases solides, de développer
              le raisonnement et de rendre chaque élève progressivement
              autonome face aux exercices.
            </p>

            <a
              href="/methode"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-medium transition-colors hover:text-accent"
            >
              Découvrir ma méthode

              <span className="text-accent transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="group grid gap-4 py-7 sm:grid-cols-[60px_1fr] sm:gap-6 sm:py-8"
              >
                <p className="font-mono text-xs text-accent">
                  {pillar.number}
                </p>

                <div>
                  <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-muted">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="mx-6 mb-10 rounded-[1.75rem] bg-background-secondary px-6 py-12 sm:mx-10 sm:px-10 sm:py-14 lg:mx-16 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Premier échange
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Construisons un accompagnement adapté à vos objectifs.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
              Parlons du niveau de l'élève, de ses difficultés et de ses
              ambitions afin d'identifier ses besoins.
            </p>
          </div>

          <a
            href="/contact"
            style={primaryButtonStyle}
            className="transition-colors duration-200 hover:!bg-[#625f49] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span>Me contacter</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="flex flex-col justify-between gap-3 border-t border-border px-6 py-7 text-xs text-muted sm:flex-row sm:items-center sm:px-10 lg:px-16">
        <p>Ryan Kerrache — Cours particuliers</p>

        <p>Mathématiques · Physique · Méthodologie</p>

        <p>© 2026 Ryan Kerrache</p>
      </footer>
    </div>
  );
}