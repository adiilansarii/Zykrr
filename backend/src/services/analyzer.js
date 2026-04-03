const rules = {
  categories: {
    Billing: ['invoice', 'payment', 'charge', 'refund', 'money', 'bill', 'credit'],
    Technical: ['crash', 'error', 'bug', 'slow', 'api', 'down', 'login', 'not working'],
    Account: ['password', 'profile', 'signup', 'username', 'delete'],
    Feature: ['add', 'improve', 'request', 'idea', 'suggestion'],
    Security: ['hack', 'breach', 'leak', 'unauthorized', 'stolen']
  },
  urgency: ['urgent', 'asap', 'immediately', 'emergency', 'broken', 'right away']
};

const analyzeTicket = (text) => {
  const words = text.toLowerCase().split(/\W+/);
  let category = 'Other';
  let priority = 'P2';
  let signals = [];
  let score = 0;

  for (const [cat, keywords] of Object.entries(rules.categories)) {
    const matches = words.filter(w => keywords.includes(w));
    if (matches.length > 0) {
      category = cat;
      signals.push(...matches);
      score += matches.length * 0.25;
    }
  }

  const hasUrgency = words.some(w => rules.urgency.includes(w));

  if (category === 'Security') {
    priority = 'P0';
  } else if (hasUrgency || category === 'Technical') {
    priority = 'P1';
  } else if (category === 'Feature') {
    priority = 'P3';
  }

  return {
    category,
    priority,
    signals: [...new Set(signals)],
    confidence: Math.min(score || 0.1, 1.0).toFixed(2)
  };
};

module.exports = { analyzeTicket };