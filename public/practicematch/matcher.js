const matcherResources = typeof module !== "undefined" && module.exports
  ? { model: require("./trained-model"), prompts: require("./training-data"), scorer: require("./semantic").createSemanticScorer }
  : { model: practiceModel, prompts: trainingPrompts, scorer: createSemanticScorer };

// Check two structural constraints that pooled word embeddings can miss.
// Apply them only to candidates in the relevant family.
function checkConstraints(candidate, query) {
  const text = query.toLowerCase().replace(/[-‐‑–]/g, " ");
  if (candidate === "prefix" && /\b(updates?|edits?|modifications?)\b/.test(text)) {
    const fixed = /\b(immutable|read only|static|unchanged|never changes?)\b|\b(no|without) (point |range )?(updates?|edits?|modifications?)\b/.test(text);
    if (!fixed) return { reason: "changing-range" };
  }
  if (candidate !== "bfs" && candidate !== "dijkstra") return null;
  const minimize = /\b(shortest|fewest|least|minimum|cheapest|fastest|earliest|smallest|minimize)\b/.test(text);
  const unitCost = /\bunweighted\b|\b(unit|uniform|identical|equal|same) (edge )?(costs?|weights?)\b/.test(text);
  if (minimize && unitCost) return { id: "bfs" };
  const vagueRoute = /\b(a|any|some) (path|route)\b/.test(text) &&
    !/\b(costs?|weights?|hops?|steps?|rounds?|prices?|fees?|delays?|minutes?|times?|moves?)\b/.test(text);
  if (!minimize && vagueRoute) return { reason: "route-objective" };
  return null;
}

function createMatcher(techniques, model = matcherResources.model) {
  const supplemental = model ? matcherResources.prompts : {};
  const semantic = model ? matcherResources.scorer(model) : null;
  const groups = semantic ? [...techniques, { id: "other", cues: [], problems: [] }] : techniques;
  const stop = new Set(("a an the this that these those you your our we they them it its their of to in on at for by from with as if or and be is are was were can may must have has had has been do does did then than into out one each all given find return report which where what how many some i my me need want please problem solve using only could would should after before there most").split(" "));
  const aliases = Object.fromEntries(Object.entries({
    min: "minimum fewest least smallest lowest shortest",
    max: "maximum greatest largest longest biggest",
    move: "moves moving steps step turns turn operations hops",
    contiguous: "consecutive contiguous uninterrupted unbroken substring subarray",
    distinct: "unique different distinct",
    repeat: "repeats repeating repeated duplicate duplicates",
    connect: "connected connecting connectivity linked",
    merge: "merged merging merges joining joins union",
    group: "groups components component sets",
    interval: "intervals slots bookings appointments meetings activities talks",
    cost: "costs prices weights",
    vertex: "node nodes vertices",
    edge: "edges links",
    limit: "threshold capacity budget limit",
    network: "networks",
    finish: "finishing finishes ends ending",
    time: "times",
    target: "destination goal",
    dependency: "prerequisite prerequisites dependencies requirements",
    weighted: "weighted unequal variable varying",
    immutable: "static fixed unchanged immutable unchanging",
    range: "ranges sections",
    sum: "sums totals",
    sequence: "series sequences"
  }).flatMap(([key, values]) => values.split(" ").map(v => [v, key])));
  const clean = text => text.toLowerCase().replace(/['’]s\b/g, "").replace(/[^a-z0-9]+/g, " ").trim();

  function features(text) {
    const words = clean(text).split(" ").filter(w => w && !stop.has(w)).map(w => aliases[w] || w);
    return new Set([...words, ...words.slice(1).map((w, i) => words[i] + "_" + w)]);
  }

  const documents = groups.flatMap(technique => [
    ...[technique.name, ...technique.cues, ...(supplemental[technique.id] || [])].filter(Boolean).map(text => ({ technique, terms: features(text) })),
    ...technique.problems.map(problem => ({ technique, problem, terms: features(problem[0] + " " + problem[1]) }))
  ]);
  const frequency = new Map();
  for (const doc of documents) {
    for (const term of doc.terms) frequency.set(term, (frequency.get(term) || 0) + 1);
  }
  const idf = new Map([...frequency].map(([term, n]) => [term, Math.log((1 + documents.length) / (1 + n)) + 1]));
  function vector(terms) {
    const weights = new Map();
    let sum = 0;
    for (const term of terms) {
      // Unseen words contribute to length, keeping accidental one-word overlaps weak.
      const w = idf.get(term) || 2;
      weights.set(term, w);
      sum += w * w;
    }
    return { weights, length: Math.sqrt(sum) };
  }
  function similarity(a, b) {
    let dot = 0;
    for (const [term, w] of a.weights) dot += w * (b.weights.get(term) || 0);
    return dot / (a.length * b.length || 1);
  }
  for (const doc of documents) doc.vector = vector(doc.terms);

  // Multiclass logistic regression on unit-length word and word-pair vectors.
  // Interleave the classes so the final updates do not all favour one technique.
  const classDocs = groups.map(t => documents.filter(d => d.technique === t));
  const training = [];
  for (let i = 0; i < Math.max(...classDocs.map(docs => docs.length)); i++) {
    classDocs.forEach((docs, label) => {
      if (docs[i]) training.push({ example: docs[i].vector, label });
    });
  }
  const weights = new Map([...idf.keys()].map(term => [term, new Float64Array(groups.length)]));
  function probabilities(example) {
    const logits = new Float64Array(groups.length);
    for (const [term, raw] of example.weights) {
      const row = weights.get(term);
      if (!row) continue;
      const value = raw / example.length;
      for (let k = 0; k < row.length; k++) logits[k] += row[k] * value;
    }
    const max = Math.max(...logits);
    const exp = logits.map(x => Math.exp(x - max));
    const total = exp.reduce((a, b) => a + b, 0);
    return exp.map(x => x / total);
  }
  for (let epoch = 0; epoch < 45; epoch++) {
    const step = 0.55 / (1 + epoch / 30);
    for (const { example, label } of training) {
      const error = probabilities(example);
      error[label] -= 1;
      for (const [term, raw] of example.weights) {
        const row = weights.get(term);
        const scale = step * raw / example.length;
        for (let k = 0; k < row.length; k++) row[k] -= scale * error[k];
      }
    }
  }
  const bankEntries = new Map();
  for (const t of techniques) for (const [title, prompt] of t.problems) {
    for (const text of [title, prompt, title + " " + prompt]) bankEntries.set(clean(text), t.id);
  }
  function assess(query) {
    const normalized = clean(query);
    const input = vector(features(query));
    const classScores = probabilities(input);
    const meaning = semantic ? semantic(query) : {};
    const scores = documents.map(doc => ({ ...doc, score: similarity(input, doc.vector) }));
    const ranked = groups.map((technique, k) => {
      const hits = scores.filter(d => d.technique === technique).sort((a, b) => b.score - a.score);
      const nearby = hits[0].score * 0.75 + hits[1].score * 0.25;
      const lexical = 0.55 * classScores[k] + 0.45 * nearby;
      // Technical constraints carry more weight than general semantic resemblance.
      const score = semantic ? 0.85 * lexical + 0.15 * (meaning[technique.id] ?? 0) : lexical;
      return { technique, hits, nearby, lexical, score };
    }).sort((a, b) => b.score - a.score);
    const knownId = semantic && bankEntries.get(normalized);
    let best = knownId ? ranked.find(r => r.technique.id === knownId) : ranked[0];
    const runner = ranked[1];
    const margin = best.score - (runner?.score ?? 0);
    if (!knownId) {
      if (best.technique.id === "other") return { match: null, reason: "outside" };
      const outside = semantic && ranked.find(r => r.technique.id === "other");
      if (outside && outside.nearby >= 0.15 && outside.lexical > best.lexical + 0.03) {
        return { match: null, reason: "outside" };
      }
      const weak = semantic
        ? best.score < 0.18 || best.nearby < 0.11
        : best.nearby < 0.13;
      if (weak) return { match: null, reason: "weak" };
      if (margin < (semantic ? 0.035 : 0.025)) {
        return { match: null, reason: "ambiguous", contenders: [best.technique.id, runner.technique.id] };
      }
      if (semantic) {
        const constraint = checkConstraints(best.technique.id, query);
        if (constraint?.reason) return { match: null, reason: constraint.reason };
        if (constraint?.id) best = ranked.find(r => r.technique.id === constraint.id) || best;
      }
    }
    const candidates = best.hits.filter(doc => doc.problem && !normalized.includes(clean(doc.problem[1])) &&
      normalized !== clean(doc.problem[0]) && doc.score < 0.88);
    // Prefer a different story within the predicted technique.
    candidates.sort((a, b) => a.score - b.score);
    const match = candidates.length ? { technique: best.technique, problems: candidates.map(d => d.problem) } : null;
    return { match, reason: match ? "matched" : "weak" };
  }
  const match = query => assess(query).match;
  match.assess = assess;
  return match;
}

if (typeof module !== "undefined" && module.exports) module.exports = createMatcher;
