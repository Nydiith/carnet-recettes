// Catalogue relié aux photos de 'static/assets/ 
const catalogue = [
    {
        nom: "Confiserie",
        image: "/'static/assets/oursons-guimauve.jpg",
        sousCategories: [
            {
                nom: "Guimauve",
                image: "/'static/assets/oursons-guimauve.jpg",
                variantes: [
                    { nom: "Ourson guimauve chocolat lait", recetteId: "ourson_guimauve", image: "/'static/assets/oursons-guimauve.jpg" },
                    { nom: "Rennes guimauve de Noël", recetteId: "ourson_guimauve", image: "/'static/assets/rennes-noel.jpeg" },
                    { nom: "Manala guimauve", recetteId: "ourson_guimauve", image: "/'static/assets/manala-noel.png" },
                    { nom: "Fantôme guimauve (Halloween)", recetteId: "ourson_guimauve", image: "/'static/assets/fantome-halloween.png" }
                ]
            },
            { nom: "Pâte de fruit", variantes: [{ nom: "Pâte de fruit passion", recetteId: "ourson_guimauve" }] },
            { nom: "Nougat", variantes: [{ nom: "Nougat blanc amandes & pistaches", recetteId: "ourson_guimauve" }] }
        ]
    },
    {
        nom: "Noël & Fêtes",
        image: "/'static/assets/buche-noel.webp",
        sousCategories: [
            {
                nom: "Bûches",
                image: "/'static/assets/buche-framboise-pistache.jpg",
                variantes: [
                    { nom: "Bûche framboise pistache", recetteId: "eclair_choco", image: "/'static/assets/buche-framboise-pistache.jpg" },
                    { nom: "Bûche chocolat blanc", recetteId: "eclair_choco", image: "/'static/assets/buche-chocolat-blanc.png" },
                    { nom: "Bûche Noël chocolat crème", recetteId: "eclair_choco", image: "/'static/assets/buche-noel-chocolat-creme.jpg" },
                    { nom: "Bûche festive de Noël", recetteId: "eclair_choco", image: "/'static/assets/buche-noel.webp" }
                ]
            },
            {
                nom: "Chocolats de Noël",
                image: "/'static/assets/chocolat-noel.png",
                variantes: [
                    { nom: "Assortiment chocolats de Noël", recetteId: "ourson_guimauve", image: "/'static/assets/chocolat-noel.png" },
                    { nom: "Manala de Noël", recetteId: "ourson_guimauve", image: "/'static/assets/manala-noel.png" }
                ]
            }
        ]
    },
    {
        nom: "Chocolat",
        image: "/'static/assets/tablette-chocolat-dubai.jpg",
        sousCategories: [
            {
                nom: "Tablettes",
                image: "/'static/assets/tablette-chocolat-dubai.jpg",
                variantes: [
                    { nom: "Tablette Dubaï (Kadaïf & Pistache)", recetteId: "ourson_guimauve", image: "/'static/assets/tablette-chocolat-dubai.jpg" },
                    { nom: "Tablette façon Twix", recetteId: "ourson_guimauve" }
                ]
            },
            { nom: "Bonbons pralinés", image: "/'static/assets/chocolat-noel.png", variantes: [{ nom: "Bonbons praliné noisette", recetteId: "ourson_guimauve", image: "/'static/assets/chocolat-noel.png" }] },
            { nom: "Pâte à tartiner", variantes: [{ nom: "Pâte à tartiner maison", recetteId: "ourson_guimauve" }] }
        ]
    },
    {
        nom: "Tarte",
        image: "/'static/assets/tarte-citron-meringuee.jpg",
        sousCategories: [
            {
                nom: "Tarte citron meringuée",
                image: "/'static/assets/tarte-citron-meringuee.jpg",
                variantes: [{ nom: "Tarte citron meringuée", recetteId: "eclair_choco", image: "/'static/assets/tarte-citron-meringuee.jpg" }]
            },
            {
                nom: "Tarte rhubarbe meringuée",
                image: "/'static/assets/tarte-rhubarbe-meringuee.png",
                variantes: [{ nom: "Tarte rhubarbe meringuée", recetteId: "eclair_choco", image: "/'static/assets/tarte-rhubarbe-meringuee.png" }]
            },
            { nom: "Tarte crunchy cacahuète", variantes: [{ nom: "Tarte crunchy cacahuète", recetteId: "eclair_choco" }] },
            { nom: "Tarte vanille pécan", variantes: [{ nom: "Tarte vanille pécan", recetteId: "eclair_choco" }] }
        ]
    },
    {
        nom: "Pâte à choux",
        sousCategories: [
            {
                nom: "Éclair",
                variantes: [
                    { nom: "Éclair Chocolat", recetteId: "eclair_choco" },
                    { nom: "Éclair Pistache Framboise", recetteId: "eclair_choco" }
                ]
            },
            { nom: "Paris-Brest", variantes: [{ nom: "Paris-Brest Praliné Noisette", recetteId: "eclair_choco" }] }
        ]
    },
    {
        nom: "Entremets",
        sousCategories: [
            { nom: "Royal chocolat", variantes: [{ nom: "Royal chocolat croustillant", recetteId: "eclair_choco" }] },
            { nom: "Cocooning", variantes: [{ nom: "Entremets Cocooning", recetteId: "eclair_choco" }] },
            { nom: "Vanille framboise", variantes: [{ nom: "Entremets Vanille Framboise", recetteId: "eclair_choco" }] }
        ]
    }
];

const recettes = {
    ourson_guimauve: {
        titre: "Ourson Guimauve Enrobé Chocolat Lait",
        basePieces: 16,
        mouleDefaut: "Moule ourson Matfer (x16)",
        ingredients: [
            { nom: "Sucre semoule", qte: 220, unite: "g", estSousRecette: false },
            { nom: "Eau", qte: 75, unite: "g", estSousRecette: false },
            { nom: "Sucre inverti (Trimoline)", qte: 90, unite: "g", estSousRecette: false },
            { nom: "Gélatine feuille (200 blooms)", qte: 12, unite: "g", estSousRecette: false },
            { nom: "Gousse de vanille", qte: 1, unite: "pce", estSousRecette: false },
            { nom: "Chocolat de couverture lait 40% (enrobage)", qte: 350, unite: "g", estSousRecette: false }
        ],
        etapes: [
            "Réhydrater la gélatine dans un grand volume d'eau froide pendant 15 minutes.",
            "Cuire l'eau, le sucre semoule et la moitié du sucre inverti à 110°C.",
            "Verser le sirop chaud sur le reste du sucre inverti et la gélatine essorée dans la cuve du batteur.",
            "Fouetter à vitesse maximale jusqu'à refroidissement (environ 35°C) et obtention d'un ruban ferme.",
            "Pocher dans les empreintes du moule ourson préalablement chablonnées au chocolat au lait tempéré."
        ]
    },
    eclair_choco: {
        titre: "Éclair au Chocolat Intense",
        basePieces: 12,
        mouleDefaut: "Plaque 12 éclairs",
        ingredients: [
            { nom: "Pâte à choux (Recette de base)", qte: 400, unite: "g", estSousRecette: true, cible: "pate_choux_base" },
            { nom: "Ganache montée chocolat noir 70%", qte: 550, unite: "g", estSousRecette: true, cible: "ganache_base" },
            { nom: "Fondant pâtissier", qte: 200, unite: "g", estSousRecette: false },
            { nom: "Cacao poudre non sucré", qte: 15, unite: "g", estSousRecette: false }
        ],
        etapes: [
            "Dresser des bâtons de 13 cm de pâte à choux à la douille petit four sur plaque perforée.",
            "Cuire à 175°C pendant 30 à 35 minutes sans ouvrir la porte du four.",
            "Garnir généreusement les éclairs refroidis avec la ganache chocolat noir à l'aide d'une douille unie.",
            "Glacer le dessus avec le fondant mis au point à 37°C."
        ]
    },
    ganache_base: {
        titre: "Sous-recette : Ganache Chocolat Noir 70%",
        basePieces: 550,
        mouleDefaut: "Masse totale en grammes",
        ingredients: [
            { nom: "Crème liquide entière 35%", qte: 300, unite: "g", estSousRecette: false },
            { nom: "Chocolat noir couverture 70%", qte: 220, unite: "g", estSousRecette: false },
            { nom: "Beurre doux", qte: 30, unite: "g", estSousRecette: false }
        ],
        etapes: [
            "Porter la crème liquide à ébullition.",
            "Verser en 3 fois sur le chocolat noir haché en créant un noyau élastique à la maryse.",
            "Incorporer le beurre froid en dés à 40°C et mixer au mixeur plongeant."
        ]
    },
    pate_choux_base: {
        titre: "Sous-recette : Pâte à Choux de Base",
        basePieces: 400,
        mouleDefaut: "Masse totale en grammes",
        ingredients: [
            { nom: "Lait entier", qte: 100, unite: "g", estSousRecette: false },
            { nom: "Eau", qte: 100, unite: "g", estSousRecette: false },
            { nom: "Beurre doux", qte: 85, unite: "g", estSousRecette: false },
            { nom: "Farine T55", qte: 115, unite: "g", estSousRecette: false },
            { nom: "Œufs entiers", qte: 200, unite: "g", estSousRecette: false }
        ],
        etapes: [
            "Faire bouillir l'eau, le lait, le beurre, une pincée de sel et de sucre.",
            "Hors du feu, ajouter la farine en une fois et dessécher la panade sur feu doux.",
            "Incorporer les œufs battus progressivement jusqu'à obtenir un bec d'oiseau souple."
        ]
    }
};

let recetteActuelle = null;
let catCourante = null;
let sousCatCourante = null;

function creerVisuelCarte(item) {
    if (item.image) {
        return `<img src="${item.image}" alt="${item.nom}" class="card-img">`;
    }
    const initiales = item.nom.substring(0, 2).toUpperCase();
    return `<div class="card-placeholder">${initiales}</div>`;
}

function cacherTout() {
    document.getElementById("vue-accueil").classList.add("hidden");
    document.getElementById("vue-navigation").classList.add("hidden");
    document.getElementById("vue-recette").classList.add("hidden");
    document.getElementById("vue-formulaire").classList.add("hidden");
}

function afficherAccueil() {
    cacherTout();
    document.getElementById("vue-accueil").classList.remove("hidden");
    document.getElementById("breadcrumb").innerHTML = `<span>Accueil</span>`;

    const grille = document.getElementById("grille-categories");
    grille.innerHTML = "";
    catalogue.forEach((cat, idx) => {
        grille.innerHTML += `
            <div class="card" onclick="ouvrirCategorie(${idx})">
                ${creerVisuelCarte(cat)}
                <div class="card-body">
                    <h3>${cat.nom}</h3>
                </div>
            </div>
        `;
    });
}

function ouvrirCategorie(idxCat) {
    catCourante = catalogue[idxCat];
    cacherTout();
    document.getElementById("vue-navigation").classList.remove("hidden");
    document.getElementById("breadcrumb").innerHTML = `
        <span class="link" onclick="afficherAccueil()">Accueil</span> › <span>${catCourante.nom}</span>
    `;
    document.getElementById("nav-titre").textContent = catCourante.nom;
    document.getElementById("nav-sous-titre").textContent = "Et une pincée de sucre pour un soupçon de bonheur !";

    const grille = document.getElementById("grille-navigation");
    grille.innerHTML = "";
    catCourante.sousCategories.forEach((sc, idxSc) => {
        grille.innerHTML += `
            <div class="card" onclick="ouvrirSousCategorie(${idxCat}, ${idxSc})">
                ${creerVisuelCarte(sc)}
                <div class="card-body">
                    <h3>${sc.nom}</h3>
                </div>
            </div>
        `;
    });
}

function ouvrirSousCategorie(idxCat, idxSc) {
    catCourante = catalogue[idxCat];
    sousCatCourante = catCourante.sousCategories[idxSc];
    cacherTout();
    document.getElementById("vue-navigation").classList.remove("hidden");
    document.getElementById("breadcrumb").innerHTML = `
        <span class="link" onclick="afficherAccueil()">Accueil</span> › 
        <span class="link" onclick="ouvrirCategorie(${idxCat})">${catCourante.nom}</span> › 
        <span>${sousCatCourante.nom}</span>
    `;
    document.getElementById("nav-titre").textContent = sousCatCourante.nom;
    document.getElementById("nav-sous-titre").textContent = "Sélectionne une création pour ouvrir sa fiche technique";

    const grille = document.getElementById("grille-navigation");
    grille.innerHTML = "";
    sousCatCourante.variantes.forEach((v) => {
        grille.innerHTML += `
            <div class="card" onclick="ouvrirRecette('${v.recetteId}', '${v.nom.replace(/'/g, "\\'")}')">
                ${creerVisuelCarte(v)}
                <div class="card-body">
                    <h3>${v.nom}</h3>
                </div>
            </div>
        `;
    });
}

function ouvrirRecette(recetteId, titrePersonnalise = null) {
    recetteActuelle = recettes[recetteId];
    cacherTout();
    document.getElementById("vue-recette").classList.remove("hidden");

    const titreAffiche = titrePersonnalise || recetteActuelle.titre;
    document.getElementById("recette-titre").textContent = titreAffiche;
    document.getElementById("recette-meta").textContent = `Recette de base : ${recetteActuelle.basePieces} • Référence : ${recetteActuelle.mouleDefaut}`;

    document.getElementById("input-plaques").value = 1;
    document.getElementById("input-pieces").value = recetteActuelle.basePieces;

    const etapesDiv = document.getElementById("liste-etapes");
    etapesDiv.innerHTML = "";
    recetteActuelle.etapes.forEach((etape, i) => {
        etapesDiv.innerHTML += `
            <div class="step-item">
                <div class="step-num">${i + 1}</div>
                <div>${etape}</div>
            </div>
        `;
    });

    afficherIngredients(recetteActuelle.basePieces);
}

function changerMoule() {
    const empreintes = parseInt(document.getElementById("select-moule").value);
    const plaques = parseInt(document.getElementById("input-plaques").value) || 1;
    const totalPieces = empreintes * plaques;
    document.getElementById("input-pieces").value = totalPieces;
    afficherIngredients(totalPieces);
}

function recalculer() {
    changerMoule();
}

function recalculerDepuisPieces() {
    const pieces = parseInt(document.getElementById("input-pieces").value) || 1;
    afficherIngredients(pieces);
}

function afficherIngredients(ciblePieces) {
    const coeff = ciblePieces / recetteActuelle.basePieces;
    const ul = document.getElementById("liste-ingredients");
    ul.innerHTML = "";

    recetteActuelle.ingredients.forEach((ing) => {
        const qteCalculee = Math.round(ing.qte * coeff * 10) / 10;
        const badgeSousRecette = ing.estSousRecette
            ? `<span class="sub-recipe-tag" onclick="ouvrirRecette('${ing.cible}')">Sous-recette</span>`
            : "";

        ul.innerHTML += `
            <li class="ing-item">
                <span>${ing.nom} ${badgeSousRecette}</span>
                <span class="ing-qty">${qteCalculee} ${ing.unite}</span>
            </li>
        `;
    });
}

function afficherFormulaire(modeEdition = false) {
    cacherTout();
    document.getElementById("vue-formulaire").classList.remove("hidden");
    document.getElementById("form-titre").textContent = modeEdition
        ? "Modifier la recette"
        : "Ajouter une nouvelle création";
}

// Lancement initial
afficherAccueil();