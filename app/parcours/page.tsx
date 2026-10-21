const milestones = [
  {
    number: "01",
    period: "Lycée",
    title: "Les premières bases scientifiques",
    subtitle: "Lycée Paul Doumer · Le Perreux-sur-Marne",
    description:
      "J'ai obtenu mon baccalauréat avec la mention Très Bien, après un parcours orienté vers les sciences. Cette première étape a confirmé mon intérêt pour les mathématiques et la physique.",
    tag: "Baccalauréat · Mention Très Bien",
  },
  {
    number: "02",
    period: "Classes préparatoires",
    title: "Apprendre la rigueur et le raisonnement",
    subtitle: "Lycée Marcelin Berthelot · Saint-Maur-des-Fossés",
    description:
      "J'ai suivi une classe préparatoire scientifique, d'abord en PCSI, puis en PSI*. Cette formation m'a appris à travailler avec méthode, à approfondir les notions et à aborder des problèmes complexes avec rigueur.",
    tag: "Major de classe en mathématiques et en physique",
  },
  {
    number: "03",
    period: "Concours",
    title: "Transformer le travail en résultats",
    subtitle: "Concours des grandes écoles scientifiques",
    description:
      "J'ai été admissible aux concours de plusieurs grandes écoles scientifiques, notamment l'ENS, CentraleSupélec et les Mines. J'ai également été admissible à l'ENS Ulm à deux reprises. Ces années m'ont donné une connaissance concrète des exigences des concours et de la préparation qu'ils nécessitent.",
    tag: "ENS Ulm · Double admissibilité",
  },
  {
    number: "04",
    period: "École d'ingénieurs",
    title: "Approfondir les sciences et leurs applications",
    subtitle: "CentraleSupélec · Université Paris-Saclay",
    description:
      "J'ai choisi CentraleSupélec pour poursuivre ma formation scientifique et développer une approche à la fois théorique et appliquée. J'y ai approfondi les mathématiques, les méthodes quantitatives et la résolution de problèmes complexes.",
    tag: "Formation d'ingénieur",
  },
  {
    number: "05",
    period: "Recherche",
    title: "Mettre les mathématiques au service de problèmes concrets",
    subtitle: "Centre de Modélisation Mathématique · Santiago, Chili",
    description:
      "Dans le cadre de mon stage de recherche, je travaille sur des méthodes mathématiques d'optimisation appliquées à la finance. L'objectif est notamment d'étudier comment prendre des décisions d'investissement en tenant compte de l'incertitude et du risque.",
    tag: "Mathématiques appliquées · Finance",
  },
];

const strengths = [
  {
    number: "01",
    title: "Une expérience directe des concours",
    description:
      "Je connais les exigences des classes préparatoires et les difficultés rencontrées face aux exercices et aux épreuves.",
  },
  {
    number: "02",
    title: "Une compréhension en profondeur",
    description:
      "Mon parcours m'a appris à relier les concepts, à comprendre les démonstrations et à construire un raisonnement plutôt qu'à appliquer des recettes.",
  },
  {
    number: "03",
    title: "Une approche adaptée à chaque élève",
    description:
      "Je cherche à identifier les difficultés propres à chacun pour travailler les notions, les méthodes et les réflexes qui lui permettront de progresser.",
  },
];

export default function ParcoursPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* En-tête */}
      <header className="flex items-center justify-between border-b border-border px-6 py-5 sm:px-10 lg:px-16">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          À propos · Mon parcours
        </p>

        <a
          href="/contact"
          className="group flex items-center gap-2 text-sm transition-colors hover:text-accent"
        >
          Parlons de votre projet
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
            Du lycée à la recherche
          </p>
        </div>

        <h1 className="mt-8 max-w-4xl text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
          Un parcours scientifique,
          <br />
          <span className="font-serif italic text-accent">
            une méthode à transmettre.
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_0.7fr] md:gap-16">
          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
            De la classe préparatoire à CentraleSupélec, puis à la recherche
            en mathématiques appliquées, mon parcours m'a appris que la
            réussite scientifique repose autant sur la compréhension que
            sur la méthode et la régularité du travail.
          </p>

          <div className="border-l border-border pl-6">
            <p className="font-serif text-2xl italic leading-snug">
              « Comprendre pourquoi une méthode fonctionne, c'est apprendre
              à la réutiliser. »
            </p>
          </div>
        </div>
      </section>

      {/* Repères académiques */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-border px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10 lg:px-16">
          <div className="px-5 py-8 sm:px-8 sm:py-10">
            <p className="font-serif text-3xl sm:text-4xl">Très Bien</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Mention obtenue au baccalauréat
            </p>
          </div>

          <div className="px-5 py-8 sm:px-8 sm:py-10">
            <p className="font-serif text-3xl sm:text-4xl">2×</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Admissible à l'ENS Ulm
            </p>
          </div>

          <div className="px-5 py-8 sm:px-8 sm:py-10">
            <p className="font-serif text-3xl sm:text-4xl">800+</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Heures de cours particuliers dispensées
            </p>
          </div>
        </div>
      </section>

      {/* Chronologie */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Les étapes clés
          </p>

          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Un parcours construit étape par étape.
          </h2>

          <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
            Chaque étape m'a apporté de nouvelles compétences et une
            compréhension plus précise des exigences scientifiques.
          </p>
        </div>

        <div className="mt-16">
          {milestones.map((milestone, index) => (
            <article
              key={milestone.number}
              className="group grid gap-5 border-t border-border py-9 sm:grid-cols-[90px_1fr] sm:gap-8 sm:py-12"
            >
              <div>
                <p className="font-mono text-xs text-accent">
                  {milestone.number}
                </p>

                <p className="mt-3 text-xs text-muted">
                  {milestone.period}
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-[1fr_0.7fr] lg:gap-12">
                <div>
                  <h3 className="max-w-xl text-2xl font-medium leading-snug tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {milestone.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-muted sm:text-sm">
                    {milestone.subtitle}
                  </p>

                  <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                    {milestone.description}
                  </p>
                </div>

                <div className="flex items-start lg:justify-end">
                  <span className="inline-flex max-w-full rounded-full border border-border bg-surface px-4 py-2 text-xs leading-5 text-foreground">
                    {milestone.tag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Le lien avec l'enseignement */}
      <section className="bg-background-secondary px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Pourquoi enseigner ?
          </p>

          <div className="mt-6 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <h2 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Transmettre ce que les études m'ont appris.
            </h2>

            <div>
              <p className="text-base leading-8 text-muted">
                Au fil de mon parcours, j'ai appris à décomposer des problèmes
                difficiles, à identifier les idées essentielles et à travailler
                avec méthode. Ce sont des compétences que je souhaite
                transmettre à mes élèves.
              </p>

              <p className="mt-6 text-base leading-8 text-muted">
                L'objectif d'un cours n'est pas simplement de terminer un
                exercice. Il est aussi de comprendre les étapes du raisonnement,
                de savoir reproduire la démarche et de devenir progressivement
                autonome.
              </p>

              <a
                href="/methode"
                className="group mt-8 inline-flex items-center gap-3 text-sm font-medium transition-colors hover:text-accent"
              >
                Découvrir ma méthode pédagogique

                <span className="text-accent transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Ce que je souhaite transmettre
          </p>

          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Une expérience au service de la progression.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {strengths.map((strength) => (
            <article
              key={strength.number}
              className="border-t border-border pt-6"
            >
              <p className="font-mono text-xs text-accent">
                {strength.number}
              </p>

              <h3 className="mt-5 text-xl font-medium leading-snug">
                {strength.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                {strength.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="mx-6 mb-10 rounded-[1.75rem] bg-surface px-6 py-12 sm:mx-10 sm:px-10 sm:py-14 lg:mx-16 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Parlons de vos objectifs
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Un accompagnement adapté au niveau de chaque élève.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Présentez-moi votre situation et vos objectifs pour que nous
              puissions réfléchir ensemble à la meilleure manière d'avancer.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex min-h-[56px] shrink-0 items-center justify-center gap-4 rounded-full bg-[#292820] px-7 py-4 text-sm font-medium text-[#f7f4ed] transition-colors hover:bg-[#625f49]"
          >
            <span>Me contacter</span>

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