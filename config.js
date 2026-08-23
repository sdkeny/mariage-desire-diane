/* =====================================================================
   CONFIGURATION DU SITE — c'est le SEUL fichier que vous avez besoin
   de modifier au quotidien. Tout est en clair, modifiez le texte
   entre les guillemets.
   ===================================================================== */

window.MARIAGE = {

  /* ---------- Les mariés ---------- */
  marie:  "Désiré",
  mariee: "Valdine",
  nomComplet: "Désiré KENY & Valdine TOUNGUI",

  /* ---------- La date ----------
     Format : "AAAA-MM-JJTHH:MM:SS" (heure du premier événement).
     Sert au compte à rebours.                                        */
  dateISO: "2026-10-17T14:30:00",
  dateTexte: "Samedi 17 octobre 2026",

  /* ---------- Le mot d'accueil ---------- */
  motAccueil: [
    "De nos pas côte à côte sont nés des rires, des prières et des rêves communs. Aujourd’hui, nous choisissons de poursuivre ce chemin à deux, pour toujours.",
    "Le 17 octobre 2026, nous nous dirons oui. Et rien n'aurait vraiment le même goût sans vous à nos côtés."
  ],

  /* ---------- Le thème / dress code ----------
     J'ai légèrement corrigé la ponctuation et deux coquilles de votre texte
     (« raffinerie » → « raffinement »). Modifiez librement, c'est votre voix. */
  theme: {
    titre: "Le thème",
    sousTitre: "Romance vintage — l'élégance Old Money",
    accroche: "Un contraste entre l'élégance des années 30 et l'allure des années 80.",
    paragraphes: [
      "L'évolution de la mode rétro, à travers l'élégance des premières années qui ont marqué un tournant du style. Entre aristocratie, raffinement et allure sophistiquée.",
      "Nous aimons tous les deux la mode : pour nous, c'est un moyen d'expression non verbale. Nous aimons l'élégance, et surtout les styles qui racontent une histoire — hors du commun, tout en restant très distingués. Ce concept, nous souhaitons le partager avec vous.",
      "En espérant que nous nous amuserons bien le 17 octobre, autour de nos pièces uniques et distinguées."
    ],
    /* La palette montrée aux invités (celle de votre planche d'inspiration) */
    palette: [
      { nom: "Noir",      hex: "#0A0A0A" },
      { nom: "Or",        hex: "#C8A34A" },
      { nom: "Champagne", hex: "#D8C4A6" },
      { nom: "Ivoire",    hex: "#F4EFE6" }
    ]
  },

  /* ---------- Le programme de la journée ----------
     ⚠️ À COMPLÉTER : remplacez les lieux et horaires par les vôtres.
     Vous pouvez ajouter ou supprimer des blocs.                      */
  programme: [
    {
      icone: "🏛",
      titre: "La mairie",
      heure: "14h30",
      lieu: "Mairie de Lognes",
      adresse: "11 esplanade des Droits de l'Homme, 77185 Lognes",
      note: "Merci d'arriver 15 minutes en avance.",
      carte: "https://www.google.com/maps/search/?api=1&query=11+esplanade+des+Droits+de+l%27Homme+77185+Lognes"
    },
    {
      icone: "🥂",
      titre: "La réception",
      heure: "18h00",
      lieu: "Lieu à confirmer",
      adresse: "",
      note: "Dîner, discours et danse jusqu'au bout de la nuit.",
      carte: ""
    }
  ],

  /* ---------- Infos pratiques (bas de page) ----------
     Laissez une chaîne vide "" pour masquer une ligne.               */
  dressCode: "Romance vintage · Old money",
  contactNom: "Pour toute question",
  contactValeur: "sevarainkeny@gmail.com",

  /* ---------- Date limite de réponse ---------- */
  dateLimiteRSVP: "Merci de nous répondre avant le 1er octobre 2026.",

  /* =====================================================================
     SUPABASE — où sont enregistrées les réponses des invités.
     Tant que ces deux lignes sont vides, le site tourne en MODE DÉMO :
     les réponses restent dans le navigateur et ne vous parviennent pas.
     Voir README.md, étape par étape.
     ===================================================================== */
  supabaseUrl:     "https://ugmlrzlwveavsljwerci.supabase.co",
  supabaseAnonKey: "sb_publishable_jLzEjGpVj6d7o0oJ2M27Yg_riCkiMuX"
};
