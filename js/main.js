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
