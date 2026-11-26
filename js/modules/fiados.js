const FiadosModule = {
  render() {
    const container = document.getElementById('tab-fiados');
    const fiados = Store.getFiados();

    container.innerHTML = `
      <div class="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h3 class="font-bold mb-4">Cuaderno de Fiados (Vecinos)</h3>
        <div class="space-y-3">
          ${fiados.map(f => `
            <div class="p-3 bg-slate-700/40 rounded-lg flex justify-between items-center border border-slate-700">
              <div>
                <h4 class="font-semibold text-slate-200">${f.name}</h4>
                <p class="text-xs text-slate-400">${f.detail}</p>
              </div>
              <div class="text-right">
                <span class="text-amber-400 font-bold block">$${f.debt.toLocaleString()}</span>
                <span class="text-[10px] text-slate-500">${f.updated}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};