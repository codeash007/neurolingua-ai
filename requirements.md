# NLU Intelligence System — Requirements

## Product goal
Build a modern natural-language understanding workspace that accepts human-language text and presents interpretable intent, entity, sentiment, and keyword analysis.

## Initial release
- Responsive dark dashboard with Dashboard, Text Analyzer, Model Analytics, Analysis History, and Settings views.
- Transparent local baseline analyzer so the core interaction is usable before the trained backend model is connected.
- Intent categories aligned to the PRD: greeting, book flight, cancel booking, order status, product enquiry, technical support, payment enquiry, general enquiry, complaint, and farewell.
- Analysis results include intent, confidence, entities, sentiment, keywords, processing time, and an explicit baseline-model label.
- Browser-persisted history with search, intent filtering, detail viewing, deletion, and JSON export.
- Analytics UI must distinguish unavailable trained evaluation metrics from genuine measured results; no fabricated model performance.
- All empty, loading, and error states should be understandable and keyboard accessible.

## Later releases
- FastAPI service and managed database integration.
- Real TF-IDF + Logistic Regression and SVM training/evaluation pipeline.
- spaCy NER, VADER/transformer sentiment, Sentence Transformers similarity, authentication, and PostgreSQL migration.
