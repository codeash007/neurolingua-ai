const INTENTS = [
  { key: 'greeting', label: 'Greeting', terms: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'] },
  { key: 'book_flight', label: 'Book flight', terms: ['book flight', 'book a flight', 'fly to', 'flight to', 'reserve a flight'] },
  { key: 'cancel_booking', label: 'Cancel booking', terms: ['cancel booking', 'cancel my', 'cancel reservation', 'cancel flight'] },
  { key: 'order_status', label: 'Order status', terms: ['where is my order', 'order status', 'track my order', 'delivery status', 'shipment'] },
  { key: 'product_enquiry', label: 'Product enquiry', terms: ['tell me about', 'product details', 'does this product', 'features', 'specification'] },
  { key: 'technical_support', label: 'Technical support', terms: ['not working', 'error', 'bug', 'technical support', 'cannot login', 'crash'] },
  { key: 'payment_enquiry', label: 'Payment enquiry', terms: ['how can i pay', 'payment', 'billing', 'refund', 'credit card'] },
  { key: 'complaint', label: 'Complaint', terms: ['unhappy', 'terrible', 'disappointed', 'complaint', 'poor service', 'worst'] },
  { key: 'farewell', label: 'Farewell', terms: ['goodbye', 'bye', 'see you', 'take care'] },
  { key: 'general_enquiry', label: 'General enquiry', terms: ['what is', 'how do', 'can you help', 'i need information', 'information'] },
];

const STOPWORDS = new Set(['the', 'a', 'an', 'is', 'are', 'to', 'from', 'for', 'of', 'and', 'or', 'i', 'you', 'my', 'me', 'this', 'that', 'on', 'in', 'it', 'with', 'can', 'do', 'please', 'want', 'need']);
const POSITIVE = new Set(['love', 'great', 'good', 'helpful', 'happy', 'excellent', 'amazing', 'thanks', 'thank']);
const NEGATIVE = new Set(['bad', 'terrible', 'awful', 'hate', 'unhappy', 'poor', 'worst', 'broken', 'disappointed', 'problem', 'error']);
const MONTH_NAMES = new Set(['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']);

function words(text) {
  return text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
}

function findIntent(text) {
  const normalized = text.toLowerCase();
  const scores = INTENTS.map((intent) => ({
    ...intent,
    score: intent.terms.reduce((total, term) => total + (normalized.includes(term) ? (term.includes(' ') ? 2 : 1) : 0), 0),
  })).sort((a, b) => b.score - a.score);
  const winner = scores[0];
  const runnerUp = scores[1];
  if (!winner || winner.score === 0) return { label: 'Unknown intent', key: 'unknown', confidence: 0.34 };
  const confidence = Math.min(0.96, 0.58 + winner.score * 0.12 + Math.max(0, winner.score - (runnerUp?.score || 0)) * 0.08);
  return { label: winner.label, key: winner.key, confidence: Number(confidence.toFixed(2)) };
}

function findEntities(text) {
  const entities = [];
  const datePattern = /\b(?:today|tomorrow|tonight|yesterday|\d{1,2}(?:st|nd|rd|th)?\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)|(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2})\b/gi;
  const moneyPattern = /(?:₹|\$|€|£)\s?\d+(?:[,.]\d+)?/g;
  const capitalizedPattern = /\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,})?\b/g;
  for (const match of text.matchAll(datePattern)) entities.push({ text: match[0], label: 'DATE' });
  for (const match of text.matchAll(moneyPattern)) entities.push({ text: match[0], label: 'MONEY' });
  for (const match of text.matchAll(capitalizedPattern)) {
    if (!['I', 'The', 'Can', 'Please', 'My'].includes(match[0]) && !MONTH_NAMES.has(match[0])) entities.push({ text: match[0], label: 'GPE / PROPER' });
  }
  return entities.slice(0, 8);
}

function findSentiment(text) {
  const tokens = words(text);
  const positive = tokens.filter((token) => POSITIVE.has(token)).length;
  const negative = tokens.filter((token) => NEGATIVE.has(token)).length;
  if (positive === negative) return { label: 'Neutral', score: 0 };
  const label = positive > negative ? 'Positive' : 'Negative';
  const score = Number(Math.min(0.99, Math.abs(positive - negative) / Math.max(tokens.length, 1) * 2.5).toFixed(2));
  return { label, score: label === 'Positive' ? score : -score };
}

function findKeywords(text) {
  const counts = words(text).filter((token) => token.length > 2 && !STOPWORDS.has(token)).reduce((map, token) => {
    map[token] = (map[token] || 0) + 1;
    return map;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 6).map(([text, count]) => ({ text, count }));
}

export function analyzeText(text) {
  const started = performance.now();
  const result = {
    id: crypto.randomUUID(),
    text,
    intent: findIntent(text),
    entities: findEntities(text),
    sentiment: findSentiment(text),
    keywords: findKeywords(text),
    model: 'local-baseline-v0.1',
    createdAt: new Date().toISOString(),
  };
  result.processingMs = Math.max(8, Math.round(performance.now() - started));
  return result;
}

export const intentOptions = INTENTS.map(({ key, label }) => ({ key, label }));
