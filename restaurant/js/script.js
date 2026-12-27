// ===== Menu hamburger =====
let btnMenu = document.getElementById("btnMenu");
let menu = document.getElementById("menu");

function changerMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  btnMenu.setAttribute("aria-expanded", ouvert);
}

btnMenu.addEventListener("click", function () {
  changerMenu(!menu.classList.contains("ouvert"));
});

// Fermer le menu après un clic sur un lien
menu.addEventListener("click", function (e) {
  if (e.target.tagName == "A") {
    changerMenu(false);
  }
});

// ===== Validation de la réservation =====
function isalpha(ch) {
  let alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZÀÂÇÉÈÊËÎÏÔÙÛÜ -";
  for (let i = 0; i < ch.length; i++) {
    if (alpha.indexOf(ch[i].toUpperCase()) == -1) {
      return false;
    }
  }
  return true;
}

function marquer(champ, idErreur, invalide, message) {
  champ.classList.toggle("invalide", invalide);
  champ.classList.toggle("valide", !invalide);
  document.getElementById(idErreur).textContent = invalide ? message : "";
  return !invalide;
}

function verifNom() {
  let champ = document.getElementById("nom");
  let nom = champ.value.trim();
  return marquer(champ, "erreurNom",
    nom == "" || nom.length > 30 || isalpha(nom) == false, "Nom invalide !");
}

// Date du jour au format AAAA-MM-JJ (heure locale)
function aujourdhui() {
  let d = new Date();
  let mois = String(d.getMonth() + 1).padStart(2, "0");
  let jour = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + mois + "-" + jour;
}

function verifDate() {
  let champ = document.getElementById("date");
  return marquer(champ, "erreurDate",
    champ.value == "" || champ.value < aujourdhui(), "Choisissez une date à partir d'aujourd'hui.");
}

function verifPersonnes() {
  let champ = document.getElementById("personnes");
  let n = Number(champ.value);
  return marquer(champ, "erreurPersonnes",
    !Number.isInteger(n) || n < 1 || n > 12, "Entrez un nombre entier de 1 à 12.");
}

let formulaire = document.getElementById("formulaire");

formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  let resultats = [verifNom(), verifDate(), verifPersonnes()];
  let confirmation = document.getElementById("confirmation");
  if (resultats.indexOf(false) == -1) {
    confirmation.textContent = "Réservation valide (démonstration, aucun envoi).";
  } else {
    confirmation.textContent = "";
  }
});
