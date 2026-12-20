// Combattants
let combatt1 = {
  name: prompt("Nom du joueur 1"),
  health: 100,
  attackPower: 15,
  precision: 0.8,
};

let combatt2 = {
  name: prompt("Nom du joueur 2"),
  health: 100,
  attackPower: 5,
  precision: 0.9,
};

let combatt3 = {
  name: prompt("Nom du joueur 3"),
  health: 100,
  attackPower: 25,
  precision: 0.5,
};

let joueurs = [combatt1, combatt2, combatt3];

function checkPrecision(c) {
  return Math.random() < c.precision;
}

function compterVivants() {
  let compteur = 0;
  for (let i = 0; i < joueurs.length; i++) {
    if (joueurs[i].health > 0) {
      compteur = compteur + 1;
    }
  }
  return compteur;
}

function choisirCible(p) {
  let cible = p + 1;
  if (cible === 3) {
    cible = 0;
  }

  if (joueurs[cible].health <= 0) {
    cible = cible + 1;
    if (cible === 3) {
      cible = 0;
    }
  }

  return joueurs[cible];
}

// Combat
let tour = 1;

while (persoVivants() > 1) {
  console.log("----- Tour " + tour + " -----");

  for (let i = 0; i < joueurs.length; i++) {
    let attaquant = joueurs[i];

    if (attaquant.health <= 0) {
      continue;
    }

    if (persoVivants() === 1) {
      break;
    }

    let cible = choisirCible(i);

    if (checkPrecision(attaquant)) {
      cible.health = cible.health - attaquant.attackPower;
      console.log(
        attaquant.name + " touche " + cible.name +
        " avec " + attaquant.attackPower + " degats"
      );

      if (cible.health <= 0) {
        cible.health = 0;
        console.log(cible.name + " est elimine !");
      } else {
        console.log(cible.name + " a maintenant " + cible.health + " PV");
      }
    } else {
      console.log(attaquant.name + " rate son attaque contre " + cible.name);
    }
  }

  tour = tour + 1;
}
for (let i = 0; i < joueurs.length; i++) {
  if (joueurs[i].health > 0) {
    console.log("Le Joeur " + joeurs[i].name + " a gagne!!!!!");
  }
}