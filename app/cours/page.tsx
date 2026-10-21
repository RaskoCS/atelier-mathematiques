const levels = [
  {
    number: "01",
    level: "Collège",
    title: "Construire des bases solides",
    description:
      "Consolider les fondamentaux, acquérir de bons réflexes et développer une compréhension durable des notions mathématiques.",
    subjects: ["Calcul", "Géométrie", "Problèmes", "Préparation aux contrôles"],
    audience: "Pour gagner en confiance et en autonomie.",
  },
  {
    number: "02",
    level: "Lycée",
    title: "Approfondir et maîtriser le programme",
    description:
      "Comprendre les notions du programme, apprendre à structurer les raisonnements et s'entraîner sur des exercices de difficulté progressive.",
    subjects: [
      "Analyse",
      "Algèbre",
      "Probabilités",
      "Physique",
      "Préparation au bac",
    ],
    audience: "Pour progresser et préparer les échéances scolaires.",
  },
  {
    number: "03",
    level: "Classes préparatoires",
    title: "Développer un raisonnement exigeant",
    description:
      "Approfondir les concepts, travailler la rigueur des démonstrations et apprendre à aborder des problèmes complexes dans l'esprit des concours.",
    subjects: [
      "Mathématiques",
      "Physique",
      "Démonstrations",
      "Exercices de concours",
    ],
    audience: "Pour gagner en méthode et préparer les concours.",
  },
];

const formats = [
  {
    number: "01",
    title: "Revoir le cours",
    description:
      "Clarifier les notions importantes et identifier les points qui doivent être consolidés.",
  },
  {
    number: "02",
    title: "Travailler les exercices",
    description:
      "S'entraîner sur des exercices adaptés au niveau et aux objectifs de l'élève.",
  },
  {
    number: "03",
    title: "Préparer les échéances",
    description:
      "Organiser le travail en fonction des contrôles, examens ou concours à préparer.",
  },
];

export default function CoursPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* En-tête */}
      <header className="flex items-center justify-between border-b border-border px-6 py-5 sm:px-10 lg:px-16">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          Accompagnement · Les cours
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
            Mathématiques · Physique
          </p>
        </div>

        <h1 className="mt-8 max-w-4xl text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
          Des cours adaptés
          <br />
          <span className="font-serif italic text-accent">
            à chaque objectif.
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_0.65fr] md:gap-16">
          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Consolider ses connaissances, préparer un examen ou approfondir
            les notions scientifiques : chaque accompagnement est construit
            autour du niveau, des besoins et des ambitions de l'élève.
          </p>

          <div className="border-l border-border pl-6">
            <p className="font-serif text-2xl italic leading-snug">
              Une compréhension solide, une méthode rigoureuse et un travail
              adapté aux objectifs.
            </p>
          </div>
        </div>
      </section>

      {/* Niveaux */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Les niveaux
            </p>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Un accompagnement à chaque étape.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
              Le contenu des séances dépend du programme suivi, des acquis
              de l'élève et des objectifs définis ensemble.
            </p>
          </div>

          <div className="mt-14 space-y-5">
            {levels.map((level) => (
              <article
                key={level.number}
                className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-sm sm:p-9"
              >
                <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">
                        {level.number}
                      </span>

                      <span className="h-px w-7 bg-border" />

                      <p className="text-xs uppercase tracking-[0.15em] text-muted">
                        {level.level}
                      </p>
                    </div>

                    <h3 className="mt-5 max-w-md text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                      {level.title}
                    </h3>

                    <p className="mt-5 text-sm leading-7 text-muted">
                      {level.audience}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm leading-7 text-muted">
                      {level.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {level.subjects.map((subject) => (
                        <span
                          key={subject}
                          className="rounded-full border border-border px-3 py-2 text-xs text-muted transition-colors group-hover:border-accent/40"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>

                    <a
                      href={`/contact?niveau=${encodeURIComponent(level.level)}`}
                      className="group/link mt-7 inline-flex items-center gap-3 text-sm font-medium transition-colors hover:text-accent"
                    >
                      Discuter de ce niveau

                      <span className="text-accent transition-transform duration-200 group-hover/link:translate-x-1">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Formats de cours */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Les séances
            </p>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Du cours à la maîtrise.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
              Selon les besoins, une séance peut privilégier la compréhension
              du cours, l'entraînement ou la préparation d'une échéance.
            </p>

            <a
              href="/methode"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-medium hover:text-accent"
            >
              Découvrir ma méthode

              <span className="text-accent transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {formats.map((format) => (
              <article
                key={format.number}
                className="grid gap-4 py-7 sm:grid-cols-[55px_1fr] sm:gap-6 sm:py-8"
              >
                <p className="font-mono text-xs text-accent">
                  {format.number}
                </p>

                <div>
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                    {format.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                    {format.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modalités */}
      <section className="bg-background-secondary px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-3">
          <article>
            <p className="font-serif text-2xl italic">01</p>
            <h3 className="mt-4 text-lg font-medium">Cours en ligne</h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              Des séances à distance, depuis un environnement de travail
              adapté aux besoins de l'élève.
            </p>
          </article>

          <article>
            <p className="font-serif text-2xl italic">02</p>
            <h3 className="mt-4 text-lg font-medium">Suivi personnalisé</h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              Un contenu et un rythme adaptés aux objectifs et aux difficultés
              rencontrées.
            </p>
          </article>

          <article>
            <p className="font-serif text-2xl italic">03</p>
            <h3 className="mt-4 text-lg font-medium">Objectifs définis ensemble</h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              Un premier échange permet de clarifier les besoins avant de
              définir les priorités de travail.
            </p>
          </article>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="mx-6 my-10 rounded-[1.75rem] border border-border bg-surface px-6 py-12 sm:mx-10 sm:px-10 sm:py-14 lg:mx-16 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Premier échange
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Quel accompagnement correspond à vos besoins ?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Présentez-moi le niveau de l'élève, ses objectifs et les
              difficultés rencontrées afin que nous puissions en discuter.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex min-h-[56px] shrink-0 items-center justify-center gap-4 rounded-full bg-[#292820] px-7 py-4 text-sm font-medium text-[#f7f4ed] transition-colors hover:bg-[#625f49]"
          >
            <span>Parlons de vos objectifs</span>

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