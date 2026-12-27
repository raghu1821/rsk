// English WordPiece segmentation shared by training and browser inference.
function tokenizeForModel(text, vocabulary) {
  const words = text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").match(/[a-z]+|[0-9]+/g) || [];
  const ids = [];
  for (const word of words) {
    if (word.length > 100) continue;
    let start = 0;
    const initial = ids.length;
    while (start < word.length) {
      let end = word.length;
      let id;
      while (end > start) {
        id = vocabulary.get((start ? "##" : "") + word.slice(start, end));
        if (id !== undefined) break;
        end--;
      }
      if (end === start) {
        ids.length = initial;
        break;
      }
      ids.push(id);
      start = end;
    }
  }
  return ids;
}

function softmax(logits) {
  const max = Math.max(...logits);
  const values = logits.map(value => Math.exp(value - max));
  const sum = values.reduce((a, b) => a + b, 0);
  return values.map(value => value / sum);
}

function createSemanticScorer(model) {
  const tokens = model.vocabulary.split(" ");
  const vocab = new Map(tokens.map((token, i) => [token, i]));
  const bytes = Uint8Array.from(atob(model.projections), char => char.charCodeAt(0));
  const rows = new Int8Array(bytes.buffer);
  const width = model.labels.length;
  if (rows.length !== tokens.length * width) throw new Error("Invalid semantic model dimensions");
  return text => {
    const ids = tokenizeForModel(text, vocab);
    if (!ids.length) return Object.fromEntries(model.labels.map(label => [label, 0]));
    const logits = model.bias.map((bias, k) => {
      let sum = 0;
      for (const id of ids) sum += rows[id * width + k];
      return bias + model.scale[k] * sum / ids.length;
    });
    const probabilities = softmax(logits);
    return Object.fromEntries(model.labels.map((label, k) => [label, probabilities[k]]));
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { tokenizeForModel, softmax, createSemanticScorer };
}
