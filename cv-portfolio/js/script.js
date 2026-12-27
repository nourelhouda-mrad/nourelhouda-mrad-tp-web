//  Mode sombre / clair 
const btnTheme = document.querySelector("#btn-theme");

function appliquerTheme(sombre) {
    document.body.classList.toggle("sombre", sombre);
    btnTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
    btnTheme.setAttribute("aria-pressed", String(sombre));
}

appliquerTheme(localStorage.getItem("theme") === "sombre");

btnTheme.addEventListener("click", () => {
    const sombre = !document.body.classList.contains("sombre");
    appliquerTheme(sombre);
    localStorage.setItem("theme", sombre ? "sombre" : "clair");
});

//  Bouton « Retour en haut »
const btnHaut = document.querySelector("#btn-haut");

window.addEventListener("scroll", () => {
    btnHaut.hidden = window.scrollY < 300;
});

btnHaut.addEventListener("click", () => window.scrollTo({ top: 0 }));

// Animation des compétences à l'apparition 
const competences = document.querySelector(".competences");
competences.classList.add("cachee");

const observateur = new IntersectionObserver((entrees) => {
    if (entrees[0].isIntersecting) {
    competences.classList.remove("cachee");
    observateur.disconnect();
    }
});
observateur.observe(competences);

//  Validation du formulaire 

const formulaire = document.querySelector("#formulaire");
const confirmation = document.querySelector("#confirmation");
const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Affiche (ou efface) l'erreur d'un champ et indique s'il est valide
function verifier(id, estValide, message) {
  const champ = document.querySelector("#" + id);
  const valide = estValide(champ.value.trim());
  champ.classList.toggle("invalide", !valide);
  champ.setAttribute("aria-invalid", String(!valide));
  document.querySelector("#erreur-" + id).textContent = valide ? "" : message;
  return valide;
}

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();

  const resultats = [
    verifier("nom", (v) => v.length >= 2, "Saisissez au moins 2 caractères."),
    verifier("email", (v) => formatEmail.test(v), "Saisissez une adresse comme nom@exemple.com."),
    verifier("message", (v) => v.length >= 10, "Saisissez au moins 10 caractères."),
  ];

  if (resultats.every(Boolean)) {
    confirmation.textContent = "Formulaire valide. (Démonstration : aucun message n'est envoyé.)";
    formulaire.reset();
  } else {
    confirmation.textContent = "";
  }
});
