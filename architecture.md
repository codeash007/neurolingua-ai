# NLU Intelligence System — Architecture & Design

## Technical architecture
The first working slice is a Vite-powered React client with a modular component layer and a transparent local baseline analysis service. Browser storage is used only as a temporary client-side history layer. The next service boundary is a FastAPI API that will own validation, model orchestration, persistence, and real evaluation metrics. The UI keeps API-shaped result objects so replacing the local service does not require a page rewrite.

## Design exploration
- **Signal Observatory** — 0.07: a calm dark research console where bright signal traces reveal model output.
- **Electric Filing Cabinet** — 0.05: a structured analyst workspace with luminous dividers and dense record surfaces.
- **Quiet Flight Deck** — 0.08: an understated command center with sparse instrumentation and generous negative space.

## Selected direction: Signal Observatory

### Design movement
Editorial developer tooling meets mission-control instrumentation: dark, precise, quietly expressive, and built for inspecting machine interpretation rather than decorating it.

### Core principles
1. **Signal over spectacle:** accents appear where the user needs to make a decision.
2. **Evidence beside inference:** every prediction is paired with a confidence or provenance label.
3. **Calm density:** compact surfaces and generous rhythm make complex output scan-friendly.
4. **Progressive disclosure:** the analyzer leads with the answer, then opens detail.

### Color philosophy
Deep navy-charcoal surfaces create a low-glare laboratory backdrop. Electric cyan is the ownable signal color for active analysis and trustworthy system state. Violet marks semantic layers and secondary interpretation. Amber is reserved for uncertainty and low-confidence states, never decoration.

### Layout paradigm
A fixed instrument rail anchors navigation on the left while the main canvas uses asymmetric evidence bands: a broad primary analysis surface paired with narrow telemetry cards, then full-width detail rows. Avoid centered marketing layouts and avoid turning every section into an equal card grid.

### Signature elements
- A thin cyan “signal rail” that appears on active navigation and key result cards.
- Monospace micro-labels for provenance, model version, and processing time.
- A soft radial glow behind live analysis surfaces, like a sensor coming online.

### Interaction philosophy
Interactions should feel immediate and inspectable: sample prompts fill the analyzer, analysis shows a short staged state, results keep their source and confidence visible, and destructive actions require a deliberate click without modal drama.

### Animation
Use 160–240ms ease-out transitions for navigation and card state changes. Results should fade and rise by 4px, while progress indicators use a slow 1.6s shimmer. Avoid bounce, parallax, and decorative motion.

### Typography system
Use Inter for interface text with a tight 600–700 weight hierarchy. Use IBM Plex Mono (or a system monospace fallback) for labels, numeric telemetry, and API-shaped data. Display headings are compact and sentence-cased, not oversized marketing copy.

### Brand essence
**NLU Intelligence System** is a transparent language-analysis workspace for builders and researchers who want to inspect what a model understood and why. Personality: precise, candid, capable.

### Brand voice
Headlines are direct and observant. CTAs name the action and the object.
- “Turn language into inspectable signals.”
- “Analyze text” rather than “Get started.”

### Wordmark & logo
A compact “N” formed from two offset signal traces, with the second trace rising into a small cyan node. In the UI, the mark appears as a two-stroke glyph beside the wordmark.

### Signature brand color
Signal cyan: `#46D7FF`.
