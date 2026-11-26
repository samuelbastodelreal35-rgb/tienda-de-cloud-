const Store = {
  getInventory() { return LocalDB.get(CONFIG.DB_KEY_INVENTORY); },
  setInventory(data) { LocalDB.set(CONFIG.DB_KEY_INVENTORY, data); },
  
  getFiados() { return LocalDB.get(CONFIG.DB_KEY_FIADOS); },
  setFiados(data) { LocalDB.set(CONFIG.DB_KEY_FIADOS, data); },

  getProviders() { return LocalDB.get(CONFIG.DB_KEY_PROVIDERS); },
  setProviders(data) { LocalDB.set(CONFIG.DB_KEY_PROVIDERS, data); }
};