import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Faire le point",
    subtitle: "Comprendre les besoins",
    description:
      "Nous commençons par échanger sur la situation de l'élève, ses résultats, ses difficultés et ses objectifs. Lors des premières séances, j'observe sa manière de travailler afin de distinguer les lacunes de fond des difficultés de méthode ou du manque d'entraînement.",
    details: [
      "Évaluer les acquis",
      "Identifier les blocages",
      "Définir les priorités",
    ],
  },
  {
    number: "02",
    title: "Construire un plan de travail",
    subtitle: "Définir une progression adaptée",
    description:
      "À partir des difficultés identifiées, nous organisons le travail en fonction du niveau de l'élève, de ses besoins et de ses échéances. Nous déterminons les notions à reprendre, les méthodes à consolider et les exercices à travailler en priorité.",
    details: [
      "Fixer des objectifs",
      "Prioriser les notions",
      "Adapter le rythme",
    ],
  },
  {
    number: "03",
    title: "Comprendre et s'entraîner",
    subtitle: "Passer de la théorie à la pratique",
    description:
      "Nous alternons explications, exercices guidés et recherche personnelle. Je prends le temps de détailler les raisonnements et de montrer pourquoi une méthode fonctionne. L'élève apprend progressivement à mobiliser ses connaissances face à des problèmes variés.",
    details: [
      "Clarifier le cours",
      "Travailler les exercices",
      "Analyser les erreurs",
    ],
  },
  {
    number: "04",
    title: "Devenir autonome",
    subtitle: "Savoir raisonner seul",
    description:
      "L'élève participe activement aux séances : il explique sa démarche, propose des solutions et, s'il possède un dispositif d'écriture compatible, rédige lui-même sur le support partagé. Nous revenons sur les erreurs et les méthodes utilisées pour qu'il apprenne progressivement à résoudre les problèmes de manière autonome.",
    details: [
      "Participer aux corrections",
      "Consolider les méthodes",
      "Préparer les échéances",
    ],
  },
];

const goals = [
  {
    number: "01",
    title: "Consolider les bases",
    description:
      "Reprendre les notions essentielles, combler les lacunes et retrouver des bases solides pour aborder la suite sereinement.",
  },
  {
    number: "02",
    title: "Améliorer ses résultats",
    description:
      "Mieux comprendre les exercices, gagner en précision et se préparer efficacement aux contrôles et aux examens.",
  },
  {
    number: "03",
    title: "Gagner en méthode",
    description:
      "Organiser son travail, structurer sa rédaction et construire un raisonnement rigoureux face à un problème.",
  },
  {
    number: "04",
    title: "Préparer les concours",
    description:
      "Approfondir les notions, travailler sur des exercices exigeants et développer les réflexes nécessaires aux épreuves.",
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

        <Link
          href="/contact"
          className="group flex items-center gap-2 text-sm transition-colors hover:text-accent"
        >
          Parlons de vos objectifs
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
            objectifs. Mon approche consiste à comprendre sa situation, à
            définir des priorités et à l'accompagner progressivement vers
            davantage de maîtrise et d'autonomie.
            <br />
            <br />
            Les cours se déroulent en ligne, dans un environnement de travail
            interactif qui permet de détailler les raisonnements, de travailler
            sur les exercices et d'échanger en direct.
          </p>

          <div className="flex items-start gap-4 border-l border-accent/50 pl-6">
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

      {/* Les cours en ligne */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Colonne de gauche */}
            <div className="lg:sticky lg:top-10 lg:self-start">
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-accent" />

                <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                  Un cours interactif à distance
                </p>
              </div>

              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                En ligne,
                <br />

                <span className="font-serif italic text-accent">
                  comme au tableau.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-muted">
                Tous mes cours se déroulent en ligne. Pour conserver la
                précision du travail écrit et la qualité des explications,
                j'utilise une tablette graphique qui me permet d'écrire
                directement sur un support partagé avec l'élève.
              </p>

              <p className="mt-4 max-w-xl text-base leading-8 text-muted">
                Les calculs, les démonstrations, les schémas et les corrections
                apparaissent en direct pendant que je les explique. L'élève
                peut suivre chaque étape du raisonnement, poser ses questions
                et intervenir dès qu'une notion mérite d'être approfondie.
              </p>

              <p className="mt-4 max-w-xl text-base leading-8 text-muted">
                L'objectif est de retrouver à distance ce qui fait la qualité
                d'un cours de mathématiques ou de physique : un échange vivant,
                un raisonnement détaillé et un travail écrit précis.
              </p>
            </div>

            {/* Colonne de droite */}
            <div className="border-t border-border lg:border-l lg:border-t-0 lg:pl-8">
              <article className="border-b border-border py-5 first:pt-0 sm:py-6">
                <p className="font-mono text-xs text-accent">01</p>

                <h3 className="mt-3 text-xl font-medium">
                  Tout est écrit en direct
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Grâce à ma tablette graphique, je peux rédiger les calculs,
                  détailler les démonstrations et annoter les exercices au
                  fur et à mesure. L'élève voit la construction de la solution
                  plutôt que de découvrir uniquement un résultat final.
                </p>
              </article>

              <article className="border-b border-border py-5 sm:py-6">
                <p className="font-mono text-xs text-accent">02</p>

                <h3 className="mt-3 text-xl font-medium">
                  L'élève suit et participe
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Le support partagé permet de suivre les explications pendant
                  toute la séance. Nous pouvons reprendre une étape, annoter
                  un raisonnement ou corriger un exercice ensemble. L'élève
                  reste acteur de son apprentissage.
                </p>
              </article>

              <article className="border-b border-border py-5 sm:py-6">
                <p className="font-mono text-xs text-accent">03</p>

                <h3 className="mt-3 text-xl font-medium">
                  L'élève peut également écrire
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Si l'élève possède une tablette graphique, un stylet ou
                  un autre dispositif d'écriture compatible avec son
                  ordinateur, il peut lui aussi rédiger sur le support partagé.
                  Il peut ainsi présenter ses calculs, proposer une solution
                  et détailler son raisonnement pendant le cours.
                </p>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Cet équipement est facultatif : il n'est pas nécessaire
                  d'avoir une tablette graphique pour suivre les séances.
                  Nous adaptons le fonctionnement du cours au matériel
                  disponible.
                </p>
              </article>

              <article className="py-5 sm:py-6">
                <p className="font-mono text-xs text-accent">04</p>

                <h3 className="mt-3 text-xl font-medium">
                  Un cadre pratique pour les familles
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Les cours en ligne évitent les déplacements et facilitent
                  l'organisation des séances. L'élève peut travailler depuis
                  chez lui, avec son ordinateur et une connexion Internet,
                  dans un environnement familier.
                </p>
              </article>
            </div>
          </div>

          {/* Prérequis techniques */}
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-sm leading-7 text-muted">
              <span className="font-medium text-foreground">
                Pour commencer :
              </span>{" "}
              un ordinateur, une connexion Internet stable, un micro et un
              casque ou des écouteurs suffisent. Une tablette graphique ou
              un stylet côté élève peut rendre les échanges écrits encore
              plus interactifs, mais cet équipement reste facultatif.
            </p>
          </div>
        </div>
      </section>

      {/* Les étapes de l'accompagnement */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Le déroulement de l'accompagnement
          </p>

          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Un accompagnement construit étape par étape.
          </h2>

          <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
            Dès le premier échange, nous cherchons à comprendre les besoins
            de l'élève. Les séances suivent ensuite une progression adaptée,
            avec des objectifs clairs et des ajustements selon les résultats
            obtenus.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute bottom-8 left-[15px] top-3 hidden w-px bg-border sm:block" />

          {steps.map((step) => (
            <article
              key={step.number}
              className="group relative grid gap-5 border-t border-border py-9 sm:grid-cols-[90px_1fr] sm:gap-8 sm:py-12"
            >
              <div className="relative">
                <div className="flex items-center gap-3 sm:block">
                  <span className="relative z-10 flex h-[31px] w-[31px] items-center justify-center rounded-full border border-border bg-background font-mono text-[10px] text-accent transition-colors duration-200 group-hover:border-accent">
                    {step.number}
                  </span>

                  <p className="text-xs text-muted sm:mt-4">
                    Étape {step.number}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-[1fr_0.55fr] lg:gap-12">
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-muted">
                    {step.subtitle}
                  </p>

                  <h3 className="mt-3 max-w-xl text-2xl font-medium leading-snug tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                    {step.description}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-3 lg:justify-center lg:pl-4">
                  {step.details.map((detail) => (
                    <div key={detail} className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />

                      <span className="text-sm text-muted">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Le suivi et la relation avec les parents */}
      <section className="border-y border-border bg-background-secondary">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Le suivi pédagogique
              </p>

              <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Les parents restent informés.
              </h2>

              <p className="mt-6 text-base leading-8 text-muted">
                Un accompagnement efficace doit être compréhensible pour
                l'élève comme pour sa famille. Les parents doivent pouvoir
                savoir ce que nous travaillons, quelles difficultés persistent
                et quelles sont les prochaines priorités.
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              <article className="py-6">
                <p className="font-mono text-xs text-accent">01</p>

                <h3 className="mt-3 text-xl font-medium">
                  Des objectifs compréhensibles
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Le travail est orienté vers des objectifs adaptés au niveau
                  de l'élève et à ses échéances : consolider une notion,
                  progresser sur les exercices ou préparer une évaluation.
                </p>
              </article>

              <article className="py-6">
                <p className="font-mono text-xs text-accent">02</p>

                <h3 className="mt-3 text-xl font-medium">
                  Des points réguliers sur les progrès
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Nous faisons le point sur les notions acquises, les
                  difficultés rencontrées et les efforts à poursuivre.
                  Lorsque cela est nécessaire, les parents peuvent échanger
                  avec moi pour mieux comprendre l'évolution de l'élève.
                </p>
              </article>

              <article className="py-6">
                <p className="font-mono text-xs text-accent">03</p>

                <h3 className="mt-3 text-xl font-medium">
                  Une progression ajustée au fil du temps
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Si les besoins changent ou si une difficulté persiste,
                  nous adaptons les priorités et le rythme de travail.
                  L'objectif est de construire des progrès solides et
                  durables plutôt que de chercher des résultats immédiats.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Des objectifs différents */}
      <section className="bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Des objectifs différents
          </p>

          <h2 className="mt-5 max-w-3xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Un accompagnement adapté à chaque étape.
          </h2>

          <div className="mt-12">
            {goals.map((goal) => (
              <article
                key={goal.number}
                className="group grid gap-4 border-t border-border py-7 transition-colors sm:grid-cols-[70px_0.8fr_1.2fr] sm:gap-8 sm:py-8"
              >
                <p className="font-mono text-xs text-accent">
                  {goal.number}
                </p>

                <h3 className="text-xl font-medium leading-snug transition-colors group-hover:text-accent">
                  {goal.title}
                </h3>

                <p className="max-w-xl text-sm leading-7 text-muted">
                  {goal.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="mx-6 my-10 rounded-2xl border border-border bg-surface px-6 py-12 sm:mx-10 sm:px-10 sm:py-14 lg:mx-16 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Faisons le point
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Parlons du niveau et des objectifs de votre enfant.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Un premier échange permettra de comprendre les difficultés
              rencontrées, les attentes de la famille et la manière dont
              je pourrais accompagner votre enfant.
            </p>
          </div>

          <Link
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