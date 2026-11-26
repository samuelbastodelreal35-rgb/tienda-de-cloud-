const DashboardModule = {
  render() {
    const container = document.getElementById('tab-dashboard');
    const inv = Store.getInventory();
    const fiados = Store.getFiados();
    const prov = Store.getProviders();

    const totalInv = inv.reduce((acc, item) => acc + (item.stock * item.price), 0);
    const totalFiados = fiados.reduce((acc, item) => acc + item.debt, 0);
    const totalProv = prov.reduce((acc, item) => acc + item.debt, 0);

    container.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p class="text-xs text-slate-400">Valor Inventario</p>
          <h3 class="text-xl font-bold text-emerald-400">$${totalInv.toLocaleString()}</h3>
        </div>
        <div class="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p class="text-xs text-slate-400">Total Fiado a Vecinos</p>
          <h3 class="text-xl font-bold text-amber-400">$${totalFiados.toLocaleString()}</h3>
        </div>
        <div class="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p class="text-xs text-slate-400">Deudas a Proveedores</p>
          <h3 class="text-xl font-bold text-rose-400">$${totalProv.toLocaleString()}</h3>
        </div>
      </div>
    `;
  }
};