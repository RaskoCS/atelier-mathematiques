const steps = [
  {
    number: "01",
    title: "Faire le point",
    subtitle: "Comprendre les besoins",
    description:
      "Nous commençons par identifier les acquis, les difficultés et les objectifs de l'élève. Cela permet de distinguer les lacunes de fond des difficultés liées à la méthode ou au manque d'entraînement.",
    details: ["Évaluer les acquis", "Identifier les blocages", "Définir les priorités"],
  },
  {
    number: "02",
    title: "Comprendre",
    subtitle: "Construire des bases solides",
    description:
      "Nous reprenons les notions nécessaires en privilégiant l'intuition, les explications et les liens entre les concepts. L'objectif est de comprendre pourquoi une méthode fonctionne, et pas seulement de retenir une formule.",
    details: ["Clarifier le cours", "Expliquer les raisonnements", "Relier les notions"],
  },
  {
    number: "03",
    title: "S'entraîner",
    subtitle: "Passer de la théorie à la pratique",
    description:
      "Nous travaillons sur des exercices adaptés au niveau et aux objectifs. Je guide l'élève lorsque cela est nécessaire, tout en lui laissant le temps de chercher et de construire son propre raisonnement.",
    details: ["Exercices progressifs", "Indices ciblés", "Correction détaillée"],
  },
  {
    number: "04",
    title: "Devenir autonome",
    subtitle: "Savoir raisonner seul",
    description:
      "Nous revenons sur les erreurs, les méthodes utilisées et les réflexes à acquérir. L'élève apprend progressivement à reconnaître les types de problèmes et à choisir lui-même les outils pertinents.",
    details: ["Analyser ses erreurs", "Consolider les méthodes", "Préparer les échéances"],
  },
];

const principles = [
  {
    number: "01",
    title: "Un cours adapté à l'élève",
    description:
      "Le contenu et le rythme évoluent selon le niveau, les difficultés rencontrées et les objectifs visés.",
  },
  {
    number: "02",
    title: "Le raisonnement avant la recette",
    description:
      "Les formules sont utiles, mais leur compréhension permet de savoir quand et comment les appliquer.",
  },
  {
    number: "03",
    title: "L'erreur comme outil de progression",
    description:
      "Une erreur bien analysée révèle souvent une notion à consolider ou une méthode à retravailler.",
  },
];

export default function MethodePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* En-tête */}
      <header className="flex items-center justify-between border-b border-border px-6 py-5 sm:px-10 lg:px-16">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          Pédagogie · Ma méthode
        </p>

        <a
          href="/contact"
          className="group flex items-center gap-2 text-sm transition-colors hover:text-accent"
        >
          Parlons de vos objectifs
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            ↗
          </span>
        </a>
      </header>

      {/* Introduction */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="flex items-center gap-3">
          <span className="h-px w-9 bg-accent" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Une approche personnalisée
          </p>
        </div>

        <h1 className="mt-8 max-w-4xl text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
          Comprendre avant d'appliquer.
          <br />
          <span className="font-serif italic text-accent">
            Raisonner pour progresser.
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_0.7fr] md:gap-16">
          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Chaque élève a ses propres difficultés, ses points forts et ses
            objectifs. Mon approche consiste à adapter le cours à sa situation,
            en combinant explications, exercices guidés et travail autonome
            pour construire des progrès durables.
          </p>

          <div className="flex items-start gap-4 border-l border-border pl-6">
            <span className="font-serif text-3xl italic text-accent">“</span>
            <div>
              <p className="font-serif text-2xl italic leading-snug">
                Le but n'est pas seulement de trouver la réponse, mais de
                comprendre comment y parvenir.
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.15em] text-muted">
                Ma philosophie pédagogique
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Les quatre étapes */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Le déroulement de l'accompagnement
            </p>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Une progression construite ensemble.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
              Le déroulement varie selon les besoins. Ces quatre étapes
              donnent un cadre de travail, que nous adaptons au fil des séances.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {steps.map((step) => (
              <article
                key={step.number}
                className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-sm sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">
                    ÉTAPE {step.number}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border font-serif text-lg text-accent transition-colors group-hover:bg-background-secondary">
                    →
                  </span>
                </div>

                <p className="mt-7 text-xs uppercase tracking-[0.15em] text-muted">
                  {step.subtitle}
                </p>

                <h3 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {step.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {step.details.map((detail) => (
                    <span
                      key={detail}
                      className="rounded-full border border-border px-3 py-2 text-xs text-muted"
                    >
                      {detail}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principes pédagogiques */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Les principes
            </p>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Une exigence adaptée à chacun.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
              L'objectif est de trouver le bon équilibre entre exigence
              scientifique, accompagnement personnalisé et autonomie.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="grid gap-4 py-7 sm:grid-cols-[55px_1fr] sm:gap-6 sm:py-8"
              >
                <p className="font-mono text-xs text-accent">
                  {principle.number}
                </p>

                <div>
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                    {principle.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                    {principle.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Adaptation aux objectifs */}
      <section className="bg-background-secondary px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Des objectifs différents
          </p>

          <h2 className="mt-5 max-w-3xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Un accompagnement adapté à chaque étape.
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Consolider les bases",
                description:
                  "Reprendre les notions essentielles et combler les lacunes.",
              },
              {
                title: "Améliorer ses résultats",
                description:
                  "Mieux comprendre les exercices et préparer les contrôles.",
              },
              {
                title: "Gagner en méthode",
                description:
                  "Organiser son travail et construire un raisonnement rigoureux.",
              },
              {
                title: "Préparer les concours",
                description:
                  "Approfondir les notions et s'entraîner sur des problèmes exigeants.",
              },
            ].map((goal, index) => (
              <article
                key={goal.title}
                className="rounded-xl border border-border/80 bg-surface/70 p-5 transition-colors hover:bg-surface"
              >
                <p className="font-mono text-xs text-accent">
                  0{index + 1}
                </p>

                <h3 className="mt-5 text-lg font-medium leading-snug">
                  {goal.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {goal.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="mx-6 my-10 rounded-[1.75rem] border border-border bg-surface px-6 py-12 sm:mx-10 sm:px-10 sm:py-14 lg:mx-16 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Faisons le point
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Parlons du niveau et des objectifs de votre enfant.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Un premier échange permettra de comprendre les besoins de l'élève
              et d'envisager un accompagnement adapté.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex min-h-[56px] shrink-0 items-center justify-center gap-4 rounded-full bg-[#292820] px-7 py-4 text-sm font-medium text-[#f7f4ed] transition-colors hover:bg-[#625f49]"
          >
            <span>Échanger sur vos objectifs</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              ↗
            </span>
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