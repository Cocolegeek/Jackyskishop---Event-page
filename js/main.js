(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. Inscription : un formulaire Brevo par canal.
        Chaque formulaire alimente sa propre liste Brevo. La page charge
        le bon selon le paramètre utm_source de l'adresse.
        Renseigner chaque URL (Brevo > Formulaires > lien de partage).
     ------------------------------------------------------------------ */
  var FORMULAIRES = {
    email:     "https://d653e196.sibforms.com/serve/MUIFAMZ6ElTGglAbwu25yH72DxWFEiofOr9496aQBXFJeamw0FkpjLSpYPp4mRtVbm7spTOhGgvDKVCRLfZburCRS5hQ0ukXhB6zuQPclFEQ9mUGo8XjbRQcLpdTz30XHfiK_4wmUWFBSAuJF9rDu-JgOScpbybEn43I1bMW2sYThWLnjyN37DH2YegcCkxdpp6U1pXGsKkZjmTgGw==",  // base emailing existante
    seo:       "https://d653e196.sibforms.com/serve/MUIFAB8nADhNafdEpHtj06tHwl0aG1v4OMKmsMJxYZtp1V6eSdvWDucn57AH730n8HqhTJvceG46WN89dWupmTUPWME32H9rnRCQMBhPL2Pt3pX0TCDO05dcvOXIbjHbeLAHIl-O05x1-_kSvaVOTj2ANdNRbToXGHcWNmoK5uR7OSJICczQdL-hATwacgqtZM3_QvMsh7GJJ6rIWA==",  // SEO et fiche Google locale
    influence: "https://d653e196.sibforms.com/serve/MUIFAFSKRUNRRDjLBFZU8yH_43EDXQqK0omFLq7LsDEIS8AKHNTEot6nCbQpQQArP6kBIE6rDxkzuKZpohvj0abP5RHLguHG6Y5RHC80_gnLkIO5P0mXwQaYbHqyszVSdKJuGpqSCoL10x86dlfSCzXHvlpbDeatWJIp-I9ZfZ0zCe2ieqFxS_ew5vNWAX9u0PfYctismGvDg9UxGg==",  // Earned : influence et vidéos
    social:    "https://d653e196.sibforms.com/serve/MUIFAAQCEglO6h3aNJq4afVB01-6negceSj0aJ4p6fkPgRUlTOGz2MckUBRFE6jbYQ39AUSKxhXVbtBVcWuejMMWsy-QbHNdZeb7XQmQTNxrPpVJSy0Kk13HpB0u0J8JF31LDwouJ6_PmmoBhwoFpj-YBvsqBMpFqgGbwIH__o502GaL9LjijLeHq3IrwJfSCpr-IvqTlOK7gzo-Aw==",  // Social Ads géociblées
    qr:        "https://d653e196.sibforms.com/serve/MUIFAA2dYsiqAKmjlNQNWL_vcUvGhCSZhrG_NQ-dxvt_r2cKX4wYvxhfM1ZEIQFYWignad7Du5P2LbEFYD01pXpJmZxjQaIsgU0jePPC793DADdjeUlEA6RsDFBvboXDvGm_q1UR4CM3fB4aCL1uQqEv-jxswUDwEFtZYce_YEdBGIDJH-f7A0pvoJ0CNLDAfqiBMjhMqdTEe7agMQ==",  // QR code en boutique
    direct:    "https://d653e196.sibforms.com/serve/MUIFAHa_5RoKTr3RXPH9k6vyIyzjUfc4NO1tuSFUvLUZEmTYc-iWqIbK-naWOMeAvDCqW2PIdEe3wbTAb9ZIYh6h4hs4Yq4H_TG0ClVwMJxO24d2oB4DmgJpVOGjEaSeMSJtC8FlIq9iRYqMekpOXjaxkzZmH5Tb-ZVBlFgf4vg82rRpnZXJfGGwtzrkljI6jDgsbxKcA7q6IkhEIg=="   // sans paramètre, ou autre
  };

  var params = new URLSearchParams(window.location.search);
  var canal = (params.get("utm_source") || "direct").toLowerCase();
  var ALIAS = { "seo-google": "seo", google: "seo", "google-local": "seo", influenceurs: "influence", "social-ads": "social", socialads: "social", "qr-boutique": "qr", newsletter: "email", mail: "email" };
  if (ALIAS[canal]) { canal = ALIAS[canal]; }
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
  document.querySelectorAll(".carte dl > div").forEach(function (el, i) {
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
