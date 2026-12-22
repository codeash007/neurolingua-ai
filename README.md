# NeuroLingua AI

NeuroLingua AI is a transparent natural-language understanding workspace for inspecting intent, entities, sentiment, keywords, confidence, and model provenance.

## Live project

- **Live demo:** [https://neurolingua-ai.onrender.com](https://neurolingua-ai.onrender.com)
- **GitHub repository:** [github.com/codeash007/neurolingua-ai](https://github.com/codeash007/neurolingua-ai)
- **Deployment:** Render
- **Default branch:** `main`

Open the live demo to try the Dashboard, Text Analyzer, Model Analytics, Analysis History, and Settings views.

## About the current release

The current release is a polished React/Vite dashboard with a transparent `local-baseline-v0.1` analyzer. It is the client foundation for the production NLU service described in the project requirements.

The working interface includes Dashboard, Text Analyzer, Model Analytics, Analysis History, and Settings views. The analyzer currently supports ten intent categories, date/location and money entity extraction, sentiment, keyword frequency, confidence, processing time, local history, JSON export, deletion, record inspection, and a Clear/Reset action.

The Model Analytics screen intentionally does not show invented performance numbers. It stays in a pending state until the real training and evaluation pipeline produces metrics from a held-out dataset.

## Verified functionality

The current deployed version has been tested for navigation, text analysis, intent classification, entity extraction, sentiment analysis, keyword extraction, confidence display, processing time, Clear/Reset, history search, intent filtering, JSON export, record deletion, Model Analytics, Settings, watermark/contact links, Render loading, and browser console errors.

The automated analyzer regression suite currently passes all tests:

```text
3 tests passed
0 failed
```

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
├── tests/
│   └── analysis.test.mjs       # Analyzer regression tests
├── architecture.md             # Technical architecture and design direction
├── requirements.md             # Product requirements and phased scope
├── Dockerfile                  # Production container definition
├── app.config.ts               # Project branding metadata
├── index.html                  # Document metadata and entry shell
└── package.json                # Scripts and dependencies
```

## Local development

```bash
git clone https://github.com/codeash007/neurolingua-ai.git
cd neurolingua-ai
npm install
npm run dev
```

The development server runs on port `3000`.

For a production build:

```bash
npm run build
```

To run the analyzer regression tests:

```bash
npm test
```

## Current architecture note

The current live analyzer is intentionally labeled `local-baseline-v0.1`, and analysis history is stored in the browser's local storage. This keeps the current demo transparent and functional without pretending that trained model metrics or backend persistence already exist.

The next service phase will introduce FastAPI, a real TF-IDF plus Logistic Regression and SVM training pipeline, spaCy NER, reproducible evaluation artifacts, SQLAlchemy persistence, and a managed database boundary. The UI already keeps API-shaped result objects so the local analyzer can be replaced without rewriting the product surface.

## Creator and contact

**Project:** NeuroLingua AI  
**Made by:** Ashish Kumar Dubey  
**Email:** [ashishdubey766488@gmail.com](mailto:ashishdubey766488@gmail.com)

The creator attribution is also visible inside the live application as a subtle watermark and in the Settings authorship card.
