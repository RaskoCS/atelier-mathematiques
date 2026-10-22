import Link from "next/link";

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
      "J'ai suivi une classe préparatoire scientifique, d'abord en PCSI, puis en PSI*. Major de ma classe, notamment en mathématiques et en physique, j'y ai appris à travailler avec méthode, à approfondir les notions et à aborder des problèmes complexes avec rigueur.",
    tag: "PCSI · PSI*",
  },
  {
    number: "03",
    period: "Concours",
    title: "Transformer le travail en résultats",
    subtitle: "Concours des grandes écoles scientifiques",
    description:
      "J'ai été admis à Mines Paris, à CentraleSupélec et à l'ENS Paris-Saclay. J'ai également été admissible à l'ENS Ulm à deux reprises. Ces résultats témoignent de mon parcours académique et de ma connaissance concrète des exigences des concours scientifiques.",
    tag: "Mines Paris · CentraleSupélec · ENS Paris-Saclay",
  },
  {
    number: "04",
    period: "École d'ingénieurs",
    title: "Approfondir les sciences et leurs applications",
    subtitle: "CentraleSupélec · Université Paris-Saclay",
    description:
      "J'ai choisi CentraleSupélec pour poursuivre ma formation scientifique et développer une approche à la fois théorique et appliquée. J'y approfondis les mathématiques, les méthodes quantitatives et la résolution de problèmes complexes.",
    tag: "Formation d'ingénieur",
  },
  {
    number: "05",
    period: "Recherche",
    title: "Mettre les mathématiques au service de problèmes concrets",
    subtitle: "Centre de Modélisation Mathématique · Santiago, Chili",
    description:
      "Dans le cadre de mon stage de recherche, je travaille sur des méthodes mathématiques d'optimisation appliquées à la finance. Mes travaux portent notamment sur l'optimisation sous contraintes probabilistes et la gestion dynamique de portefeuilles, avec une attention particulière portée à l'incertitude et au risque.",
    tag: "Mathématiques appliquées · Finance",
  },
];

const strengths = [
  {
    number: "01",
    title: "Une expérience directe des concours",
    description:
      "Je connais les exigences des classes préparatoires et les difficultés rencontrées face aux exercices et aux épreuves. Je peux ainsi aider les élèves à comprendre ce qui est attendu et à s'y préparer efficacement.",
  },
  {
    number: "02",
    title: "Comprendre plutôt que réciter",
    description:
      "Mon parcours m'a appris à relier les concepts, à comprendre les démonstrations et à construire un raisonnement. L'objectif est de maîtriser les idées pour pouvoir les réutiliser dans des situations nouvelles.",
  },
  {
    number: "03",
    title: "Une approche adaptée à chaque élève",
    description:
      "Chaque élève a ses propres difficultés et ses propres objectifs. Je cherche à identifier ses besoins pour travailler les notions, les méthodes et les réflexes qui lui permettront de progresser durablement.",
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

        <Link
          href="/contact"
          className="group flex items-center gap-2 text-sm transition-colors hover:text-accent"
        >
          Parlons de votre projet
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            ↗
          </span>
        </Link>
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

          <div className="border-l border-accent/50 pl-6">
            <p className="font-serif text-2xl italic leading-snug">
              « Comprendre pourquoi une méthode fonctionne, c'est apprendre
              à la réutiliser. »
            </p>
          </div>
        </div>

        {/* Repères académiques discrets */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-border pt-7 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="font-serif text-xl italic text-accent">
              Excellence académique
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Major de classe en mathématiques et en physique
            </p>
          </div>

          <div>
            <p className="font-serif text-xl italic text-accent">
              CentraleSupélec
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              École d'ingénieurs · Université Paris-Saclay
            </p>
          </div>

          <div>
            <p className="font-serif text-xl italic text-accent">
              Expérience pédagogique
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Plus de 800 heures de cours particuliers
            </p>
          </div>
        </div>
      </section>

      {/* Chronologie */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Les étapes clés
            </p>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Un parcours construit étape par étape.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
              De la formation scientifique à la recherche, chaque étape a
              renforcé ma capacité à analyser un problème, à raisonner avec
              rigueur et à trouver une méthode adaptée.
            </p>
          </div>

          <div className="relative mt-16">
            {/* Ligne verticale de la chronologie */}
            <div className="absolute bottom-8 left-[15px] top-3 hidden w-px bg-border sm:block" />

            {milestones.map((milestone) => (
              <article
                key={milestone.number}
                className="group relative grid gap-5 border-t border-border py-9 sm:grid-cols-[90px_1fr] sm:gap-8 sm:py-12"
              >
                <div className="relative">
                  <div className="flex items-center gap-3 sm:block">
                    <span className="relative z-10 flex h-[31px] w-[31px] items-center justify-center rounded-full border border-border bg-surface font-mono text-[10px] text-accent transition-colors duration-200 group-hover:border-accent group-hover:bg-background">
                      {milestone.number}
                    </span>

                    <p className="text-xs text-muted sm:mt-4">
                      {milestone.period}
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-[1fr_0.55fr] lg:gap-12">
                  <div>
                    <h3 className="max-w-xl text-2xl font-medium leading-snug tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-3xl">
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
                    <span className="inline-flex max-w-full items-center gap-2 border-b border-accent/40 pb-2 text-xs leading-5 text-foreground">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {milestone.tag}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
                Un cours ne consiste pas simplement à terminer un exercice.
                Il s'agit aussi de comprendre les étapes du raisonnement,
                de savoir reproduire la démarche et de devenir progressivement
                autonome.
              </p>

              <Link
                href="/methode"
                className="group mt-8 inline-flex items-center gap-3 text-sm font-medium transition-colors hover:text-accent"
              >
                Découvrir ma méthode pédagogique

                <span className="text-accent transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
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
      <section className="mx-6 mb-10 rounded-2xl border border-border bg-surface px-6 py-12 sm:mx-10 sm:px-10 sm:py-14 lg:mx-16 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Parlons de vos objectifs
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Un accompagnement adapté au niveau de chaque élève.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Présentez-moi votre situation et vos objectifs afin que nous
              puissions réfléchir ensemble à la meilleure manière d'avancer.
            </p>
          </div>

          <Link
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
          </Link>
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