(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. Inscription : un formulaire Brevo par canal.
        Chaque formulaire alimente sa propre liste Brevo. La page charge
        le bon selon le paramètre utm_source de l'adresse.
        Renseigner chaque URL (Brevo > Formulaires > lien de partage).
     ------------------------------------------------------------------ */
  var FORMULAIRES = {
    email:     "",  // base emailing existante
    seo:       "",  // SEO et fiche Google locale
    influence: "",  // Earned : influence et vidéos
    social:    "",  // Social Ads géociblées
    qr:        "",  // QR code en boutique
    direct:    ""   // sans paramètre, ou autre
  };

  var params = new URLSearchParams(window.location.search);
  var canal = (params.get("utm_source") || "direct").toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(FORMULAIRES, canal)) { canal = "direct"; }

  var cadre = document.getElementById("cadre-formulaire");
  var attente = document.getElementById("attente-formulaire");
  var url = FORMULAIRES[canal] || FORMULAIRES.direct;

  if (url && cadre && attente) {
    var iframe = document.createElement("iframe");
    iframe.title = "Formulaire d'inscription à l'Atelier des champions";
    iframe.loading = "lazy";
    cadre.setAttribute("data-etat", "chargement");
    iframe.addEventListener("load", function () { cadre.setAttribute("data-etat", "pret"); });
    iframe.src = url;
    cadre.replaceChild(iframe, attente);
  } else {
    var info = document.getElementById("canal-detecte");
    if (info) { info.textContent = "(canal détecté : " + canal + ")"; }
  }

  /* ------------------------------------------------------------------
     2. Mouvement : tout est désactivé si l'utilisateur le demande.
     ------------------------------------------------------------------ */
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Titre découpé en mots, pour une entrée mot par mot */
  var titre = document.querySelector(".hero h1");
  if (titre && !reduit) {
    var texte = titre.textContent.trim();
    titre.setAttribute("aria-label", texte);
    titre.textContent = "";
    texte.split(/\s+/).forEach(function (mot, i, tous) {
      var m = document.createElement("span");
      m.className = "mot"; m.setAttribute("aria-hidden", "true");
      var s = document.createElement("span"); s.textContent = mot; s.style.setProperty("--i", i);
      m.appendChild(s); titre.appendChild(m);
      if (i < tous.length - 1) { titre.appendChild(document.createTextNode(" ")); }
    });
    window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { document.documentElement.classList.add("pret"); }); });
  }

  /* Apparition échelonnée des lignes d'infos et du programme */
  document.querySelectorAll(".infos dl > div, .inscription .accroche").forEach(function (el, i) {
    el.classList.add("reveal"); el.style.setProperty("--d", String(i % 4));
  });

  /* Révélation au scroll */
  var revelables = document.querySelectorAll(".reveal");
  if (reduit || !("IntersectionObserver" in window)) {
    revelables.forEach(function (el) { el.classList.add("vu"); });
  } else {
    var obsReveal = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("vu"); obsReveal.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    revelables.forEach(function (el) { obsReveal.observe(el); });
  }

  /* Légère parallaxe du visuel principal */
  var art = document.getElementById("hero-art");
  if (art && !reduit) {
    var attenteImage = false;
    window.addEventListener("scroll", function () {
      if (attenteImage) { return; }
      attenteImage = true;
      window.requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 900);
        art.style.transform = "translate3d(0," + (y * 0.14).toFixed(1) + "px,0)";
        var contenu = document.querySelector(".hero__contenu");
        if (contenu) {
          var k = Math.min(y / 520, 1);
          contenu.style.opacity = (1 - k * 0.9).toFixed(2);
          contenu.style.transform = "translate3d(0," + (y * 0.06).toFixed(1) + "px,0)";
        }
        attenteImage = false;
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     3. CTA collant sur mobile : visible entre le CTA principal et le
        formulaire, caché quand l'un des deux est à l'écran.
     ------------------------------------------------------------------ */
  var collant = document.getElementById("cta-collant");
  var ctaHero = document.getElementById("cta-hero");
  var zoneInscription = document.getElementById("inscription");
  if (collant && ctaHero && zoneInscription && "IntersectionObserver" in window) {
    var heroVisible = true, formVisible = false;
    function maj() { collant.classList.toggle("visible", !heroVisible && !formVisible); }
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; maj(); }).observe(ctaHero);
    new IntersectionObserver(function (e) { formVisible = e[0].isIntersecting; maj(); }, { threshold: 0.1 }).observe(zoneInscription);
  }
})();
