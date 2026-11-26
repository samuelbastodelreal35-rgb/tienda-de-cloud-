const POSModule = {
  cart: [],
  render() {
    const container = document.getElementById('tab-pos');
    const inv = Store.getInventory();

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 bg-slate-800 p-4 rounded-xl border border-slate-700">
          <h3 class="font-bold mb-3 flex items-center gap-2"><i data-lucide="shopping-bag"></i> Catálogo Rápido</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            ${inv.map(item => `
              <button onclick="POSModule.addToCart('${item.id}')" class="p-3 bg-slate-700/50 hover:bg-slate-700 rounded-lg text-left border border-slate-600">
                <p class="font-semibold text-sm">${item.name}</p>
                <p class="text-xs text-indigo-400 font-bold">$${item.price.toLocaleString()}</p>
                <p class="text-[10px] text-slate-400">Stock: ${item.stock}</p>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="bg-slate-800 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
          <div>
            <h3 class="font-bold mb-3">Venta Actual</h3>
            <div id="cartItems" class="space-y-2 max-h-60 overflow-y-auto text-sm">
              <p class="text-xs text-slate-500">Carrito vacío.</p>
            </div>
          </div>
          <div class="pt-4 border-t border-slate-700">
            <button onclick="alert('Venta Cobrada!')" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 font-bold text-white rounded-lg">Cobrar Venta</button>
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
  },
  addToCart(id) {
    const item = Store.getInventory().find(p => p.id === id);
    if (item) {
      this.cart.push(item);
      const cartEl = document.getElementById('cartItems');
      cartEl.innerHTML = this.cart.map(c => `<div class="flex justify-between"><span>${c.name}</span><span>$${c.price}</span></div>`).join('');
    }
  }
};