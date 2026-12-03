const annee = 2026;

const missions = [
  "<strong>Mission</strong> : envoie un message à quelqu'un à qui tu n'as pas parlé depuis longtemps.",
  "<strong>Mission</strong> : prends une photo de la chose la plus ordinaire autour de toi. Regarde-la vraiment.",
  "<strong>Mission</strong> : bois un grand verre d'eau et respire une minute, sans écran.",
  "<strong>Mission</strong> : écris en une phrase ce dont tu es fier cette semaine.",
  "<strong>Mission</strong> : réécoute une chanson qui te rappelle un bon moment.",
  "<strong>Mission</strong> : range un petit coin de ton espace. Un seul, pas toute la pièce.",
  "<strong>Mission</strong> : remercie quelqu'un pour un détail que tu avais remarqué.",
  "<strong>Mission</strong> : sors dix minutes marcher, sans destination.",
  "<strong>Mission</strong> : écris un conseil que tu donnerais à toi-même d'il y a un an.",
  "<strong>Mission</strong> : fais une chose que tu repousses depuis trop longtemps, même pendant cinq minutes.",
];
let dernierIndice = -1;
const boost = document.getElementById("boost");
const phraseBoost = document.getElementById("phrase-boost");
boost.addEventListener("click", function () {
  let indice;
  do {
    indice = Math.floor(Math.random() * missions.length);
  } while (indice === dernierIndice);
  dernierIndice = indice;
  phraseBoost.innerHTML = missions[indice];
});
const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const noel = new Date(annee, 11, 25);
const afterNoel = new Date(annee + 1, 0, 1);

// Pour le message de Noël

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  "Bienvenue à l'Agence Photo-Temps, Daby. 🎞️ Pendant 24 jours, je serai ton agent : chaque case est une photo dans laquelle tu vas entrer. Règle d'or de la maison : on ne change pas le passé, on apprend à mieux vivre le présent. Prêt pour la première mission ?",

  "Mission du jour : retrouve une photo de toi prise il y a au moins un an. Regarde ton visage, ton décor, tout ce que tu ne remarquais pas à l'époque. Tu as parcouru plus de chemin que tu ne le crois.",

  "Un souvenir précieux se reconnaît à un détail : une odeur, une chanson, une blague. Aujourd'hui, note un souvenir et le petit détail qui le rend unique. Ce sont les détails qui gardent les moments vivants.",

  "Le passé est comme un cliché : on peut le regarder, pas le retoucher. Aujourd'hui, si un regret revient, dis-toi simplement : « Je ne peux pas le changer, mais je peux décider de la suite. »",

  "Prends une vraie photo aujourd'hui. Pas pour les autres, pour toi : un ciel, un repas, un coin de rue. Dans un an, tu seras content de pouvoir y retourner.",

  "Il y a quelqu'un qui a compté pour toi sans que tu le lui aies vraiment dit. Aujourd'hui, envoie-lui un message. Un remerciement en retard vaut mieux qu'un silence éternel.",

  "Pas besoin de tout retenir pour avancer. Choisis un souvenir à garder précieusement, un autre à laisser partir. Ton esprit a le droit de faire de la place.",

  "Mission difficile : fais confiance à quelqu'un aujourd'hui. Une vraie confiance, même toute petite. Les meilleures équipes se construisent ainsi, entre collègues comme entre amis.",

  "Si tu pouvais envoyer un conseil à toi-même d'il y a cinq ans, lequel serait-ce ? Écris-le en deux phrases. Voilà ce que tu sais aujourd'hui et que tu ignorais alors.",

  "Rappel de l'agence : tu n'as pas à tout expliquer pour être compris. Certaines choses se ressentent, se vivent, ou se disent au bon moment. Aucune pression.",

  "Aujourd'hui, regarde ce qui t'entoure comme si c'était une photo que tu devais décrire à quelqu'un : la lumière, les sons, les gens. Tu seras surpris de ce que tu avais cessé de voir.",

  "Mi-parcours : douze jours, douze photos. Mission du jour : trouve un moment où tu poses ton téléphone et où tu es entièrement là. Ça compte plus qu'un grand voyage.",

  "Il y a des promesses qu'on se fait à soi-même et qu'on oublie. Choisis-en une, petite, et tiens-la aujourd'hui. L'agence l'ajoute à ton dossier.",

  "Parfois, un simple « ça va aller », dit au bon moment, change toute une journée. Dis-le à quelqu'un qui en a besoin. Et à toi aussi.",

  "Les amis qu'on garde sont ceux avec qui on peut rire de tout et se taire sans gêne. Aujourd'hui, appelle l'un d'eux. Sans raison. Juste pour le plaisir.",

  "Tes anciens échecs sont des photos floues : on y voit quand même ce qui comptait. Qu'est-ce que celui-ci t'a appris ? Garde la leçon, jette la honte.",

  "Aujourd'hui, regarde un coucher de soleil, la pluie ou une rue vide, et reste cinq minutes. Rien d'autre. Ce n'est pas du temps perdu, c'est du temps gagné.",

  "Une bonne mission se prépare : choisis un objectif pour la semaine, un seul, et écris la première étape. Ce qui est écrit avance plus vite.",

  "Pense à quelqu'un qui s'est éloigné ou qui est parti. Tu peux garder le souvenir sans garder la douleur. Dis simplement merci pour ce qui a été.",

  "Ton histoire n'est pas une suite de ratés ou de réussites : c'est un album. Tous les moments, même les plus ordinaires, y ont leur place. Feuillette-le avec bienveillance.",

  "Dans quelques jours, c'est Noël. Écris trois moments de cette année que tu voudrais revivre. Pas pour les refaire, mais pour te rappeler qu'ils ont existé.",

  "Aujourd'hui, fais une petite chose gentille sans que personne le sache. Rien d'énorme. C'est ce genre d'acte qui fait vraiment le dossier d'un bon agent.",

  "Relis les messages des jours passés : lequel t'a touché ? Garde-le près de toi. Il y a de grandes chances que ce soit celui dont tu avais besoin à ce moment-là.",

  "Demain, c'est Noël. 24 photos, 24 missions, et un agent qui a bien travaillé : toi. Le passé reste ce qu'il est, mais le présent t'appartient, et l'avenir aussi. Joyeux Noël, Daby. 🎄 — L'Agence",
];
for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message =
        "Cette photo n'est pas encore développée, Daby 🎞️\nReviens à la date indiquée.";
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});
if (dateDuJour.getTime() === noel.getTime()) {
  messageFinal.textContent =
    "Joyeux Noël, Daby 🎄\n\nL'agence ferme ses portes aujourd'hui, mais ton dossier reste ouvert : 24 missions accomplies, et autant de moments gardés.\n\nLe passé reste ce qu'il est. Le présent, lui, t'appartient.\n\n— L'Agence Photo-Temps";
} else if (dateDuJour > noel && dateDuJour < afterNoel) {
  messageFinal.textContent =
    "L'agence est fermée pour les fêtes, mais toutes les photos restent accessibles.\n\nReviens en feuilleter une quand tu en as besoin. 🎞️";
} else if (dateDuJour >= afterNoel) {
  messageFinal.textContent =
    "Nouvelle année, nouveau chapitre.\n\nJe me la souhaite audacieuse, drôle et pleine de petites victoires. Bonne année, Daby ! 🎉\n\n— L'Agence Photo-Temps";
} else {
  messageFinal.textContent = "C'est bientôt Noël ! 🎅";
}
