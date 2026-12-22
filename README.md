# NeuroLingua AI

NeuroLingua AI is a transparent natural-language understanding workspace for inspecting intent, entities, sentiment, keywords, confidence, and model provenance.

> **Made by Ashish Kumar Dubey**  
> Contact: [ashishdubey766488@gmail.com](mailto:ashishdubey766488@gmail.com)

## Current release

The current release is a polished React/Vite dashboard with a transparent `local-baseline-v0.1` analyzer. It is designed as the client foundation for the production NLU service described in the project requirements.

The working interface includes Dashboard, Text Analyzer, Model Analytics, Analysis History, and Settings views. The analyzer supports ten intent categories, simple entity extraction, sentiment, keyword frequency, confidence, processing time, local history, JSON export, deletion, and detail inspection.

The Model Analytics screen intentionally does not show invented performance numbers. It stays in a pending state until the real training and evaluation pipeline produces metrics from a held-out dataset.

## Repository structure

```text
neurolingua-ai/
├── assets/images/icon.png      # Project mark
├── public/manus-routes.json    # Managed Preview route manifest
├── src/
│   ├── App.jsx                 # Application views and interaction flow
│   ├── analysis.js             # Transparent local baseline analyzer
│   ├── main.jsx                # React entry point
│   └── styles.css              # Signal Observatory visual system
├── architecture.md             # Technical architecture and design direction
├── requirements.md              # Product requirements and phased scope
├── Dockerfile                  # Production container definition
├── app.config.ts               # Project branding metadata
├── index.html                  # Document metadata and entry shell
└── package.json                # Scripts and dependencies
```

## Local development

```bash
npm install
npm run dev
```

The development server runs on port `3000`.

For a production build:

```bash
npm run build
```

## Planned service layer

The next phase will introduce a FastAPI service, real TF-IDF plus Logistic Regression and SVM training, spaCy NER, reproducible evaluation artifacts, SQLAlchemy persistence, and the managed database boundary. The UI already keeps API-shaped result objects so the local analyzer can be replaced without rewriting the product surface.

## Branding

Product name: **NeuroLingua AI**  
Creator: **Ashish Kumar Dubey**  
Contact: **ashishdubey766488@gmail.com**
