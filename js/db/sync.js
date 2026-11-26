const SyncEngine = {
  async pullAllFromCloud() {
    const [inventory, fiados, providers] = await Promise.all([
      CloudAPI.getInventory(),
      CloudAPI.getFiados(),
      CloudAPI.getProviders()
    ]);

    Store.setInventory(inventory);
    Store.setFiados(fiados);
    Store.setProviders(providers);

    return { status: 'PULLED', timestamp: new Date().toISOString() };
  },

  async syncLocalToCloud() {
    const payload = {
      inventory: Store.getInventory(),
      fiados: Store.getFiados(),
      providers: Store.getProviders()
    };

    const result = await CloudAPI.request('/sync', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    return { status: 'OK', timestamp: new Date().toISOString(), server: result };
  }
};