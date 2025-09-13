# Gestion de Bibliothèque en Ligne

## Objectif
Ce projet implémente une application de gestion de bibliothèque en ligne basée sur une architecture **3-tiers** et une approche **microservices**.

## Structure du projet

```
auth-service/          # Service d'authentification (inscription, login, API key)
bibliotheque-back/     # Backend PHP (exposition basique d'API)
bibliotheque-front/    # Frontend (HTML/JS avec Tailwind/Bootstrap)
catalogue-service/     # Service Catalogue (CRUD livres - PostgreSQL)
emprunts-service/      # Service Emprunts (gestion emprunts/retours - PostgreSQL)
gateway/               # API Gateway (centralise et sécurise l’accès aux services)
docs/
   └── architecture.png # Schéma de l'architecture
```

## Architecture

- **Couche Présentation** : `bibliotheque-front`
- **Couche Métier (microservices)** : `auth-service`, `catalogue-service`, `emprunts-service`
- **Couche Données** : PostgreSQL
- **API Gateway** : `gateway`

![Architecture](docs/architecture.png)

## Services et Endpoints

### 1. Auth Service (port 3003)
- `POST /login` : Connexion utilisateur (retourne une API Key fixe : `secret123`)
- `POST /register` : Inscription utilisateur (simulation)

### 2. Catalogue Service (port 3001)
- `GET /livres` : Liste des livres
- `POST /livres` : Ajouter un livre
- `PUT /livres/:id` : Modifier disponibilité

### 3. Emprunts Service (port 3002)
- `GET /emprunts` : Liste des emprunts
- `POST /emprunts` : Créer un emprunt
- `PUT /emprunts/:id/retour` : Retourner un livre

### 4. API Gateway (port 9000)
Proxy vers les services :
- `/catalogue/*` → Catalogue Service
- `/emprunts/*` → Emprunts Service
- `/bibliotheque/*` → Backend PHP

## Sécurité
Tous les microservices vérifient l'en-tête :

```
X-API-KEY: secret123
```

## Installation et exécution

1. **Cloner le projet**
```bash
git clone <repo_url>
cd projet-bibliotheque
```

2. **Installer les dépendances**
```bash
cd catalogue-service && npm install
cd ../emprunts-service && npm install
cd ../auth-service && npm install
cd ../gateway && npm install
```

3. **Base de données (PostgreSQL)**
Créer une base `bibliotheque` avec tables :

```sql
CREATE TABLE livres (
    id SERIAL PRIMARY KEY,
    titre VARCHAR(255),
    auteur VARCHAR(255),
    annee_publication INT,
    disponible BOOLEAN DEFAULT TRUE
);

CREATE TABLE emprunts (
    id SERIAL PRIMARY KEY,
    livre_id INT REFERENCES livres(id),
    emprunter VARCHAR(255),
    date_retour DATE
);
```

4. **Lancer les services**
```bash
node catalogue-service/server.js
node emprunts-service/server.js
node auth-service/server.js
node gateway/server.js
```

5. **Tester avec Postman**
Ajouter `X-API-KEY: secret123` dans chaque requête.

## Choix technologiques
- **Node.js + Express** pour microservices (rapidité et simplicité)
- **PostgreSQL** pour stockage relationnel robuste
- **API Gateway** pour centraliser les accès et la sécurité
- **Frontend** avec HTML/CSS/JS (+ Bootstrap/Tailwind)
- **Backend PHP** : illustrer la diversité des technos

## Améliorations futures
- Conteneurisation avec Docker
- Déploiement sur le cloud (Heroku, AWS, etc.)

---


