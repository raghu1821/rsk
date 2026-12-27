function createNotebook(storage) {
  const prefix = "practicematch.v1.";
  const cache = new Map();

  function read(id) {
    let value = cache.get(id);
    if (storage) {
      try {
        const raw = storage.getItem(prefix + id);
        value = raw ? JSON.parse(raw) : {};
      } catch (e) {
        if (e instanceof SyntaxError) value = {};
        else storage = null;
      }
    }
    const record = {
      saved: value?.saved === true,
      solved: value?.solved === true,
      notes: typeof value?.notes === "string" ? value.notes : ""
    };
    cache.set(id, record);
    return record;
  }

  function update(id, fields) {
    const record = { ...read(id), ...fields };
    cache.set(id, record);
    if (storage) {
      try {
        storage.setItem(prefix + id, JSON.stringify(record));
      } catch {
        storage = null;
      }
    }
    return record;
  }

  return { read, update, isPersistent: () => Boolean(storage) };
}

if (typeof module !== "undefined" && module.exports) module.exports = createNotebook;
