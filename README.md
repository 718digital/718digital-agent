# 718Digital API — v3.0 (Mistral + Dola AI)

API backend pour l'automatisation des workflows agence 718Digital, avec routage intelligent entre Mistral AI (tâches simples) et Dola AI (tâches complexes/créatives).

## 🚀 Installation

```bash
npm install
cp .env.example .env
# Renseignez vos clés API dans .env
npm start
```

## 🔑 Variables d'environnement

Voir `.env.example`. Au minimum, renseignez :
- `MISTRAL_API_KEY`
- `DOLA_API_KEY`

Les intégrations Airtable et WhatsApp sont optionnelles (l'app fonctionne en mode "simulation" sans elles, avec logs console).

## 📡 Déploiement sur Render

1. Poussez ce projet sur un repo GitHub.
2. Sur Render, créez un nouveau "Web Service" à partir du repo (ou utilisez `render.yaml` pour un déploiement Blueprint).
3. Renseignez les variables d'environnement secrètes (`MISTRAL_API_KEY`, `DOLA_API_KEY`, etc.) dans le dashboard Render.
4. Render déploie automatiquement avec `npm install` puis `node app.js`.

## 🧪 Tests

```bash
npm test          # Test de l'endpoint /test (l'app doit tourner)
npm run test:dola # Test direct de l'API Dola
```

## 📂 Endpoints

| Méthode | Route | Agent | IA |
|---|---|---|---|
| POST | `/webhook/agent-00` | Accueil client | Mistral |
| POST | `/webhook/agent-01` | Brief | Mistral |
| POST | `/webhook/agent-02` | Devis | Mistral |
| POST | `/webhook/agent-03` | Concept | Dola (complexe) / Mistral (simple) |
| POST | `/webhook/agent-04` | Digitalisation | Mistral |
| POST | `/webhook/agent-05` | Print | Mistral |
| POST | `/webhook/agent-06` | Shop | Dola (complexe) / Mistral (simple) |
| POST | `/webhook/agent-07` | Livraison | Mistral |
| GET | `/webhook/agent-20` | Reporting | Mistral |
| GET | `/test` | Healthcheck | — |

## ⚠️ Sécurité

Ne committez jamais vos vraies clés API dans `.env` — ce fichier est ignoré par `.gitignore`. Utilisez les variables d'environnement secrètes de votre plateforme de déploiement (Render → Environment).
