import { Users, ShieldCheck, ShieldAlert, KeyRound, Plus, Filter, Search, MoreHorizontal } from "lucide-react";

export default function AccountsPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight">
            Comptes
          </h2>
          <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
            Gérez les comptes actifs, les accès et les statuts des utilisateurs de l'automatisation.
          </p>
        </div>
        <button className="bg-primary text-on-primary px-4 py-2.5 rounded-lg text-[14px] font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 w-fit">
          <Plus className="w-4 h-4" /> Nouveau Compte
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider">Comptes Actifs</span>
            <ShieldCheck className="w-5 h-5 text-secondary" />
          </div>
          <span className="text-[28px] sm:text-[32px] font-display font-bold text-on-surface mt-1">24</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider">Suspendus</span>
            <ShieldAlert className="w-5 h-5 text-error" />
          </div>
          <span className="text-[28px] sm:text-[32px] font-display font-bold text-on-surface mt-1">3</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 flex flex-col gap-2 shadow-sm col-span-2 md:col-span-1">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider">Demandes d'accès</span>
            <KeyRound className="w-5 h-5 text-outline" />
          </div>
          <span className="text-[28px] sm:text-[32px] font-display font-bold text-on-surface mt-1">7</span>
        </div>
      </div>

      {/* List Section */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="p-5 border-b border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between bg-surface-bright gap-4">
          <h3 className="text-xl font-display font-semibold text-on-surface">Liste des comptes</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="pl-9 pr-4 py-2 bg-surface text-[14px] border border-outline-variant/50 rounded-lg focus:outline-none focus:border-secondary transition-colors"
              />
            </div>
            <button className="p-2 border border-outline-variant/50 bg-white rounded-lg hover:bg-surface-variant transition-colors text-on-surface-variant">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto scrollbar-none pb-2">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-surface-container-lowest border-b border-outline-variant/20">
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Utilisateur / Bot</th>
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Rôle</th>
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Statut</th>
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Dernière activité</th>
                <th className="py-4 px-6 text-[12px] font-semibold text-on-surface-variant uppercase tracking-widertext-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-[14px] text-on-surface divide-y divide-outline-variant/10">
              {[
                { name: "Alpha Scraper Node", role: "Automation Bot", status: "Actif", sync: "Il y a 5 min", initial: "A" },
                { name: "Beta Reporting", role: "Read-only Bot", status: "Actif", sync: "Il y a 1h", initial: "B" },
                { name: "Delta Validation", role: "Approver", status: "Suspendu", sync: "Il y a 3 jours", initial: "D" },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-surface-variant/30 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-3 whitespace-nowrap">
                    <div className="w-8 h-8 rounded bg-secondary-container/50 flex items-center justify-center text-[12px] font-bold text-secondary-fixed shrink-0">
                      {row.initial}
                    </div>
                    <span className="font-medium text-on-surface">{row.name}</span>
                  </td>
                  <td className="py-4 px-6 text-on-surface-variant whitespace-nowrap">{row.role}</td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-1 rounded text-[12px] font-semibold ${
                      row.status === 'Actif' ? 'bg-surface-container text-surface-tint' : 'bg-error-container text-error'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-on-surface-variant whitespace-nowrap">{row.sync}</td>
                  <td className="py-4 px-6">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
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
