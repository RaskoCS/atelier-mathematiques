import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      prenom,
      nom,
      email,
      telephone,
      niveau,
      matiere,
      message,
    } = body;

    // Vérifier les champs obligatoires
    if (
      typeof prenom !== "string" ||
      typeof nom !== "string" ||
      typeof email !== "string" ||
      typeof niveau !== "string" ||
      typeof matiere !== "string" ||
      typeof message !== "string" ||
      !prenom.trim() ||
      !nom.trim() ||
      !email.trim() ||
      !niveau.trim() ||
      !matiere.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Merci de remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }

    // Vérifier l'adresse e-mail
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return NextResponse.json(
        { error: "L'adresse e-mail indiquée n'est pas valide." },
        { status: 400 }
      );
    }

    // Vérifier la clé API
    if (!process.env.RESEND_API_KEY) {
      console.error("La variable RESEND_API_KEY est absente.");

      return NextResponse.json(
        { error: "Le service d'envoi n'est pas encore configuré." },
        { status: 500 }
      );
    }

    // Nettoyer les données pour leur affichage dans l'e-mail
    const escapeHtml = (value: string) =>
      value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const safePrenom = escapeHtml(prenom.trim());
    const safeNom = escapeHtml(nom.trim());
    const safeEmail = escapeHtml(email.trim());

    const safeTelephone =
      typeof telephone === "string" && telephone.trim()
        ? escapeHtml(telephone.trim())
        : "Non renseigné";

    const safeNiveau = escapeHtml(niveau.trim());
    const safeMatiere = escapeHtml(matiere.trim());

    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br />");

    // Envoyer l'e-mail avec Resend
    const { data, error } = await resend.emails.send({
      from: "Atelier Mathématiques <onboarding@resend.dev>",
      to: ["kerracheryan@gmail.com"],
      replyTo: email.trim(),
      subject: `Nouvelle demande de cours — ${prenom.trim()} ${nom.trim()}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #292820; line-height: 1.7;">
          <h1 style="font-size: 22px;">Nouvelle demande de cours</h1>
          <p><strong>Prénom :</strong> ${safePrenom}</p>
          <p><strong>Nom :</strong> ${safeNom}</p>
          <p><strong>E-mail :</strong> ${safeEmail}</p>
          <p><strong>Téléphone :</strong> ${safeTelephone}</p>
          <p><strong>Niveau :</strong> ${safeNiveau}</p>
          <p><strong>Matière :</strong> ${safeMatiere}</p>
          <hr style="border: 0; border-top: 1px solid #e3ddd1;" />
          <h2 style="font-size: 17px;">Message</h2>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Erreur Resend :", error);

      return NextResponse.json(
        {
          error:
            "L'envoi a échoué. Vérifie la configuration de ton compte Resend.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Ta demande a bien été envoyée.",
        id: data?.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur lors du traitement du formulaire :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue. Merci de réessayer." },
      { status: 500 }
    );
  }
}