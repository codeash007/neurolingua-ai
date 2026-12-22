import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, ArrowUpRight, BarChart3, BrainCircuit, Check, ChevronDown, CircleHelp, Clock3, Copy, Database,
  Download, FileText, Filter, Gauge, Hash, History, LayoutDashboard, Menu, MoreHorizontal, Network,
  PanelLeftClose, PanelLeftOpen, Play, Plus, Search, Settings2, ShieldCheck, Sparkles, Tag, Trash2, X,
} from 'lucide-react';
import { analyzeText, intentOptions } from './analysis';

const STORAGE_KEY = 'nlu-intelligence-history';
const SAMPLE_PROMPTS = [
  'I want to book a flight from Delhi to Mumbai on 25 December.',
  'My application is not working and I keep seeing an error when I try to log in.',
  'I love this service, the support team was incredibly helpful.',
];

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'analyzer', label: 'Text analyzer', icon: FileText },
  { key: 'analytics', label: 'Model analytics', icon: BarChart3 },
  { key: 'history', label: 'Analysis history', icon: History },
];

function loadHistory() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
}

function App() {
  const [page, setPage] = useState('dashboard');
  const [history, setHistory] = useState(loadHistory);
  const [collapsed, setCollapsed] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(history)); }, [history]);
  useEffect(() => { if (!toast) return undefined; const timer = setTimeout(() => setToast(''), 2800); return () => clearTimeout(timer); }, [toast]);

  function saveAnalysis(result) {
    setHistory((current) => [result, ...current.filter((item) => item.id !== result.id)].slice(0, 100));
    setSelectedResult(result);
    setToast('Analysis saved to your local history');
  }

  function deleteAnalysis(id) {
    setHistory((current) => current.filter((item) => item.id !== id));
    if (selectedResult?.id === id) setSelectedResult(null);
    setToast('Analysis removed');
  }

  function exportHistory() {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'nlu-analysis-history.json'; link.click(); URL.revokeObjectURL(url);
    setToast('History exported as JSON');
  }

  return (
    <div className="app-shell">
      <Sidebar page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`main-content ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <Topbar page={page} setPage={setPage} historyCount={history.length} />
        <div className="page-wrap">
          {page === 'dashboard' && <Dashboard history={history} setPage={setPage} setSelectedResult={setSelectedResult} />}
          {page === 'analyzer' && <Analyzer onSave={saveAnalysis} />}
          {page === 'analytics' && <Analytics history={history} />}
          {page === 'history' && <HistoryPage history={history} onDelete={deleteAnalysis} onSelect={setSelectedResult} onExport={exportHistory} />}
          {page === 'settings' && <Settings />}
        </div>
      </main>
      {selectedResult && <ResultDrawer result={selectedResult} onClose={() => setSelectedResult(null)} onDelete={() => deleteAnalysis(selectedResult.id)} />}
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
      <div className="creator-watermark" aria-label="NeuroLingua AI created by Ashish Kumar Dubey"><span>NeuroLingua AI</span><i /> <span>Made by <strong>Ashish Kumar Dubey</strong></span><a href="mailto:ashishdubey766488@gmail.com">ashishdubey766488@gmail.com</a></div>
    </div>
  );
}

function Sidebar({ page, setPage, collapsed, setCollapsed }) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand"><div className="brand-mark"><span /><span /></div>{!collapsed && <div><strong>Neuro<span>Lingua AI</span></strong><small>language intelligence</small></div>}</div>
      <div className="rail-label">Workspace</div>
      <nav className="side-nav">{navItems.map(({ key, label, icon: Icon }) => <button className={page === key ? 'active' : ''} key={key} onClick={() => setPage(key)} title={label}><Icon size={18} /><span>{label}</span>{key === 'analyzer' && <i className="live-dot" />}</button>)}</nav>
      {!collapsed && <div className="side-status"><div className="status-heading"><span className="status-dot" />System status</div><strong>Baseline ready</strong><p>Local inference is active. Connect a trained model to unlock evaluation metrics.</p><button onClick={() => setPage('settings')}>View configuration <ArrowUpRight size={13} /></button></div>}
      <div className="sidebar-bottom"><button className="icon-button" onClick={() => setCollapsed(!collapsed)} title={collapsed ? 'Expand navigation' : 'Collapse navigation'}>{collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}</button>{!collapsed && <button className="profile-chip" onClick={() => setPage('settings')}><span>AD</span><div><strong>Analyst workspace</strong><small>Local session</small></div><ChevronDown size={14} /></button>}</div>
    </aside>
  );
}

function Topbar({ page, setPage, historyCount }) {
  const title = { dashboard: 'Overview', analyzer: 'Text analyzer', analytics: 'Model analytics', history: 'Analysis history', settings: 'Settings' }[page];
  return <header className="topbar"><div className="breadcrumbs"><span>Workspace</span><span className="slash">/</span><strong>{title}</strong></div><div className="topbar-actions"><div className="model-pill"><span className="status-dot" />Local baseline <ChevronDown size={13} /></div><button className="top-action" onClick={() => setPage('history')}><History size={16} /><span>{historyCount}</span></button><button className="avatar" onClick={() => setPage('settings')}>AD</button></div></header>;
}

function PageHeader({ eyebrow, title, description, action }) {
  return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>;
}

function Dashboard({ history, setPage, setSelectedResult }) {
  const sentimentCounts = useMemo(() => history.reduce((acc, item) => { acc[item.sentiment.label] = (acc[item.sentiment.label] || 0) + 1; return acc; }, {}), [history]);
  const intentCounts = useMemo(() => history.reduce((acc, item) => { acc[item.intent.label] = (acc[item.intent.label] || 0) + 1; return acc; }, {}), [history]);
  const topIntent = Object.entries(intentCounts).sort((a, b) => b[1] - a[1])[0];
  return <>
    <PageHeader eyebrow="Signal observatory / overview" title="Turn language into inspectable signals." description="A transparent workspace for exploring what your text means, one analysis at a time." action={<button className="primary-button" onClick={() => setPage('analyzer')}><Plus size={16} />New analysis</button>} />
    <div className="metric-row"><MetricCard icon={Activity} label="Analyses completed" value={history.length || '—'} detail={history.length ? 'This browser session' : 'Run your first analysis'} tone="cyan" /><MetricCard icon={Network} label="Supported intents" value="10" detail="Baseline taxonomy" tone="violet" /><MetricCard icon={Gauge} label="Model confidence" value={history.length ? `${Math.round(history.reduce((sum, item) => sum + item.intent.confidence, 0) / history.length * 100)}%` : '—'} detail={history.length ? 'Mean local baseline' : 'Waiting for signal'} tone="amber" /><MetricCard icon={Database} label="Storage" value="Local" detail="Browser-persisted history" tone="slate" /></div>
    <div className="dashboard-grid"><section className="panel signal-panel"><div className="panel-heading"><div><div className="eyebrow">Live surface</div><h2>Analysis activity</h2></div><span className="micro-status"><span className="status-dot" />LOCAL / READY</span></div>{history.length ? <ActivityChart history={history} /> : <EmptySignal setPage={setPage} />}</section><section className="panel telemetry-panel"><div className="panel-heading"><div><div className="eyebrow">Interpretation</div><h2>Sentiment spread</h2></div><MoreHorizontal size={18} className="muted" /></div>{history.length ? <SentimentDonut counts={sentimentCounts} /> : <EmptyMini icon={Sparkles} text="Sentiment distribution appears after your first analysis." />}</section></div>
    <div className="bottom-grid"><section className="panel"><div className="panel-heading"><div><div className="eyebrow">Recent signals</div><h2>Latest analyses</h2></div><button className="text-button" onClick={() => setPage('history')}>View history <ArrowUpRight size={14} /></button></div>{history.length ? <RecentTable history={history.slice(0, 5)} onSelect={setSelectedResult} /> : <EmptyTable setPage={setPage} />}</section><section className="panel intent-panel"><div className="panel-heading"><div><div className="eyebrow">Taxonomy</div><h2>Intent coverage</h2></div><Tag size={17} className="muted" /></div>{topIntent ? <div className="intent-list">{Object.entries(intentCounts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([label, count]) => <div className="intent-line" key={label}><div><span>{label}</span><small>{count} {count === 1 ? 'signal' : 'signals'}</small></div><div className="intent-bar"><i style={{ width: `${Math.max(12, count / history.length * 100)}%` }} /></div></div>)}</div> : <EmptyMini icon={Hash} text="Every analysis is mapped to a supported intent or marked unknown." />}</section></div>
  </>;
}

function MetricCard({ icon: Icon, label, value, detail, tone }) { return <div className={`metric-card ${tone}`}><div className="metric-icon"><Icon size={17} /></div><span className="metric-label">{label}</span><strong>{value}</strong><small>{detail}</small></div>; }
function EmptySignal({ setPage }) { return <div className="empty-signal"><div className="pulse-orb"><span /><span /><span /></div><h3>No signal captured yet</h3><p>Send a sentence through the analyzer to see intent, entities, sentiment, and keywords appear here.</p><button className="secondary-button" onClick={() => setPage('analyzer')}>Open analyzer <ArrowUpRight size={14} /></button></div>; }
function EmptyMini({ icon: Icon, text }) { return <div className="empty-mini"><Icon size={22} /><p>{text}</p></div>; }
function EmptyTable({ setPage }) { return <div className="empty-table"><FileText size={20} /><div><strong>Your analysis stream is empty.</strong><p>Start with a sample prompt or paste your own text.</p></div><button className="text-button" onClick={() => setPage('analyzer')}>Analyze text <ArrowUpRight size={14} /></button></div>; }
function ActivityChart({ history }) { const values = history.slice(0, 12).reverse(); return <div className="activity-chart"><div className="chart-axis"><span>high confidence</span><span>recent</span></div><div className="chart-bars">{values.map((item, index) => <div className="bar-column" key={item.id} title={`${item.intent.label} · ${Math.round(item.intent.confidence * 100)}%`}><div className="bar" style={{ height: `${Math.max(18, item.intent.confidence * 100)}%` }} /><span>{String(index + 1).padStart(2, '0')}</span></div>)}</div><div className="chart-legend"><span><i className="legend-cyan" />Intent confidence</span><span>{history.length} total records</span></div></div>; }
function SentimentDonut({ counts }) { const total = Object.values(counts).reduce((a, b) => a + b, 0); const positive = counts.Positive || 0; const negative = counts.Negative || 0; const neutral = counts.Neutral || 0; const positivePct = total ? Math.round(positive / total * 100) : 0; return <div className="donut-wrap"><div className="donut" style={{ '--positive': `${positivePct}%` }}><div><strong>{total}</strong><span>signals</span></div></div><div className="donut-legend"><span><i className="legend-green" />Positive <b>{positive}</b></span><span><i className="legend-grey" />Neutral <b>{neutral}</b></span><span><i className="legend-red" />Negative <b>{negative}</b></span></div></div>; }
function RecentTable({ history, onSelect }) { return <div className="recent-table">{history.map((item) => <button className="recent-row" key={item.id} onClick={() => onSelect(item)}><span className="row-signal"><span className={`sentiment-dot ${item.sentiment.label.toLowerCase()}`} /><span>{item.intent.label}</span></span><span className="row-text">{item.text}</span><span className="confidence">{Math.round(item.intent.confidence * 100)}%</span><ArrowUpRight size={14} /></button>)}</div>; }

function Analyzer({ onSave }) {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const timerRef = useRef(null);
  function runAnalysis(value = text) { if (!value.trim()) return; if (timerRef.current) clearTimeout(timerRef.current); setText(value); setIsAnalyzing(true); setResult(null); timerRef.current = setTimeout(() => { const output = analyzeText(value.trim()); setResult(output); setIsAnalyzing(false); onSave(output); timerRef.current = null; }, 420); }
  function clearInput() { if (timerRef.current) clearTimeout(timerRef.current); timerRef.current = null; setText(''); setResult(null); setIsAnalyzing(false); }
  return <><PageHeader eyebrow="Signal observatory / analyzer" title="Inspect a piece of language." description="Run a transparent baseline pass across intent, entities, sentiment, and keywords." action={<div className="model-pill large"><span className="status-dot" />local-baseline-v0.1 <ChevronDown size={13} /></div>} /><div className="analyzer-layout"><section className="panel input-panel"><div className="panel-heading"><div><div className="eyebrow">Input channel</div><h2>What do you want to understand?</h2></div><span className="char-count">{text.length.toLocaleString()} / 5,000</span></div><textarea value={text} maxLength={5000} onChange={(event) => setText(event.target.value)} placeholder="Paste a sentence or paragraph here…" aria-label="Text to analyze" /><div className="sample-row"><span>Try a sample</span>{SAMPLE_PROMPTS.map((sample) => <button key={sample} onClick={() => { setText(sample); runAnalysis(sample); }} title={sample}>{sample.split(' ').slice(0, 3).join(' ')}…</button>)}{text && <button className="clear-button" onClick={clearInput}><X size={12} />Clear</button>}</div><div className="input-footer"><span><ShieldCheck size={14} /> Text stays in this browser for now</span><button className="primary-button" disabled={!text.trim() || isAnalyzing} onClick={() => runAnalysis()}>{isAnalyzing ? <><span className="button-spinner" />Analyzing…</> : <><Play size={15} fill="currentColor" />Analyze text</>}</button></div></section><section className={`panel result-panel ${result ? 'has-result' : ''}`}>{isAnalyzing ? <LoadingResult /> : result ? <ResultView result={result} showDetails={showDetails} setShowDetails={setShowDetails} /> : <ResultPlaceholder />}</section></div></>;
}
function ResultPlaceholder() { return <div className="result-placeholder"><div className="result-icon"><BrainCircuit size={23} /></div><div className="eyebrow">Awaiting input</div><h2>Your interpretation will appear here.</h2><p>Each result keeps the model signal, confidence, and extracted evidence together so it is easy to inspect.</p><div className="placeholder-list"><span><Check size={14} />Intent classification</span><span><Check size={14} />Named entities</span><span><Check size={14} />Sentiment signal</span><span><Check size={14} />Keyword frequency</span></div></div>; }
function LoadingResult() { return <div className="loading-result"><div className="loading-orbit"><span /><span /></div><div className="eyebrow">Processing signal</div><h2>Reading the language…</h2><p>Running the local baseline across four analysis layers.</p><div className="loading-lines"><i /><i /><i /></div></div>; }
function ResultView({ result, showDetails, setShowDetails }) { return <div className="result-view"><div className="result-topline"><span className="micro-status"><span className="status-dot" />ANALYSIS COMPLETE</span><span className="provenance">{result.model} · {result.processingMs}ms</span></div><div className="intent-result"><div><div className="eyebrow">Detected intent</div><h2>{result.intent.label}</h2><p>Primary interpretation from the local baseline classifier.</p></div><div className="confidence-ring" style={{ '--confidence': `${result.intent.confidence * 100}%` }}><strong>{Math.round(result.intent.confidence * 100)}<small>%</small></strong><span>confidence</span></div></div><div className="result-divider" /><button className="detail-toggle" onClick={() => setShowDetails(!showDetails)}><span><Sparkles size={15} />Evidence layers</span><ChevronDown size={16} className={showDetails ? 'rotate' : ''} /></button>{showDetails && <div className="evidence-grid"><EvidenceCard icon={Tag} label="Sentiment" value={result.sentiment.label} meta={`${result.sentiment.score >= 0 ? '+' : ''}${result.sentiment.score.toFixed(2)} score`} tone={result.sentiment.label.toLowerCase()} /><EvidenceCard icon={Network} label="Entities" value={result.entities.length ? `${result.entities.length} found` : 'None found'} meta={result.entities.map((entity) => entity.text).slice(0, 2).join(' · ') || 'No named entities detected'} /><EvidenceCard icon={Hash} label="Keywords" value={`${result.keywords.length} terms`} meta={result.keywords.slice(0, 3).map((keyword) => keyword.text).join(' · ') || 'No keywords detected'} /></div>}<div className="result-meta"><span><Clock3 size={14} />Processed just now</span><span><ShieldCheck size={14} />Baseline result</span></div></div>; }
function EvidenceCard({ icon: Icon, label, value, meta, tone = '' }) { return <div className={`evidence-card ${tone}`}><Icon size={15} /><span>{label}</span><strong>{value}</strong><small>{meta}</small></div>; }

function Analytics({ history }) { return <><PageHeader eyebrow="Signal observatory / evaluation" title="Know how the model behaves." description="Evaluation metrics will be populated from a reproducible held-out dataset once the trained backend model is connected." action={<div className="eyebrow locked-label"><CircleHelp size={14} />Training pipeline pending</div>} /><div className="analytics-banner"><div className="banner-icon"><BarChart3 size={21} /></div><div><strong>Real metrics, not placeholders.</strong><p>The interface is ready for Logistic Regression, SVM, and transformer comparison. No performance figures are shown until they are calculated from a real test split.</p></div><span className="pending-badge">AWAITING DATASET</span></div><div className="metric-row analytics-metrics"><MetricCard icon={Gauge} label="Accuracy" value="—" detail="Held-out test split" tone="slate" /><MetricCard icon={Activity} label="Precision" value="—" detail="Per-class weighted" tone="slate" /><MetricCard icon={Network} label="Recall" value="—" detail="Per-class weighted" tone="slate" /><MetricCard icon={Sparkles} label="F1 score" value="—" detail="Macro average" tone="slate" /></div><div className="analytics-grid"><section className="panel matrix-panel"><div className="panel-heading"><div><div className="eyebrow">Evaluation artifact</div><h2>Confusion matrix</h2></div><span className="pending-badge">NOT RUN</span></div><div className="matrix-empty"><div className="matrix-grid">{Array.from({ length: 16 }).map((_, index) => <i key={index} style={{ opacity: index % 5 === 0 ? 0.32 : 0.08 }} />)}</div><p>Train and evaluate a classifier to render class-level errors here.</p></div></section><section className="panel model-panel"><div className="panel-heading"><div><div className="eyebrow">Model registry</div><h2>Available models</h2></div><Settings2 size={17} className="muted" /></div><div className="model-list"><ModelRow name="Local baseline" type="Heuristic classifier" status="Active" /><ModelRow name="TF-IDF + Logistic Regression" type="Planned training run" status="Queued" /><ModelRow name="Support Vector Machine" type="Planned comparison" status="Queued" /><ModelRow name="BERT classifier" type="Optional transformer" status="Later" /></div></section></div><div className="analytics-note"><Database size={16} /><span>{history.length ? `${history.length} local analyses available for qualitative inspection.` : 'Run analyses to build a qualitative signal sample.'}</span><button className="text-button">Read evaluation protocol <ArrowUpRight size={14} /></button></div></>; }
function ModelRow({ name, type, status }) { return <div className="model-row"><div className="model-glyph"><BrainCircuit size={15} /></div><div><strong>{name}</strong><small>{type}</small></div><span className={`model-status ${status.toLowerCase()}`}>{status}</span></div>; }

function HistoryPage({ history, onDelete, onSelect, onExport }) { const [query, setQuery] = useState(''); const [filter, setFilter] = useState('all'); const filtered = history.filter((item) => (filter === 'all' || item.intent.key === filter) && item.text.toLowerCase().includes(query.toLowerCase())); return <><PageHeader eyebrow="Signal observatory / records" title="Analysis history." description="Your local record of interpreted signals. Nothing leaves this browser in the baseline build." action={<button className="secondary-button" onClick={onExport} disabled={!history.length}><Download size={15} />Export JSON</button>} /><div className="history-toolbar"><div className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search analyzed text…" /></div><div className="select-wrap"><Filter size={14} /><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All intents</option>{intentOptions.map((intent) => <option value={intent.key} key={intent.key}>{intent.label}</option>)}</select><ChevronDown size={14} /></div></div>{filtered.length ? <div className="history-list">{filtered.map((item) => <div className="history-card" key={item.id}><div className="history-card-top"><span className={`sentiment-dot ${item.sentiment.label.toLowerCase()}`} /><span className="history-intent">{item.intent.label}</span><span className="history-date">{new Date(item.createdAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span><button className="icon-button danger" onClick={() => onDelete(item.id)} title="Delete analysis"><Trash2 size={15} /></button></div><button className="history-copy" onClick={() => onSelect(item)}>{item.text}</button><div className="history-card-bottom"><span><Gauge size={13} />{Math.round(item.intent.confidence * 100)}% confidence</span><span><Tag size={13} />{item.entities.length} entities</span><span><Hash size={13} />{item.keywords.length} keywords</span><span className="history-open">Inspect <ArrowUpRight size={13} /></span></div></div>)}</div> : <div className="panel empty-history"><History size={22} /><h2>{history.length ? 'No matching analyses' : 'No analysis history yet'}</h2><p>{history.length ? 'Try a different search or intent filter.' : 'Run your first text analysis and saved signals will show up here.'}</p></div>}</>; }

function ResultDrawer({ result, onClose, onDelete }) { return <div className="drawer-backdrop" onClick={onClose}><aside className="result-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><div><div className="eyebrow">Saved signal</div><h2>Analysis detail</h2></div><button className="icon-button" onClick={onClose}><X size={18} /></button></div><div className="drawer-content"><div className="drawer-intent"><span className="sentiment-dot cyan" /><div><small>Intent</small><strong>{result.intent.label}</strong></div><b>{Math.round(result.intent.confidence * 100)}%</b></div><div className="drawer-quote">“{result.text}”</div><div className="drawer-section"><div className="eyebrow">Evidence</div><div className="drawer-tags">{result.entities.map((entity) => <span key={`${entity.text}-${entity.label}`}><Tag size={12} />{entity.text}<small>{entity.label}</small></span>)}{!result.entities.length && <p className="muted-copy">No named entities detected.</p>}</div></div><div className="drawer-section"><div className="eyebrow">Keywords</div><div className="keyword-cloud">{result.keywords.map((keyword) => <span key={keyword.text}>{keyword.text}<small>{keyword.count}</small></span>)}</div></div><div className="drawer-section"><div className="eyebrow">Provenance</div><div className="provenance-list"><span><Database size={14} />{result.model}</span><span><Clock3 size={14} />{result.processingMs}ms processing time</span><span><ShieldCheck size={14} />Stored locally in this browser</span></div></div></div><div className="drawer-footer"><button className="danger-button" onClick={onDelete}><Trash2 size={14} />Delete record</button><button className="secondary-button" onClick={() => navigator.clipboard?.writeText(result.text)}><Copy size={14} />Copy text</button></div></aside></div>; }

function Settings() { return <><PageHeader eyebrow="Signal observatory / configuration" title="Make the workspace yours." description="Baseline preferences are local today. Backend model and privacy controls will land with the service layer." /><div className="settings-layout"><section className="panel settings-card"><div className="panel-heading"><div><div className="eyebrow">Runtime</div><h2>Inference configuration</h2></div><Settings2 size={18} className="muted" /></div><SettingRow label="Active analyzer" description="The transparent classifier used for this preview build." value="local-baseline-v0.1" /><SettingRow label="Input limit" description="Maximum characters accepted by the analyzer." value="5,000 characters" /><SettingRow label="Low confidence threshold" description="Results below this level will be marked unknown." value="0.50" /></section><section className="panel settings-card"><div className="panel-heading"><div><div className="eyebrow">Privacy</div><h2>Data handling</h2></div><ShieldCheck size={18} className="muted" /></div><SettingRow label="History storage" description="Analysis records are persisted in this browser only." value="Local storage" toggle /><SettingRow label="Original text" description="Keep submitted text alongside model output for inspection." value="Enabled" toggle /><SettingRow label="Telemetry" description="No remote telemetry is sent in the baseline build." value="Disabled" toggle /></section><section className="panel settings-card full-width"><div className="panel-heading"><div><div className="eyebrow">Roadmap</div><h2>Service layer readiness</h2></div><span className="pending-badge">NEXT PHASE</span></div><div className="roadmap-row"><div className="roadmap-step done"><span>01</span><strong>Client workspace</strong><small>Active now</small></div><div className="roadmap-line active" /><div className="roadmap-step"><span>02</span><strong>FastAPI service</strong><small>Model orchestration</small></div><div className="roadmap-line" /><div className="roadmap-step"><span>03</span><strong>Real evaluation</strong><small>Held-out test metrics</small></div><div className="roadmap-line" /><div className="roadmap-step"><span>04</span><strong>Managed database</strong><small>Shared history</small></div></div></section><section className="panel creator-card full-width"><div className="creator-badge">NL</div><div><div className="eyebrow">Project authorship</div><h2>NeuroLingua AI</h2><p>Made by <strong>Ashish Kumar Dubey</strong> for transparent, inspectable language intelligence.</p><a href="mailto:ashishdubey766488@gmail.com">ashishdubey766488@gmail.com</a></div></section></div></>; }
function SettingRow({ label, description, value, toggle }) { return <div className="setting-row"><div><strong>{label}</strong><p>{description}</p></div>{toggle ? <span className="toggle on"><i /></span> : <span className="setting-value">{value}</span>}</div>; }

export default App;
