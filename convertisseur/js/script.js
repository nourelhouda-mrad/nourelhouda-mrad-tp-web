// Valeur de chaque unité dans l'unité de base (mètre, kilogramme)
let facteurs = {
  longueur: { "Millimètre": 0.001, "Centimètre": 0.01, "Mètre": 1, "Kilomètre": 1000 },
  masse: { "Gramme": 0.001, "Kilogramme": 1, "Tonne": 1000 }
};
let temperatures = ["Celsius", "Fahrenheit", "Kelvin"];

let categorie = document.getElementById("categorie");
let valeur = document.getElementById("valeur");
let depart = document.getElementById("depart");
let arrivee = document.getElementById("arrivee");
let erreur = document.getElementById("erreur");
let resultat = document.getElementById("resultat");

// Remplit les deux listes selon la catégorie choisie
function remplirUnites() {
  let unites = categorie.value == "temperature"
    ? temperatures
    : Object.keys(facteurs[categorie.value]);
  depart.textContent = "";
  arrivee.textContent = "";
  for (let unite of unites) {
    depart.append(new Option(unite, unite));
    arrivee.append(new Option(unite, unite));
  }
  arrivee.selectedIndex = 1;
}

// Passe par le Celsius comme unité intermédiaire
function convertirTemperature(v, de, vers) {
  let c = v;
  if (de == "Fahrenheit") {
    c = (v - 32) * 5 / 9;
  } else if (de == "Kelvin") {
    c = v - 273.15;
  }
  if (vers == "Fahrenheit") {
    return c * 9 / 5 + 32;
  } else if (vers == "Kelvin") {
    return c + 273.15;
  }
  return c;
}

function convertir() {
  erreur.textContent = "";
  resultat.textContent = "";

  // La virgule décimale est acceptée
  let texte = valeur.value.trim().replace(",", ".");
  let v = Number(texte);
  if (texte == "") {
    erreur.textContent = "Saisissez une valeur.";
    return;
  }
  if (!Number.isFinite(v)) {
    erreur.textContent = "La valeur doit être un nombre.";
    return;
  }

  let r;
  if (categorie.value == "temperature") {
    if (convertirTemperature(v, depart.value, "Kelvin") < 0) {
      erreur.textContent = "Température inférieure au zéro absolu.";
      return;
    }
    r = convertirTemperature(v, depart.value, arrivee.value);
  } else {
    let table = facteurs[categorie.value];
    r = v * table[depart.value] / table[arrivee.value];
  }

  // Au plus 6 décimales, affichage à la française
  resultat.textContent = r.toLocaleString("fr-FR", { maximumFractionDigits: 6 }) +
    " (" + arrivee.value + ")";
}

categorie.addEventListener("change", function () {
  remplirUnites();
  convertir();
});
valeur.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);

document.getElementById("inverser").addEventListener("click", function () {
  let ancien = depart.value;
  depart.value = arrivee.value;
  arrivee.value = ancien;
  convertir();
});

document.getElementById("formulaire").addEventListener("submit", function (e) {
  e.preventDefault();
});

remplirUnites();
