const SuppliersModule = {
  render() {
    const container = document.getElementById('tab-suppliers');
    const prov = Store.getProviders();

    container.innerHTML = `
      <div class="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h3 class="font-bold mb-4">Cuentas por Pagar (Proveedores)</h3>
        <div class="space-y-3">
          ${prov.map(p => `
            <div class="p-3 bg-slate-700/40 rounded-lg flex justify-between items-center border border-slate-700">
              <div>
                <h4 class="font-semibold text-slate-200">${p.name}</h4>
                <p class="text-xs text-slate-400">Contacto: ${p.contact}</p>
              </div>
              <div class="text-right">
                <span class="text-rose-400 font-bold block">$${p.debt.toLocaleString()}</span>
                <span class="text-[10px] text-slate-500">Vence: ${p.dueDate}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};