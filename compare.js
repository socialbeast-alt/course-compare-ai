// Scores each course from 0 to 100 against what the learner wants.
const WEIGHTS = { topic: 45, level: 20, price: 20, rating: 15 };

const ALIASES = { js: "javascript", py: "python", ml: "machine learning" };
function goalWords(goal) {
  return goal.toLowerCase().split(/[,\s]+/).filter(Boolean)
    .flatMap(w => (ALIASES[w] || w).split(" "));
}

function score(course, want) {
  const words = goalWords(want.goal);
  const hits = words.filter(w => course.topics.some(t => t.split(" ").includes(w)));
  const topic = words.length ? hits.length / words.length : 0;
  const level = course.level === want.level ? 1 : 0;
  const price = course.price <= want.budget ? 1 : 0;
  const rating = course.rating / 5;
  return Math.round(topic * WEIGHTS.topic + level * WEIGHTS.level +
    price * WEIGHTS.price + rating * WEIGHTS.rating);
}

// Plain-language reasons behind a score.
function reasons(course, want) {
  const words = goalWords(want.goal);
  const hits = words.filter(w => course.topics.some(t => t.split(" ").includes(w)));
  return [
    hits.length ? `covers ${hits.join(", ")}` : "no topic match",
    course.level === want.level ? "matches your level" : `${course.level} level`,
    course.price <= want.budget ? "within budget" : "over budget"
  ];
}

function rank(courses, want) {
  return courses
    .map(c => ({ ...c, score: score(c, want) }))
    .sort((a, b) => b.score - a.score || a.price - b.price);
}

if (typeof module !== "undefined") module.exports = { score, reasons, rank };
