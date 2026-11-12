-- Activation des clés étrangères dans SQLite
PRAGMA foreign_keys = ON;

-- 1. Table des catégories (avec gestion des sous-catégories)
CREATE TABLE IF NOT EXISTS categorie (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    id_parent INTEGER NULL,
    FOREIGN KEY (id_parent) REFERENCES categorie(id) ON DELETE SET NULL
);

-- 2. Table des recettes
CREATE TABLE IF NOT EXISTS recette (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    description TEXT,
    image TEXT,
    nb_pieces INTEGER NOT NULL DEFAULT 1,
    temps_prepa INTEGER, -- en minutes
    date_creation DATE DEFAULT CURRENT_DATE,
    est_nouveaute BOOLEAN DEFAULT 1,
    id_categorie INTEGER,
    FOREIGN KEY (id_categorie) REFERENCES categorie(id) ON DELETE SET NULL
);

-- 3. Table des ingrédients
CREATE TABLE IF NOT EXISTS ingredient (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL UNIQUE,
    unite_defaut TEXT NOT NULL, -- g, ml, pièce, c.à.s...
    allergene TEXT NULL
);

-- 4. Table de liaison Recette <-> Ingrédient
CREATE TABLE IF NOT EXISTS recette_ingredient (
    id_recette INTEGER NOT NULL,
    id_ingredient INTEGER NOT NULL,
    quantite REAL NOT NULL,
    unite TEXT NOT NULL,
    PRIMARY KEY (id_recette, id_ingredient),
    FOREIGN KEY (id_recette) REFERENCES recette(id) ON DELETE CASCADE,
    FOREIGN KEY (id_ingredient) REFERENCES ingredient(id) ON DELETE RESTRICT
);

-- 5. Table des étapes de préparation
CREATE TABLE IF NOT EXISTS etape (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_recette INTEGER NOT NULL,
    numero_ordre INTEGER NOT NULL,
    instruction TEXT NOT NULL,
    FOREIGN KEY (id_recette) REFERENCES recette(id) ON DELETE CASCADE
);

-- ==========================================
-- JEU DE DONNÉES DE TEST (CHOCONATH)
-- ==========================================

-- Catégories principales et sous-catégories
INSERT INTO categorie (id, nom, id_parent) VALUES 
(1, 'Chocolats', NULL),
(2, 'Gâteaux', NULL),
(3, 'Oursons guimauve', 1),
(4, 'Sucettes chocolat', 1);

-- Ingrédients
INSERT INTO ingredient (id, nom, unite_defaut, allergene) VALUES 
(1, 'Chocolat noir 70%', 'g', NULL),
(2, 'Sucre blanc', 'g', NULL),
(3, 'Gélatine en feuille', 'g', NULL),
(4, 'Blanc d''œuf', 'g', 'Œuf'),
(5, 'Beurre doux', 'g', 'Lait');

-- Recette 1 : Oursons guimauve (base de 20 pièces)
INSERT INTO recette (id, nom, description, nb_pieces, temps_prepa, est_nouveaute, id_categorie) VALUES 
(1, 'Oursons guimauve vanille & chocolat noir', 'Guimauve fondante à la vanille enrobée d''une coque croquante de chocolat noir.', 20, 45, 1, 3);

-- Ingrédients pour les 20 oursons
INSERT INTO recette_ingredient (id_recette, id_ingredient, quantite, unite) VALUES 
(1, 1, 250, 'g'),  -- 250g chocolat noir
(1, 2, 180, 'g'),  -- 180g sucre
(1, 3, 10, 'g'),   -- 10g gélatine
(1, 4, 60, 'g');   -- 60g blanc d'œuf

-- Étapes pour les oursons
INSERT INTO etape (id_recette, numero_ordre, instruction) VALUES 
(1, 1, 'Tempérer le chocolat noir et chemiser les moules à oursons.'),
(1, 2, 'Préparer le sirop de sucre à 118°C et le verser sur les blancs montés avec la gélatine fondue.'),
(1, 3, 'Pocher la guimauve dans les coques, laisser croûter 2h puis refermer avec du chocolat.');