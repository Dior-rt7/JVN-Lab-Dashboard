import { Router, ServerCrash, Zap, RefreshCw, BarChart2 } from "lucide-react";

export default function ProxiesPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight">
            Proxies
          </h2>
          <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
            Surveillance et gestion du pool de proxys résidentiels et datacenter.
          </p>
        </div>
        <button className="bg-surface border border-outline-variant/50 text-on-surface px-4 py-2 rounded-lg text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-surface-variant transition-colors w-fit shadow-sm">
          <RefreshCw className="w-4 h-4" /> Forcer la Rotation
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider">Pool Actif</span>
            <Router className="w-5 h-5 text-secondary shrink-0" />
          </div>
          <span className="text-[28px] sm:text-[32px] font-display font-bold text-on-surface mt-1">1,240</span>
          <span className="text-[11px] sm:text-[12px] text-outline">Residentiels & Data</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider truncate mr-2">Erreurs co.</span>
            <ServerCrash className="w-5 h-5 text-error shrink-0" />
          </div>
          <span className="text-[28px] sm:text-[32px] font-display font-bold text-on-surface mt-1">12</span>
          <span className="text-[11px] sm:text-[12px] text-error font-medium">↑ 2.4% vs hier</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 flex flex-col gap-2 shadow-sm col-span-2 md:col-span-1">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider">Latence moy</span>
            <Zap className="w-5 h-5 text-surface-tint shrink-0" />
          </div>
          <span className="text-[28px] sm:text-[32px] font-display font-bold text-on-surface mt-1">340ms</span>
          <span className="text-[11px] sm:text-[12px] text-outline">Temps de réponse p95</span>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="p-5 border-b border-outline-variant/20 flex items-center justify-between bg-surface-bright">
          <h3 className="text-lg font-display font-semibold text-on-surface flex items-center gap-2">
            <BarChart2 className="w-5 h-5" /> État des nœuds
          </h3>
        </div>
        <div className="overflow-x-auto scrollbar-none pb-2">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-surface-container-lowest border-b border-outline-variant/20">
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Type / Fournisseur</th>
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Localisation</th>
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Taux de Succès</th>
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="text-[14px] text-on-surface divide-y divide-outline-variant/10">
              {[
                { provider: "Résidentiel Europe", loc: "Divers (EU)", success: "98.5%", status: "Healthy" },
                { provider: "Datacenter US-East", loc: "New York, USA", success: "99.9%", status: "Healthy" },
                { provider: "Datacenter Asia", loc: "Singapore", success: "84.2%", status: "Degraded" },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-surface-variant/30 transition-colors">
                  <td className="py-4 px-6 font-medium text-on-surface">{row.provider}</td>
                  <td className="py-4 px-6 text-on-surface-variant">{row.loc}</td>
                  <td className="py-4 px-6 font-mono text-[13px]">{row.success}</td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-1 rounded text-[12px] font-semibold uppercase tracking-wider ${
                      row.status === 'Healthy' ? 'bg-surface-container text-surface-tint' : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
