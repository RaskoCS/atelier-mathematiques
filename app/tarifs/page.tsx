import Link from "next/link";

const offres = [
  {
    niveau: "01",
    titre: "Collège",
    description:
      "Acquérir des bases solides, reprendre confiance et développer de bonnes habitudes de travail.",
    details: [
      "Mathématiques",
      "Compréhension du cours",
      "Exercices et méthodologie",
    ],
    tarif: "40 €",
    unite: "/ heure",
  },
  {
    niveau: "02",
    titre: "Lycée",
    description:
      "Approfondir les notions, gagner en rigueur et préparer sereinement les échéances importantes.",
    details: [
      "Mathématiques et physique",
      "Préparation aux contrôles et examens",
      "Méthodes de résolution",
    ],
    tarif: "45 €",
    unite: "/ heure",
    recommande: true,
  },
  {
    niveau: "03",
    titre: "Classes préparatoires",
    description:
      "Développer un raisonnement exigeant et se préparer efficacement aux concours des grandes écoles.",
    details: [
      "Mathématiques et physique",
      "Exercices approfondis",
      "Préparation aux concours",
    ],
    tarif: "55 €",
    unite: "/ heure",
  },
];

export default function TarifsPage() {
  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#292820]">
      {/* En-tête */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:px-10 md:pt-28">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-[#77745a]" />
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#77745a]">
            Tarifs & accompagnement
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <h1 className="max-w-3xl text-4xl font-normal leading-[1.12] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Un accompagnement à la hauteur de vos ambitions.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#777267] sm:text-lg">
              Des cours individuels adaptés au niveau, aux objectifs et au
              rythme de chaque élève, du collège aux classes préparatoires.
            </p>
          </div>

          <div className="border-t border-[#e3ddd1] pt-6 md:justify-self-end md:border-t-0 md:text-right">
            <p className="text-sm text-[#777267]">
              Cours particuliers individuels
            </p>
            <p className="mt-2 text-4xl font-light tracking-tight">
              Dès 40 €<span className="text-base text-[#777267]"> / h</span>
            </p>
            <p className="mt-3 text-sm text-[#777267]">
              En ligne · Sur rendez-vous
            </p>
          </div>
        </div>
      </section>

      {/* Cartes tarifaires */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
        <div className="grid gap-5 md:grid-cols-3">
          {offres.map((offre) => (
            <article
              key={offre.niveau}
              className={`relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                offre.recommande
                  ? "border-[#77745a] bg-[#efe8dc]"
                  : "border-[#e3ddd1] bg-[#fcfaf6]"
              }`}
            >
              {offre.recommande && (
                <span className="absolute right-6 top-6 rounded-full bg-[#77745a] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#fcfaf6]">
                  Populaire
                </span>
              )}

              <p className="text-xs tracking-[0.2em] text-[#77745a]">
                {offre.niveau}
              </p>

              <h2 className="mt-7 text-2xl font-normal tracking-tight">
                {offre.titre}
              </h2>

              <p className="mt-4 min-h-[96px] text-sm leading-7 text-[#777267]">
                {offre.description}
              </p>

              <div className="mt-7 border-t border-[#dcd4c7] pt-6">
                <p className="text-4xl font-light tracking-tight">
                  {offre.tarif}
                </p>
                <p className="mt-1 text-sm text-[#777267]">{offre.unite}</p>
              </div>

              <ul className="mt-7 space-y-4">
                {offre.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 text-sm leading-6 text-[#514f44]"
                  >
                    <span
                      className="mt-0.5 text-[#77745a]"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?niveau=${encodeURIComponent(offre.titre)}`}
                className={`mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                  offre.recommande
                    ? "bg-[#292820] text-[#f7f4ed] hover:bg-[#625f49]"
                    : "border border-[#d6cfc2] text-[#292820] hover:bg-[#efe8dc]"
                }`}
              >
                Choisir cette formule
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-[#777267]">
          Les tarifs affichés sont indicatifs et restent à confirmer selon la
          durée et les modalités de l'accompagnement.
        </p>
      </section>

      {/* Déroulement des cours */}
      <section className="border-y border-[#e3ddd1] bg-[#f1ede4]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 md:py-20">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#77745a]">
                Comment ça se passe ?
              </p>

              <h2 className="mt-5 text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
                Un cadre clair, dès le premier échange.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#777267]">
                Avant de commencer, nous prenons le temps de comprendre les
                besoins de l'élève afin de proposer un accompagnement pertinent.
              </p>
            </div>

            <div className="space-y-0">
              {[
                {
                  numero: "01",
                  titre: "Un premier échange",
                  texte:
                    "Nous faisons le point sur le niveau, les difficultés et les objectifs.",
                },
                {
                  numero: "02",
                  titre: "Un accompagnement personnalisé",
                  texte:
                    "Chaque séance est préparée en fonction des besoins de l'élève.",
                },
                {
                  numero: "03",
                  titre: "Un suivi régulier",
                  texte:
                    "Nous adaptons le travail au fil des progrès et des échéances.",
                },
              ].map((etape) => (
                <div
                  key={etape.numero}
                  className="grid grid-cols-[44px_1fr] gap-4 border-t border-[#dcd4c7] py-6"
                >
                  <span className="pt-1 text-xs text-[#77745a]">
                    {etape.numero}
                  </span>

                  <div>
                    <h3 className="text-base font-medium">{etape.titre}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#777267]">
                      {etape.texte}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Questions et contact */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 md:py-20">
        <div className="flex flex-col gap-8 rounded-2xl border border-[#e3ddd1] bg-[#fcfaf6] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#77745a]">
              Une question ?
            </p>

            <h2 className="mt-4 text-2xl font-normal tracking-tight sm:text-3xl">
              Trouvons la formule adaptée à vos besoins.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#777267]">
              Contactez-moi pour discuter de vos objectifs et des modalités
              des cours.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-4 rounded-full bg-[#292820] px-7 py-4 text-sm font-medium text-[#f7f4ed] transition-colors duration-200 hover:bg-[#625f49]"
          >
            Me contacter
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
      <footer className="border-t border-[#e3ddd1] px-6 py-6 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-[#777267] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ryan Kerrache</p>
          <p>Cours particuliers de mathématiques et de physique</p>
        </div>
      </footer>
    </div>
  );
}