"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type FormStatus = {
  type: "success" | "error";
  message: string;
} | null;

const primaryButtonStyle = {
  backgroundColor: "#292820",
  color: "#f7f4ed",
};

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      prenom: String(formData.get("prenom") ?? "").trim(),
      nom: String(formData.get("nom") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      telephone: String(formData.get("telephone") ?? "").trim(),
      niveau: String(formData.get("niveau") ?? "").trim(),
      matiere: String(formData.get("matiere") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "L'envoi a échoué. Merci de réessayer dans quelques instants."
        );
      }

      setStatus({
        type: "success",
        message:
          "Merci pour votre demande ! Votre message a bien été envoyé. Je vous répondrai dès que possible.",
      });

      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Une erreur est survenue. Merci de réessayer.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const whatsappMessage = encodeURIComponent(
    "Bonjour Ryan, je vous contacte au sujet de vos cours particuliers. Pourrions-nous échanger à ce sujet ?"
  );

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#292820]">
      <header className="border-b border-[#e3ddd1] px-6 py-5 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            Ryan Kerrache
          </Link>
          <span className="text-xs text-[#777267]">
            Cours particuliers
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.7fr] lg:gap-20">
          <section>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#77745a]">
              Contact
            </p>

            <h1 className="max-w-2xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Parlons de vos objectifs.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#777267]">
              Vous souhaitez progresser en mathématiques ou en physique ?
              Présentez-moi votre situation et vos objectifs. Nous pourrons
              échanger sur vos besoins et définir un accompagnement adapté.
            </p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="prenom"
                    className="mb-2 block text-sm font-medium"
                  >
                    Prénom <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="prenom"
                    name="prenom"
                    type="text"
                    autoComplete="given-name"
                    required
                    maxLength={100}
                    placeholder="Votre prénom"
                    className="w-full rounded-xl border border-[#e3ddd1] bg-[#fcfaf6] px-4 py-3 text-sm outline-none transition focus:border-[#77745a]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nom"
                    className="mb-2 block text-sm font-medium"
                  >
                    Nom <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    autoComplete="family-name"
                    required
                    maxLength={100}
                    placeholder="Votre nom"
                    className="w-full rounded-xl border border-[#e3ddd1] bg-[#fcfaf6] px-4 py-3 text-sm outline-none transition focus:border-[#77745a]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Adresse e-mail <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="vous@exemple.fr"
                  className="w-full rounded-xl border border-[#e3ddd1] bg-[#fcfaf6] px-4 py-3 text-sm outline-none transition focus:border-[#77745a]"
                />
              </div>

              <div>
                <label
                  htmlFor="telephone"
                  className="mb-2 block text-sm font-medium"
                >
                  Téléphone du parent ou de l’élève
                  <span className="ml-2 font-normal text-[#777267]">
                    (facultatif)
                  </span>
                </label>
                <input
                  id="telephone"
                  name="telephone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  placeholder="+33 6 12 34 56 78"
                  className="w-full rounded-xl border border-[#e3ddd1] bg-[#fcfaf6] px-4 py-3 text-sm outline-none transition focus:border-[#77745a]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="niveau"
                    className="mb-2 block text-sm font-medium"
                  >
                    Niveau scolaire <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="niveau"
                    name="niveau"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-[#e3ddd1] bg-[#fcfaf6] px-4 py-3 text-sm outline-none transition focus:border-[#77745a]"
                  >
                    <option value="" disabled>
                      Choisir un niveau
                    </option>
                    <option value="Collège">Collège</option>
                    <option value="Seconde">Seconde</option>
                    <option value="Première">Première</option>
                    <option value="Terminale">Terminale</option>
                    <option value="CPGE scientifique">
                      Classe préparatoire scientifique
                    </option>
                    <option value="Supérieur">Études supérieures</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="matiere"
                    className="mb-2 block text-sm font-medium"
                  >
                    Matière <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="matiere"
                    name="matiere"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-[#e3ddd1] bg-[#fcfaf6] px-4 py-3 text-sm outline-none transition focus:border-[#77745a]"
                  >
                    <option value="" disabled>
                      Choisir une matière
                    </option>
                    <option value="Mathématiques">Mathématiques</option>
                    <option value="Physique">Physique</option>
                    <option value="Mathématiques et physique">
                      Mathématiques et physique
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Votre message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  placeholder="Présentez-moi le niveau de l'élève, ses difficultés éventuelles et ses objectifs..."
                  className="w-full resize-y rounded-xl border border-[#e3ddd1] bg-[#fcfaf6] px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#77745a]"
                />
              </div>

              {status && (
                <div
                  role={status.type === "success" ? "status" : "alert"}
                  aria-live="polite"
                  className={`rounded-xl border px-4 py-3 text-sm leading-6 ${
                    status.type === "success"
                      ? "border-[#c9d4bd] bg-[#edf2e8] text-[#40523a]"
                      : "border-[#e4c7bf] bg-[#f8ece8] text-[#8a3929]"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                style={primaryButtonStyle}
                className="flex w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-medium transition hover:!bg-[#625f49] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
                {!isSubmitting && (
                  <span aria-hidden="true">↗</span>
                )}
              </button>

              <p className="text-xs leading-5 text-[#777267]">
                Les champs marqués d’un astérisque sont obligatoires. Vos
                informations sont utilisées pour répondre à votre demande.
              </p>
            </form>

            <div className="mt-10 border-t border-[#e3ddd1] pt-7">
              <p className="text-sm font-medium">
                Vous préférez échanger par WhatsApp ?
              </p>
              <p className="mt-2 text-sm leading-6 text-[#777267]">
                Envoyez-moi directement un message pour discuter de vos
                besoins.
              </p>

              <a
                href={`https://wa.me/33783321645?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: "#e7eadf",
                  color: "#292820",
                }}
                className="mt-4 inline-flex items-center gap-3 rounded-xl px-5 py-3 text-sm font-medium transition hover:!bg-[#dce2d1]"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" />
                  <path d="M8.5 8.5c.3-.5.6-.5.9-.5h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.9 1.2 1.6 2.1 2.1.3.2.5.2.7 0l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.4c0 .3-.2.7-.5.9-.4.3-1 .5-1.6.4-1-.1-2.3-.7-3.5-1.8-1.4-1.3-2.2-2.8-2.3-3.8-.1-.7.1-1.3.5-1.9Z" />
                </svg>
                Me contacter sur WhatsApp
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>

          <aside className="lg:pt-16">
            <div className="rounded-2xl border border-[#e3ddd1] bg-[#efe8dc] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#77745a]">
                Ma démarche
              </p>

              <h2 className="mt-4 text-2xl font-medium tracking-tight">
                Un accompagnement adapté à chaque élève.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#777267]">
                Chaque élève a ses objectifs, ses difficultés et sa manière
                d’apprendre. Le premier échange permet de comprendre ses
                besoins avant de définir la meilleure approche.
              </p>

              <div className="mt-7 space-y-5">
                <div className="border-t border-[#d9d0c2] pt-5">
                  <p className="text-sm font-medium">01 — Faire connaissance</p>
                  <p className="mt-2 text-sm leading-6 text-[#777267]">
                    Comprendre le niveau, les objectifs et les attentes.
                  </p>
                </div>

                <div className="border-t border-[#d9d0c2] pt-5">
                  <p className="text-sm font-medium">
                    02 — Définir les priorités
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#777267]">
                    Identifier les points à travailler et la méthode adaptée.
                  </p>
                </div>

                <div className="border-t border-[#d9d0c2] pt-5">
                  <p className="text-sm font-medium">
                    03 — Progresser durablement
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#777267]">
                    Construire des bases solides et gagner en autonomie.
                  </p>
                </div>
              </div>

              <Link
                href="/parcours"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-[#b9b09f] underline-offset-4 transition hover:text-[#77745a]"
              >
                Découvrir mon parcours <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="mt-6 rounded-2xl border border-[#e3ddd1] bg-[#fcfaf6] p-7">
              <p className="text-sm font-medium">Besoin d’informations ?</p>
              <p className="mt-2 text-sm leading-6 text-[#777267]">
                Consultez les tarifs et les modalités des cours avant de
                m’envoyer votre demande.
              </p>
              <Link
                href="/tarifs"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline decoration-[#b9b09f] underline-offset-4 transition hover:text-[#77745a]"
              >
                Voir les tarifs <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-[#e3ddd1] px-6 py-7 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-[#777267] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ryan Kerrache — Cours particuliers</p>
          <Link href="/" className="transition hover:text-[#292820]">
            Retour à l’accueil ↑
          </Link>
        </div>
      </footer>
    </div>
  );
}