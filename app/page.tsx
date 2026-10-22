const highlights = [
  {
    number: "800+",
    label: "heures de cours dispensées",
  },
  {
    number: "CentraleSupélec",
    label: "étudiant ingénieur",
  },
  {
    number: "Prépa scientifique",
    label: "major de classe",
  },
];

const pillars = [
  {
    number: "01",
    title: "Comprendre",
    description:
      "Je vous aide à assimiler les notions en profondeur pour dépasser l'apprentissage mécanique des formules et comprendre réellement ce que vous faites.",
  },
  {
    number: "02",
    title: "Raisonner",
    description:
      "Nous apprenons à analyser un problème, à identifier les outils pertinents et à construire un raisonnement rigoureux, étape par étape.",
  },
  {
    number: "03",
    title: "Progresser",
    description:
      "Je vous transmets des méthodes de travail efficaces pour gagner en autonomie, aborder les exercices avec confiance et progresser durablement.",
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
            Je propose un accompagnement individuel en mathématiques et en
            physique, du collège aux classes préparatoires. Mon objectif :
            vous aider à comprendre en profondeur, à développer un raisonnement
            rigoureux et à atteindre vos objectifs, avec une méthode adaptée à
            votre niveau et à vos ambitions.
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

        {/* Illustration mathématique : formules au premier plan */}
        <div className="relative mx-auto w-full max-w-xl py-5 sm:py-8">
          <div className="relative isolate min-h-[440px] overflow-hidden rounded-[2rem] border border-border bg-background-secondary sm:min-h-[500px]">
            {/* Graphique en arrière-plan */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.22]"
            >
              <svg
                viewBox="0 0 320 280"
                className="w-[95%] max-w-md"
                fill="none"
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
                      stroke="#77745a"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>

                <rect
                  x="10"
                  y="10"
                  width="300"
                  height="260"
                  rx="8"
                  fill="url(#mathematical-grid)"
                />

                <path
                  d="M 25 190 H 300 M 160 255 V 20"
                  stroke="#77745a"
                  strokeWidth="1.5"
                />

                <path
                  d="M 291 184 L 301 190 L 291 196 M 154 28 L 160 18 L 166 28"
                  stroke="#77745a"
                  strokeWidth="1.5"
                />

                <path
                  d="M 25 65 C 80 220 115 225 160 190 S 245 45 295 65"
                  stroke="#77745a"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <path
                  d="M 25 230 Q 160 -20 295 230"
                  stroke="#77745a"
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                />
              </svg>
            </div>

            {/* En-tête */}
            <div className="relative z-10 flex items-center justify-between border-b border-border/70 px-6 py-5 sm:px-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                Carnet de recherche
              </p>

              <span className="font-mono text-[10px] text-muted">
                FIG. 001
              </span>
            </div>

            {/* Formules au premier plan */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-20 select-none"
            >
              <span className="absolute left-[7%] top-[19%] rotate-[-8deg] font-serif text-2xl text-[#514e3c] sm:text-3xl">
                ∫ f(x) dx
              </span>

              <span className="absolute right-[7%] top-[23%] rotate-[6deg] font-serif text-xl text-[#514e3c] sm:text-2xl">
                E = mc²
              </span>

              <span className="absolute left-[10%] top-[43%] rotate-[4deg] font-serif text-lg text-[#514e3c] sm:text-xl">
                ∇ · E = ρ / ε₀
              </span>

              <span className="absolute right-[8%] top-[51%] rotate-[-7deg] font-serif text-2xl text-[#514e3c] sm:text-3xl">
                F = ma
              </span>

              <span className="absolute bottom-[25%] left-[12%] rotate-[-5deg] font-serif text-xl text-[#514e3c] sm:text-2xl">
                ∑ xᵢ²
              </span>

              <span className="absolute bottom-[20%] right-[8%] rotate-[5deg] font-serif text-lg text-[#514e3c] sm:text-xl">
                P(A ∩ B)
              </span>

              <span className="absolute bottom-[10%] left-[34%] rotate-[-3deg] font-serif text-lg text-[#514e3c] sm:text-xl">
                f′(x) = lim
              </span>
            </div>

            {/* Signature éditoriale en bas */}
            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-border/70 bg-background-secondary/90 px-6 py-5 backdrop-blur-[2px] sm:px-8">
              <p className="font-serif text-xl italic sm:text-2xl">
                « La méthode avant le résultat. »
              </p>

              <p className="mt-2 max-w-xs text-xs leading-6 text-muted">
                Comprendre les concepts, relier les idées et construire un
                raisonnement rigoureux.
              </p>
            </div>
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
              <p
                className={`font-serif tracking-tight ${
                  item.number === "CentraleSupélec"
                    ? "text-2xl sm:text-3xl"
                    : item.number === "Prépa scientifique"
                      ? "text-xl sm:text-2xl"
                      : "text-3xl sm:text-4xl"
                }`}
              >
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
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Introduction de la section */}
          <div className="max-w-xl lg:sticky lg:top-12 lg:self-start">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" />
              Une pédagogie structurée
            </p>

            <h2 className="mt-6 text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl">
              Apprendre à penser,
              <br />
              <span className="font-serif italic text-accent">
                pas seulement à appliquer.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-muted sm:text-base">
              Je ne cherche pas seulement à vous aider à réussir le prochain
              exercice. Je veux vous donner les outils pour comprendre les
              notions, structurer votre raisonnement et devenir progressivement
              autonome.
            </p>

            <a
              href="/methode"
              className="group mt-9 inline-flex min-h-11 items-center gap-3 border-b border-border pb-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Découvrir ma méthode

              <span className="text-accent transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>

            <div className="mt-12 hidden border-t border-border pt-5 lg:block">
              <p className="text-xs leading-6 text-muted">
                Une approche fondée sur la compréhension, la rigueur et
                l'autonomie.
              </p>
            </div>
          </div>

          {/* Les trois piliers */}
          <div className="border-t border-border">
            {pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="group grid gap-4 border-b border-border py-8 sm:grid-cols-[56px_1fr] sm:gap-7 sm:py-10 lg:py-12"
              >
                <p className="pt-1 font-mono text-xs tracking-wider text-accent">
                  {pillar.number}
                </p>

                <div>
                  <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:leading-8">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="mx-6 mb-10 rounded-[1.75rem] bg-background-secondary px-6 py-12 sm:mx-10 sm:px-10 sm:py-14 lg:mx-16 lg:px-16 lg:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Premier échange
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Construisons un accompagnement adapté à vos objectifs.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
              Parlons de votre niveau, de vos difficultés et de vos ambitions
              pour définir ensemble un accompagnement adapté à vos besoins.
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