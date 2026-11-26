const LocalDB = {
  get(key, defaultValue = []) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  initDefaults() {
    if (!localStorage.getItem(CONFIG.DB_KEY_INVENTORY)) {
      this.set(CONFIG.DB_KEY_INVENTORY, [
        { id: '1', name: 'Leche Alquería 1L', category: 'Lácteos', stock: 18, minStock: 5, price: 4500, sku: '770123401' },
        { id: '2', name: 'Arroz Roa 1Kg', category: 'Abarrotes', stock: 4, minStock: 10, price: 5200, sku: '770123402' },
        { id: '3', name: 'Pola Poker Lata', category: 'Bebidas', stock: 48, minStock: 12, price: 3500, sku: '770123403' }
      ]);
    }
    if (!localStorage.getItem(CONFIG.DB_KEY_FIADOS)) {
      this.set(CONFIG.DB_KEY_FIADOS, [
        { id: '1', name: 'Don Pedro (Piso 2)', debt: 24500, detail: '1 Leche, 2 Panes, 1 Gaseosa', updated: 'Ayer' },
        { id: '2', name: 'Doña Martha', debt: 12000, detail: 'Huevos x12 y Aceite', updated: 'Hace 3 días' }
      ]);
    }
    if (!localStorage.getItem(CONFIG.DB_KEY_PROVIDERS)) {
      this.set(CONFIG.DB_KEY_PROVIDERS, [
        { id: '1', name: 'Bavaria S.A.', debt: 180000, dueDate: '2026-12-01', contact: 'Preventista Carlos' },
        { id: '2', name: 'Distribuidora Colanta', debt: 95000, dueDate: '2026-11-28', contact: 'Asesor Juan' }
      ]);
    }
  }
};

LocalDB.initDefaults();