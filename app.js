/* =====================================================================
   Désiré & Valdine — logique du site
   Rien à modifier ici : tout se règle dans config.js
   ===================================================================== */
(function () {
  "use strict";

  var M = window.MARIAGE || {};
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var configured = !!(M.supabaseUrl && M.supabaseAnonKey);
  var LOCAL_KEY = "rsvp_demo";

  /* ---------------------------------------------------------------
     1. Textes issus de la configuration
     --------------------------------------------------------------- */
  function hydrate() {
    if (M.dateTexte) {
      $$("[data-date-texte]").forEach(function (el) { el.textContent = M.dateTexte; });
    }

    // Prénoms du hero
    var noms = $$(".names span");
    if (noms.length === 3) {
      if (M.marie)  noms[0].textContent = M.marie;
      if (M.mariee) noms[2].textContent = M.mariee;
    }
    if (M.nomComplet) {
      var fn = $(".footer__names");
      if (fn) fn.textContent = M.nomComplet;
    }

    // Mot d'accueil
    var mot = $("#mot-accueil");
    if (mot && Array.isArray(M.motAccueil)) {
      mot.innerHTML = M.motAccueil.map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      }).join("");
    }
    var sig = $(".signature");
    if (sig && M.marie && M.mariee) sig.textContent = M.marie + " & " + M.mariee;

    // Question « Tu es invité(e) par »
    var inv = $$('input[name="invite_par"]');
    if (inv.length === 3) {
      if (M.marie)  { inv[0].value = M.marie;  inv[0].nextElementSibling.textContent = M.marie; }
      if (M.mariee) { inv[1].value = M.mariee; inv[1].nextElementSibling.textContent = M.mariee; }
    }

    // Date limite
    var dl = $("#deadline");
    if (dl) {
      if (M.dateLimiteRSVP) dl.textContent = M.dateLimiteRSVP;
      else dl.hidden = true;
    }
  }

  /* ---------------------------------------------------------------
     2. Compte à rebours
     --------------------------------------------------------------- */
  function countdown() {
    var box = $("#countdown");
    if (!box || !M.dateISO) return;
    var cible = new Date(M.dateISO).getTime();
    if (isNaN(cible)) return;

    var cells = {
      j: $('[data-cd="j"]', box), h: $('[data-cd="h"]', box),
      m: $('[data-cd="m"]', box), s: $('[data-cd="s"]', box)
    };

    function pad(n) { return n < 10 ? "0" + n : String(n); }

    function tick() {
      var d = cible - Date.now();
      if (d <= 0) {
        box.classList.add("is-past");
        cells.j.textContent = "0"; cells.h.textContent = "00";
        cells.m.textContent = "00"; cells.s.textContent = "00";
        clearInterval(timer);
        return;
      }
      var s = Math.floor(d / 1000);
      cells.j.textContent = String(Math.floor(s / 86400));
      cells.h.textContent = pad(Math.floor(s % 86400 / 3600));
      cells.m.textContent = pad(Math.floor(s % 3600 / 60));
      cells.s.textContent = pad(s % 60);
    }

    tick();
    var timer = setInterval(tick, 1000);
  }

  /* ---------------------------------------------------------------
     2 bis. Le thème / dress code
     --------------------------------------------------------------- */
  function theme() {
    var section = $("#theme");
    var T = M.theme;
    if (!section) return;
    if (!T) { section.hidden = true; return; }

    if (T.titre)     $("#theme-titre").textContent = T.titre;
    poser("#theme-sous", T.sousTitre);
    poser("#theme-accroche", T.accroche);

    var texte = $("#theme-texte");
    if (texte && Array.isArray(T.paragraphes)) {
      texte.innerHTML = T.paragraphes.map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      }).join("");
    }

    var pal = $("#palette");
    if (pal && Array.isArray(T.palette) && T.palette.length) {
      pal.innerHTML = T.palette.map(function (c) {
        return '<div class="swatch">' +
                 '<span class="swatch__pastille" style="background:' + escapeHtml(c.hex) + '"></span>' +
                 '<span class="swatch__nom">' + escapeHtml(c.nom) + "</span>" +
               "</div>";
      }).join("");
    } else if (pal) {
      pal.hidden = true;
    }
  }

  function poser(sel, valeur) {
    var el = $(sel);
    if (!el) return;
    if (valeur) el.textContent = valeur;
    else el.hidden = true;
  }

  /* ---------------------------------------------------------------
     3. Programme de la journée
     --------------------------------------------------------------- */
  function programme() {
    var box = $("#timeline");
    if (!box || !Array.isArray(M.programme)) return;

    box.innerHTML = M.programme.map(function (e) {
      var aFaire = /…|\.\.\.|à (compléter|confirmer|définir)/i
                     .test((e.lieu || "") + (e.adresse || "") + (e.heure || ""));
      var html = '<article class="event' + (aFaire ? " is-todo" : "") + '">';
      if (e.icone)   html += '<div class="event__icone" aria-hidden="true">' + escapeHtml(e.icone) + "</div>";
      if (e.titre)   html += '<h3 class="event__titre">' + escapeHtml(e.titre) + "</h3>";
      if (e.heure)   html += '<p class="event__heure">' + escapeHtml(e.heure) + "</p>";
      if (e.lieu)    html += '<p class="event__lieu">' + escapeHtml(e.lieu) + "</p>";
      if (e.adresse) html += '<p class="event__adresse">' + escapeHtml(e.adresse) + "</p>";
      if (e.note)    html += '<p class="event__note">' + escapeHtml(e.note) + "</p>";
      if (e.carte)   html += '<a class="event__carte" href="' + escapeHtml(e.carte) +
                             '" target="_blank" rel="noopener">Voir le plan</a>';
      return html + "</article>";
    }).join("");
  }

  /* ---------------------------------------------------------------
     4. Infos pratiques du pied de page
     --------------------------------------------------------------- */
  function footer() {
    var box = $("#footer-infos");
    if (!box) return;
    var items = [];
    if (M.dressCode) items.push(["Tenue", escapeHtml(M.dressCode)]);
    if (M.contactValeur) {
      var v = /@/.test(M.contactValeur)
        ? '<a href="mailto:' + escapeHtml(M.contactValeur) + '">' + escapeHtml(M.contactValeur) + "</a>"
        : escapeHtml(M.contactValeur);
      items.push([escapeHtml(M.contactNom || "Contact"), v]);
    }
    box.innerHTML = items.map(function (i) {
      return "<div><b>" + i[0] + "</b>" + i[1] + "</div>";
    }).join("");
  }

  /* ---------------------------------------------------------------
     5. Navigation : lien actif au défilement
     --------------------------------------------------------------- */
  function nav() {
    var liens = $$(".nav a");
    if (!liens.length || !("IntersectionObserver" in window)) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        liens.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    liens.forEach(function (a) {
      var cible = document.getElementById(a.getAttribute("href").slice(1));
      if (cible) obs.observe(cible);
    });
  }

  /* ---------------------------------------------------------------
     6. Le formulaire
     --------------------------------------------------------------- */
  var CHAMPS_REQUIS = ["nom", "mairie", "reception", "invite_par"];

  function formulaire() {
    var form   = $("#rsvp-form");
    if (!form) return;
    var btn    = $("#submit-btn");
    var erreur = $("#form-error");

    /* on efface l'erreur dès que l'invité corrige */
    form.addEventListener("input", function (e) { nettoyer(e.target); });
    form.addEventListener("change", function (e) { nettoyer(e.target); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      erreur.hidden = true;

      var manquants = valider(form);
      if (manquants.length) {
        erreur.textContent = manquants.length === 1
          ? "Il reste une question sans réponse."
          : "Il reste " + manquants.length + " questions sans réponse.";
        erreur.hidden = false;
        var premier = form.querySelector('[name="' + manquants[0] + '"]');
        if (premier) {
          premier.scrollIntoView({ block: "center", behavior: "smooth" });
          try { premier.focus({ preventScroll: true }); } catch (_) {}
        }
        return;
      }

      var reponse = {
        nom:             form.nom.value.trim(),
        mairie:          valeur(form, "mairie"),
        reception:       valeur(form, "reception"),
        invite_par:      valeur(form, "invite_par"),
        message:         form.message.value.trim() || null
      };

      btn.disabled = true;
      btn.textContent = "Envoi en cours…";

      envoyer(reponse)
        .then(function () { remercier(reponse); })
        .catch(function (err) {
          console.error("[RSVP]", err);
          erreur.textContent =
            "Votre réponse n'a pas pu être envoyée. Vérifiez votre connexion et réessayez — " +
            "ou écrivez-nous directement à " + (M.contactValeur || "l'adresse des mariés") + ".";
          erreur.hidden = false;
          erreur.scrollIntoView({ block: "center", behavior: "smooth" });
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = "Envoyer ma réponse";
        });
    });

    /* « Envoyer une autre réponse » */
    $("#again").addEventListener("click", function () {
      form.reset();
      $$(".field", form).forEach(function (f) { f.classList.remove("is-invalid"); });
      $$(".err", form).forEach(function (p) { p.textContent = ""; });
      $("#thanks").hidden = true;
      form.hidden = false;
      form.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  }

  function valider(form) {
    var manquants = [];

    CHAMPS_REQUIS.forEach(function (nom) {
      var ok, message;
      if (nom === "nom") {
        // on attend au moins deux mots : le nom et le prénom
        var mots = form.nom.value.trim().split(/\s+/).filter(Boolean);
        ok = mots.length >= 2;
        message = mots.length === 0
          ? "Merci d'indiquer ton nom et ton prénom."
          : "Merci d'indiquer ton nom également (nom et prénom).";
      } else {
        ok = !!valeur(form, nom);
        message = "Merci de répondre à cette question.";
      }
      marquer(form, nom, ok, message);
      if (!ok) manquants.push(nom);
    });

    return manquants;
  }

  function marquer(form, nom, ok, message) {
    var champ = form.querySelector('[name="' + nom + '"]');
    if (!champ) return;
    var bloc = champ.closest(".field");
    var p = form.querySelector('[data-err-for="' + nom + '"]');
    if (bloc) bloc.classList.toggle("is-invalid", !ok);
    if (p) p.textContent = ok ? "" : message;
  }

  function nettoyer(el) {
    if (!el || !el.name) return;
    var bloc = el.closest(".field");
    if (bloc) bloc.classList.remove("is-invalid");
    var p = document.querySelector('[data-err-for="' + el.name + '"]');
    if (p) p.textContent = "";
  }

  function valeur(form, nom) {
    var coche = form.querySelector('[name="' + nom + '"]:checked');
    return coche ? coche.value : "";
  }

  /* ---------------------------------------------------------------
     7. Envoi vers Supabase (ou stockage local en mode démo)
     --------------------------------------------------------------- */
  function envoyer(reponse) {
    if (!configured) {
      return new Promise(function (resolve) {
        var liste = [];
        try { liste = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]"); } catch (_) {}
        liste.push(Object.assign({ created_at: new Date().toISOString() }, reponse));
        try { localStorage.setItem(LOCAL_KEY, JSON.stringify(liste)); } catch (_) {}
        console.warn("[RSVP] Mode démo — réponse enregistrée localement :", reponse);
        setTimeout(resolve, 550);
      });
    }

    var base = String(M.supabaseUrl).replace(/\/+$/, "");
    return fetch(base + "/rest/v1/rsvp", {
      method: "POST",
      headers: {
        "apikey": M.supabaseAnonKey,
        "Authorization": "Bearer " + M.supabaseAnonKey,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(reponse)
    }).then(function (r) {
      if (r.ok) return true;
      return r.text().then(function (t) {
        throw new Error("Supabase " + r.status + " : " + t);
      });
    });
  }

  /* ---------------------------------------------------------------
     8. Écran de remerciement
     --------------------------------------------------------------- */
  function remercier(reponse) {
    var vient = reponse.mairie.indexOf("Oui") === 0 ||
                reponse.reception.indexOf("Oui") === 0;

    var prenom = reponse.nom.split(/\s+/)[0];
    $("#thanks-title").textContent = vient
      ? "Merci " + prenom + " !"
      : "Merci pour ta réponse, " + prenom;

    $("#thanks-text").textContent = vient
      ? "Ta réponse nous est bien parvenue. Nous avons hâte de partager cette journée avec toi — rendez-vous le " +
        (M.dateTexte || "17 octobre 2026") + "."
      : "Nous comprenons, et nous penserons à toi ce jour-là. Merci de nous avoir prévenus.";

    $("#rsvp-form").hidden = true;
    var t = $("#thanks");
    t.hidden = false;
    rejouer(t);
    t.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  /* relance l'animation d'apparition d'un bloc qui était masqué */
  function rejouer(el) {
    var a = el.style.animation;
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = a || "";
  }

  /* ---------------------------------------------------------------
     Utilitaires
     --------------------------------------------------------------- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------- */
  hydrate();
  countdown();
  theme();
  programme();
  footer();
  nav();
  formulaire();

  if (!configured) {
    var b = $("#demo-banner");
    if (b) b.hidden = false;
  } else {
    // Supabase est branché : les réponses de démonstration n'ont plus de sens,
    // on efface celles qui traînent dans ce navigateur.
    try { localStorage.removeItem(LOCAL_KEY); } catch (_) {}
  }
})();
