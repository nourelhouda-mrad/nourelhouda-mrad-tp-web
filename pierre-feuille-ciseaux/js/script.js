let choixPossibles = ["pierre", "feuille", "ciseaux"];
// Chaque choix bat celui qui lui est associé
let bat = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };
const SCORE_FINAL = 5;

let boutons = document.querySelectorAll("[data-choix]");
let score = document.getElementById("score");
let resultat = document.getElementById("resultat");
let historique = document.getElementById("historique");

let scoreJoueur = 0;
let scoreOrdi = 0;

function afficherScore() {
  score.textContent = "Vous : " + scoreJoueur + " | Ordinateur : " + scoreOrdi;
}

function activerBoutons(actif) {
  for (let bouton of boutons) {
    bouton.disabled = !actif;
  }
}

// Relance l'animation CSS du résultat
function animer() {
  resultat.classList.remove("anime");
  void resultat.offsetWidth;
  resultat.classList.add("anime");
}

function jouer(joueur) {
  let ordi = choixPossibles[Math.floor(Math.random() * choixPossibles.length)];
  let issue;

  if (joueur == ordi) {
    issue = "Égalité";
  } else if (bat[joueur] == ordi) {
    issue = "Gagné";
    scoreJoueur++;
  } else {
    issue = "Perdu";
    scoreOrdi++;
  }

  let manche = "Vous : " + joueur + ", ordinateur : " + ordi + ". " + issue + " !";
  resultat.textContent = manche;

  let ligne = document.createElement("li");
  ligne.textContent = manche;
  historique.append(ligne);
  afficherScore();

  if (scoreJoueur == SCORE_FINAL || scoreOrdi == SCORE_FINAL) {
    resultat.textContent = scoreJoueur == SCORE_FINAL
      ? "Bravo, vous gagnez la partie !"
      : "L'ordinateur gagne la partie.";
    activerBoutons(false);
  }
  animer();
}

for (let bouton of boutons) {
  bouton.addEventListener("click", function () {
    jouer(bouton.dataset.choix);
  });
}

document.getElementById("reinitialiser").addEventListener("click", function () {
  scoreJoueur = 0;
  scoreOrdi = 0;
  afficherScore();
  historique.textContent = "";
  resultat.textContent = "Faites votre choix.";
  activerBoutons(true);
});
