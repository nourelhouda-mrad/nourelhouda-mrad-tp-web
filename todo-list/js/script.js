let formulaire = document.getElementById("formulaire");
let saisie = document.getElementById("saisie");
let erreur = document.getElementById("erreur");
let liste = document.getElementById("liste");
let compteur = document.getElementById("compteur");
let boutonsFiltre = document.querySelectorAll("[data-filtre]");

let taches = charger();
let filtre = "toutes";

// ===== Sauvegarde =====
function charger() {
  try {
    return JSON.parse(localStorage.getItem("taches")) || [];
  } catch (e) {
    return [];
  }
}

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// ===== Affichage =====
function creerBouton(texte, classe, action) {
  let bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.className = classe;
  bouton.addEventListener("click", action);
  return bouton;
}

function creerLigne(tache) {
  let li = document.createElement("li");
  li.classList.toggle("terminee", tache.terminee);

  let coche = document.createElement("input");
  coche.type = "checkbox";
  coche.checked = tache.terminee;
  coche.setAttribute("aria-label", "Terminée : " + tache.texte);
  coche.addEventListener("change", function () {
    tache.terminee = coche.checked;
    mettreAJour();
  });

  let texte = document.createElement("span");
  texte.textContent = tache.texte;

  let modifier = creerBouton("Modifier", "modifier", function () {
    modifierTache(tache, li, texte, modifier);
  });

  let supprimer = creerBouton("Supprimer", "supprimer", function () {
    taches.splice(taches.indexOf(tache), 1);
    mettreAJour();
  });

  li.append(coche, texte, modifier, supprimer);
  return li;
}

// Remplace le texte par un champ ; Entrée ou "OK" pour valider
function modifierTache(tache, li, texte, bouton) {
  let champ = document.createElement("input");
  champ.type = "text";
  champ.maxLength = 100;
  champ.value = tache.texte;
  champ.setAttribute("aria-label", "Modifier la tâche");
  li.replaceChild(champ, texte);
  champ.focus();

  function valider() {
    let nouveau = champ.value.trim();
    if (nouveau != "") {
      tache.texte = nouveau;
    }
    mettreAJour();
  }

  champ.addEventListener("keydown", function (e) {
    if (e.key == "Enter") {
      valider();
    }
  });
  bouton.replaceWith(creerBouton("OK", "modifier", valider));
}

function afficher() {
  liste.textContent = "";
  for (let tache of taches) {
    if (filtre == "toutes" || (filtre == "terminees") == tache.terminee) {
      liste.append(creerLigne(tache));
    }
  }
  let restantes = taches.filter(function (t) { return !t.terminee; }).length;
  compteur.textContent = "Tâches restantes : " + restantes;
}

function mettreAJour() {
  sauvegarder();
  afficher();
}

// ===== Événements =====
// La touche Entrée déclenche aussi "submit"
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  let texte = saisie.value.trim();
  if (texte == "") {
    erreur.textContent = "Écrivez une tâche avant d'ajouter.";
    return;
  }
  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false });
  saisie.value = "";
  mettreAJour();
});

for (let bouton of boutonsFiltre) {
  bouton.addEventListener("click", function () {
    filtre = bouton.dataset.filtre;
    for (let b of boutonsFiltre) {
      b.classList.toggle("actif", b == bouton);
    }
    afficher();
  });
}

afficher();
