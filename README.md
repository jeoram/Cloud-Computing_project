# Todo App — Full Stack (Node.js + HTML/JS)

Application full-stack simple avec un frontend HTML/CSS/JS et un backend Express REST API.

## Structure

```
todo-app/
├── backend/
│   ├── server.js       # API Express (port 3001)
│   └── package.json
└── frontend/
    └── index.html      # Interface utilisateur
```

## Lancer en local

### 1. Démarrer le backend

```bash
cd backend
npm install
npm start
```

Le backend tourne sur **http://localhost:3001**

### 2. Ouvrir le frontend

Ouvre simplement `frontend/index.html` dans ton navigateur.

## API Endpoints

| Méthode | Route             | Description          |
|---------|-------------------|----------------------|
| GET     | /api/todos        | Lister tous les todos|
| POST    | /api/todos        | Créer un todo        |
| PUT     | /api/todos/:id    | Modifier un todo     |
| DELETE  | /api/todos/:id    | Supprimer un todo    |
| GET     | /api/health       | Health check         |

## Déploiement AWS

### Option 1 — AWS Elastic Beanstalk (backend)
```bash
# Installer l'EB CLI
pip install awsebcli
cd backend
eb init
eb create
eb open
```

### Option 2 — EC2 (manuel)
```bash
# Sur l'instance EC2
sudo apt update && sudo apt install nodejs npm -y
git clone <ton-repo>
cd todo-app/backend && npm install && npm start
```

Le frontend peut être hébergé sur **S3 + CloudFront** (static hosting).
