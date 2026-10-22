import Link from "next/link";
import type { ReactNode } from "react";

const levels = [
  {
    number: "01",
    level: "Collège",
    classes: "De la 6e à la 3e",
    title: "Acquérir des bases solides en mathématiques",
    description:
      "Reprendre les notions du programme, approfondir les chapitres étudiés en classe et préparer les contrôles ainsi que le diplôme national du brevet.",
    subjects: [
      {
        name: "Nombres et calculs",
        chapters:
          "Fractions, nombres relatifs, puissances, calcul littéral, équations.",
      },
      {
        name: "Proportionnalité",
        chapters:
          "Pourcentages, échelles, vitesses, rapports et proportionnalité.",
      },
      {
        name: "Géométrie",
        chapters:
          "Théorème de Pythagore, théorème de Thalès, triangles, transformations et angles.",
      },
      {
        name: "Fonctions et données",
        chapters:
          "Lecture de graphiques, fonctions, statistiques et probabilités.",
      },
    ],
    exam: "Préparation au brevet",
  },
  {
    number: "02",
    level: "Lycée",
    classes: "De la seconde à la terminale",
    title: "Maîtriser les programmes du lycée",
    description:
      "Des notions fondamentales de seconde aux chapitres les plus exigeants de terminale, avec un accompagnement adapté aux enseignements suivis.",
    subjects: [
      {
        name: "Mathématiques",
        chapters:
          "Fonctions, dérivation, suites, exponentielle, logarithme, intégration et équations.",
      },
      {
        name: "Algèbre et géométrie",
        chapters:
          "Vecteurs, produit scalaire, géométrie dans l’espace, équations et systèmes.",
      },
      {
        name: "Probabilités",
        chapters:
          "Dénombrement, probabilités conditionnelles, variables aléatoires et lois usuelles.",
      },
      {
        name: "Mathématiques expertes",
        chapters:
          "Nombres complexes, arithmétique, matrices et graphes, selon le programme suivi.",
      },
      {
        name: "Physique-chimie",
        chapters:
          "Mécanique, énergie, électricité, ondes, transformations chimiques et réactions.",
      },
    ],
    exam: "Préparation au baccalauréat",
  },
  {
    number: "03",
    level: "Classes préparatoires",
    classes: "CPGE scientifiques",
    title: "Approfondir les mathématiques et la physique",
    description:
      "Un accompagnement exigeant pour comprendre les concepts, maîtriser les méthodes de résolution et se préparer progressivement aux concours des grandes écoles.",
    subjects: [
      {
        name: "Analyse",
        chapters:
          "Suites, séries, fonctions, développements limités, intégration et équations différentielles.",
      },
      {
        name: "Algèbre linéaire",
        chapters:
          "Espaces vectoriels, applications linéaires, matrices, déterminants et réduction.",
      },
      {
        name: "Probabilités",
        chapters:
          "Variables aléatoires, lois usuelles, conditionnement et théorèmes de convergence, selon la filière.",
      },
      {
        name: "Physique",
        chapters:
          "Mécanique, électromagnétisme, thermodynamique, optique et phénomènes ondulatoires.",
      },
      {
        name: "Méthodes de concours",
        chapters:
          "Questions classiques, problèmes longs, rédaction, démonstrations et gestion du temps.",
      },
    ],
    exam: "Préparation aux concours d'ingénieurs",
  },
];

const otherTracks = [
  {
    title: "Filière ECG",
    description:
      "Accompagnement en mathématiques adapté au programme de mathématiques approfondies ou de mathématiques appliquées.",
  },
  {
    title: "Autres parcours",
    description:
      "Étude de la demande au cas par cas, selon la filière, le programme et les objectifs de l'élève.",
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
      {children}
    </p>
  );
}

export default function CoursPage() {
  return (
    <main className="bg-background text-foreground">
      {/* En-tête */}
      <section className="px-6 pb-16 pt-16 sm:px-10 sm:pb-20 sm:pt-20 lg:px-16 lg:pb-24 lg:pt-24">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>Les cours · Matières et programmes</SectionLabel>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-16">
            <div>
              <h1 className="max-w-4xl text-4xl font-normal leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Des programmes scolaires aux concours des grandes écoles.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                Mathématiques, physique et préparation aux examens :
                découvrez les matières enseignées, les principaux chapitres
                abordés et les niveaux auxquels je propose un accompagnement.
              </p>
            </div>

            <div className="border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <p className="text-sm leading-7 text-muted">
                Du collège aux classes préparatoires, les cours sont adaptés
                au programme officiel, à la filière et aux objectifs de chaque
                élève.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5 text-sm text-muted sm:mt-16">
            <span>Collège</span>
            <span>Lycée</span>
            <span>Classes préparatoires</span>
            <span>Examens et concours</span>
          </div>
        </div>
      </section>

      {/* Programmes détaillés */}
      <section className="px-6 pb-20 sm:px-10 sm:pb-24 lg:px-16 lg:pb-28">
        <div className="mx-auto max-w-6xl space-y-20 sm:space-y-24">
          {levels.map((level) => (
            <article
              key={level.number}
              className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16"
            >
              <div className="lg:sticky lg:top-10 lg:self-start">
                <div className="flex items-center gap-4">
                  <span className="text-sm tabular-nums text-muted">
                    {level.number}
                  </span>
                  <span className="h-px w-10 bg-border" />
                  <span className="text-xs uppercase tracking-[0.16em] text-muted">
                    {level.classes}
                  </span>
                </div>

                <h2 className="mt-6 text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
                  {level.level}
                </h2>

                <h3 className="mt-5 max-w-md text-lg leading-7">
                  {level.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-muted">
                  {level.description}
                </p>

                <div className="mt-7 inline-flex border border-border px-4 py-2.5 text-xs tracking-wide text-muted">
                  {level.exam}
                </div>
              </div>

              <div className="border-t border-border">
                {level.subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="grid gap-2 border-b border-border py-5 sm:grid-cols-[minmax(150px,0.7fr)_1.3fr] sm:gap-8 sm:py-6"
                  >
                    <h4 className="text-sm font-medium">{subject.name}</h4>

                    <p className="text-sm leading-7 text-muted">
                      {subject.chapters}
                    </p>
                  </div>
                ))}

                <p className="pt-5 text-xs leading-6 text-muted">
                  Liste indicative : les chapitres sont sélectionnés selon
                  le niveau, le programme effectivement suivi et les besoins
                  de l'élève.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Autres filières */}
      <section className="border-y border-border bg-surface px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionLabel>Autres filières</SectionLabel>

              <h2 className="mt-5 max-w-lg text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
                Un programme différent ? Étudions votre besoin.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                Chaque filière possède ses propres exigences. Le contenu
                proposé dépend du programme officiel, du niveau de l'élève
                et des chapitres à travailler.
              </p>
            </div>

            <div className="border-t border-border">
              {otherTracks.map((track) => (
                <article
                  key={track.title}
                  className="grid gap-3 border-b border-border py-6 sm:grid-cols-[0.7fr_1.3fr] sm:gap-8"
                >
                  <h3 className="text-sm font-medium">{track.title}</h3>
                  <p className="text-sm leading-7 text-muted">
                    {track.description}
                  </p>
                </article>
              ))}

              <p className="pt-5 text-xs leading-6 text-muted">
                Pour toute autre filière ou tout autre besoin, contactez-moi
                en précisant la classe, la matière et les objectifs visés.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examens et concours */}
      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionLabel>Examens et concours</SectionLabel>

            <h2 className="mt-5 max-w-lg text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
              Préparer une échéance avec un objectif précis.
            </h2>
          </div>

          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <div className="border-t border-border pt-4">
              <h3 className="text-base">Brevet et baccalauréat</h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Révision des chapitres au programme, exercices types,
                annales et entraînement aux épreuves.
              </p>
            </div>

            <div className="border-t border-border pt-4">
              <h3 className="text-base">Concours des grandes écoles</h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Approfondissement du cours, résolution de problèmes,
                rédaction rigoureuse et entraînement sur des sujets de
                concours adaptés à la filière.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Encadré de contact */}
      <section className="mx-3 my-10 sm:mx-5 lg:mx-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-2xl border border-border bg-surface px-6 py-12 sm:px-10 sm:py-14 lg:flex-row lg:items-end lg:px-16">
          <div className="max-w-2xl">
            <SectionLabel>Faisons le point</SectionLabel>

            <h2 className="mt-5 text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
              Parlons du niveau et des objectifs de votre enfant.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Vous souhaitez un accompagnement en mathématiques ou en
              physique ? Présentez-moi votre situation et les objectifs
              visés pour que nous puissions échanger sur vos besoins.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#292820] px-6 py-3.5 text-sm text-[#f7f4ed] transition-colors duration-200 hover:bg-[#62634d]"
          >
            Échanger sur vos objectifs
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}