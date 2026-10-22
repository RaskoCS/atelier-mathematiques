import Link from "next/link";

const testimonials = [
  {
    name: "Yamina",
    initial: "Y",
    platform: "Les Sherpas",
    quote:
      "C'est la première fois que mon fils ressort d'un cours de maths, apaisé et en étant heureux d'avoir parfaitement compris. Merci beaucoup",
    date: null,
    color: "bg-[#e7eee5] text-[#526b4f]",
  },
  {
    name: "Stéphanie",
    initial: "S",
    platform: "Groupe Réussite",
    quote:
      "Excellente pédagogie de Ryan qui a permis de très grands progrès de mon fils et la réussite de ses concours aux écoles d'ingénieurs.",
    date: "Juin 2025",
    color: "bg-[#eee8df] text-[#776a58]",
  },
];

function Stars({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`flex items-center gap-1 ${large ? "gap-1.5" : ""}`}
      aria-label="5 étoiles sur 5"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-[#a18a55] ${
            large ? "text-xl sm:text-2xl" : "text-base"
          }`}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function TemoignagesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* En-tête */}
      <section className="px-6 pb-16 pt-16 sm:px-10 sm:pb-20 sm:pt-20 lg:px-16 lg:pb-24 lg:pt-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#77745a]" />

            <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">
              Témoignages
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
            <div>
              <h1 className="max-w-3xl text-4xl font-normal leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                La confiance des familles, au-delà des résultats.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                La réussite scolaire ne se résume pas aux notes. Comprendre
                une notion, reprendre confiance et progresser durablement
                comptent tout autant. Découvrez les retours des familles que
                j&apos;ai accompagnées.
              </p>
            </div>

            {/* Note */}
            <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                Les avis reçus
              </p>

              <div className="mt-4 flex items-center gap-4">
                <span className="text-6xl font-normal tracking-[-0.06em] sm:text-7xl">
                  5,0
                </span>

                <div>
                  <Stars large />
                  <p className="mt-2 text-sm text-muted">
                    5 étoiles sur 5
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                Les témoignages présentés proviennent des plateformes sur
                lesquelles je donnais des cours particuliers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Origine des témoignages */}
      <section className="px-6 pb-14 sm:px-10 sm:pb-16 lg:px-16">
        <div className="mx-auto max-w-6xl border-y border-border py-7">
          <div className="grid gap-5 sm:grid-cols-[0.7fr_1.3fr] sm:items-start sm:gap-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Des avis authentiques
            </p>

            <p className="max-w-3xl text-sm leading-7 text-muted">
              Avant de développer mon offre de cours indépendamment, j&apos;ai
              accompagné des élèves par l&apos;intermédiaire de plateformes
              spécialisées, notamment Les Sherpas et Groupe Réussite. Les
              témoignages ci-dessous sont issus des retours laissés par les
              familles à l&apos;issue de ces accompagnements.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 sm:pl-[calc(35%-1rem)]">
            <span className="rounded-full border border-border px-4 py-2 text-xs text-muted">
              Les Sherpas
            </span>

            <span className="rounded-full border border-border px-4 py-2 text-xs text-muted">
              Groupe Réussite
            </span>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="px-6 pb-20 sm:px-10 sm:pb-24 lg:px-16 lg:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Retours d&apos;expérience
            </p>

            <h2 className="mt-3 text-2xl font-normal tracking-[-0.03em] sm:text-3xl">
              Les mots des familles
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-medium ${testimonial.color}`}
                    >
                      {testimonial.initial}
                    </div>

                    <div>
                      <p className="text-base font-medium">
                        {testimonial.name}
                      </p>

                      {testimonial.date && (
                        <p className="mt-1 text-xs text-muted">
                          {testimonial.date}
                        </p>
                      )}
                    </div>
                  </div>

                  <Stars />
                </div>

                <blockquote className="mt-8 flex-1 text-lg leading-8 tracking-[-0.015em] sm:text-xl sm:leading-9">
                  « {testimonial.quote} »
                </blockquote>

                <div className="mt-8 border-t border-border pt-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">
                    Plateforme d&apos;origine
                  </p>

                  <p className="mt-2 text-sm font-medium">
                    {testimonial.platform}
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <Stars />

                    <span className="text-xs text-muted">
                      Note attribuée : 5/5
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-xs leading-6 text-muted">
            Les témoignages sont reproduits à partir des retours communiqués.
            Les notes affichées correspondent aux évaluations associées aux
            avis présentés.
          </p>
        </div>
      </section>

      {/* Encadré de contact */}
      <section className="mx-3 my-10 sm:mx-5 lg:mx-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-2xl border border-border bg-surface px-6 py-12 sm:px-10 sm:py-14 lg:flex-row lg:items-end lg:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              À votre tour
            </p>

            <h2 className="mt-5 text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
              Chaque élève peut progresser avec un accompagnement adapté.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Vous souhaitez des cours de mathématiques ou de physique ?
              Présentez-moi votre situation, votre niveau et vos objectifs
              pour que nous puissions échanger sur vos besoins.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#292820] px-6 py-3.5 text-sm text-[#f7f4ed] transition-colors duration-200 hover:bg-[#62634d] lg:self-auto"
          >
            Échanger sur vos objectifs
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}