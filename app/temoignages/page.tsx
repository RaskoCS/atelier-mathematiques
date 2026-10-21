import Link from "next/link";

export default function TemoignagesPage() {
  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#292820]">
      {/* En-tête */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:px-10 md:pt-28">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-[#77745a]" />
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#77745a]">
            Témoignages
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <h1 className="max-w-3xl text-4xl font-normal leading-[1.12] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              La réussite se construit ensemble.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#777267] sm:text-lg">
              Derrière chaque progression, il y a du travail, de la
              persévérance et une méthode adaptée. Découvrez le retour d'une
              famille que j'ai eu le plaisir d'accompagner.
            </p>
          </div>

          <div className="border-t border-[#e3ddd1] pt-6 md:justify-self-end md:border-t-0 md:text-right">
            <p className="text-5xl font-light tracking-tight">5,0</p>

            <div
              className="mt-3 flex gap-1 md:justify-end"
              aria-label="5 étoiles sur 5"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="text-xl text-[#77745a]"
                  aria-hidden="true"
                >
                  ★
                </span>
              ))}
            </div>

            <p className="mt-2 text-sm text-[#777267]">
              Note de l'avis présenté
            </p>
          </div>
        </div>
      </section>

      {/* Témoignage */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
        <article className="relative overflow-hidden rounded-2xl border border-[#e3ddd1] bg-[#fcfaf6] p-7 sm:p-10 md:p-14">
          <span
            className="absolute right-8 top-1 font-serif text-8xl text-[#e3ddd1]"
            aria-hidden="true"
          >
            “
          </span>

          <div className="relative">
            <div className="mb-8 flex gap-1" aria-label="5 étoiles sur 5">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="text-lg text-[#77745a]"
                  aria-hidden="true"
                >
                  ★
                </span>
              ))}
            </div>

            <blockquote className="max-w-3xl text-2xl font-normal leading-relaxed tracking-[-0.025em] sm:text-3xl">
              « Excellente pédagogie de Ryan qui a permis de très grands
              progrès de mon fils et la réussite de ses concours aux écoles
              d'ingénieurs »
            </blockquote>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#e3ddd1] pt-6">
              <div>
                <p className="text-base font-medium">Stéphanie</p>
                <p className="mt-1 text-sm text-[#777267]">
                  Juin 2025
                </p>
              </div>

              <span className="rounded-full border border-[#e3ddd1] px-3 py-1.5 text-xs text-[#777267]">
                Avis authentique
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Appel à l'action */}
      <section className="border-t border-[#e3ddd1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 sm:px-10 md:flex-row md:items-center md:justify-between md:py-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#77745a]">
              À votre tour
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
              Chaque élève peut progresser avec la bonne méthode.
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#777267]">
              Parlons de vos objectifs, de vos difficultés et de la manière
              dont je peux vous accompagner.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-4 rounded-full bg-[#292820] px-7 py-4 text-sm font-medium text-[#f7f4ed] transition-colors duration-200 hover:bg-[#625f49]"
          >
            Échanger sur vos objectifs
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