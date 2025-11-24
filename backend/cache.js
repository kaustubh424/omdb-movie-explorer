const DEFAULT_TTL = Number(process.env.CACHE_TTL_MS || 10 * 60 * 1000); // 10 min
const DEFAULT_MAX_ITEMS = Number(process.env.CACHE_MAX_ITEMS || 100);

class SimpleCache {
  constructor(ttl = DEFAULT_TTL, maxItems = DEFAULT_MAX_ITEMS) {
    this.ttl = ttl;
    this.maxItems = maxItems;
    this.map = new Map(); // key -> { value, expiresAt }
  }

  _isExpired(entry) {
    return Date.now() > entry.expiresAt;
  }

  get(key) {
    const entry = this.map.get(key);
    if (!entry) return null;
    if (this._isExpired(entry)) {
      this.map.delete(key);
      return null;
    }
    // LRU behavior: refresh insertion order
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }

  set(key, value) {
    if (this.map.size >= this.maxItems) {
      const firstKey = this.map.keys().next().value;
      if (firstKey !== undefined) {
        this.map.delete(firstKey);
      }
    }
    const entry = {
      value,
      expiresAt: Date.now() + this.ttl
    };
    this.map.set(key, entry);
  }

  clear() {
    this.map.clear();
  }
}

export default SimpleCache;
