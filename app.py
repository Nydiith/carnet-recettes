import sqlite3
from flask import Flask, render_template

app = Flask(__name__)

# Fonction pour se connecter à la base de données SQLite
def get_db_connection():
    conn = sqlite3.connect('database/choconath.db')
    conn.row_factory = sqlite3.Row  # Permet d'accéder aux colonnes par leur nom
    return conn

@app.route("/")
def accueil():
    conn = get_db_connection()
    # On récupère uniquement les catégories principales (celles qui n'ont pas de parent)
    categories = conn.execute('SELECT * FROM categorie WHERE id_parent IS NULL').fetchall()
    conn.close()
    return render_template('accueil.html', categories=categories)
@app.route('/maquette')
def maquette():
    return render_template('maquette.html')
if __name__ == "__main__":
    app.run(debug=True)