const InventoryModule = {
  render() {
    const container = document.getElementById('tab-inventory');
    const inv = Store.getInventory();

    container.innerHTML = `
      <div class="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h3 class="font-bold mb-4">Gestión de Inventario</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-700 text-slate-300">
              <tr>
                <th class="p-2">Producto</th>
                <th class="p-2">Categoría</th>
                <th class="p-2">Stock</th>
                <th class="p-2">Precio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-700">
              ${inv.map(p => `
                <tr>
                  <td class="p-2 font-medium">${p.name}</td>
                  <td class="p-2 text-slate-400">${p.category}</td>
                  <td class="p-2 ${p.stock <= p.minStock ? 'text-rose-400 font-bold' : ''}">${p.stock}</td>
                  <td class="p-2 text-emerald-400">$${p.price.toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};