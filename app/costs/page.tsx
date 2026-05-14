import { CreditCard, ArrowDownToLine, ReceiptText, PieChart } from "lucide-react";

export default function CostsPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight">
            Coûts & Facturation
          </h2>
          <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
            Gérez vos dépenses cloud, l'utilisation de l'API et votre budget.
          </p>
        </div>
        <button className="border border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant px-4 py-2 rounded-lg text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-surface-variant/50 transition-colors w-fit">
          <ArrowDownToLine className="w-4 h-4" /> Exporter le rapport (CSV)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Budget Card */}
        <div className="md:col-span-2 bg-primary text-on-primary rounded-xl p-6 lg:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
          <div className="absolute -right-16 -top-16 opacity-5 pointer-events-none">
            <PieChart className="w-64 h-64" />
          </div>
          <div>
            <span className="text-sm font-medium text-white/70 uppercase tracking-widest">Dépenses (Mois en cours)</span>
            <div className="flex items-end gap-3 mt-2">
              <span className="text-4xl sm:text-5xl font-display font-bold leading-none">245.50€</span>
              <span className="text-xs sm:text-sm text-white/80 pb-1">/ 500€ budget alloué</span>
            </div>
          </div>
          <div className="mt-12">
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-white h-full rounded-full" style={{ width: '49%' }} />
            </div>
            <p className="text-[12px] text-white/70 mt-2">49% du budget utilisé ce mois-ci.</p>
          </div>
        </div>

        {/* Small detail cards */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 shadow-sm">
            <span className="text-[11px] sm:text-[12px] font-semibold text-on-surface-variant uppercase tracking-widest truncate">Réseaux Proxies</span>
            <p className="text-2xl font-display font-bold text-on-surface mt-1">112.20€</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 shadow-sm">
            <span className="text-[11px] sm:text-[12px] font-semibold text-on-surface-variant uppercase tracking-widest truncate">Serveurs & CPU</span>
            <p className="text-2xl font-display font-bold text-on-surface mt-1">89.30€</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 lg:p-5 shadow-sm col-span-2 md:col-span-1">
            <span className="text-[11px] sm:text-[12px] font-semibold text-on-surface-variant uppercase tracking-widest truncate">Stockage Data</span>
            <p className="text-2xl font-display font-bold text-on-surface mt-1">44.00€</p>
          </div>
        </div>
      </div>

      {/* Invoices List */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm mt-2">
        <div className="p-6 border-b border-outline-variant/20 flex items-center gap-3">
          <ReceiptText className="w-5 h-5 text-on-surface-variant" />
          <h3 className="text-xl font-display font-semibold text-on-surface">Dernières Factures</h3>
        </div>
        <div className="divide-y divide-outline-variant/10">
          {[
             { num: "INV-2023-11", date: "1 Nov 2023", amount: "489.00€", status: "Payée" },
             { num: "INV-2023-10", date: "1 Oct 2023", amount: "512.40€", status: "Payée" },
             { num: "INV-2023-09", date: "1 Sep 2023", amount: "420.00€", status: "Payée" },
          ].map((inv, i) => (
            <div key={i} className="p-5 flex items-center justify-between hover:bg-surface-variant/20 transition-colors">
              <div className="flex flex-col gap-1">
                <span className="text-[14px] font-semibold text-on-surface">{inv.num}</span>
                <span className="text-[12px] text-on-surface-variant">{inv.date}</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-[14px] font-medium text-on-surface">{inv.amount}</span>
                <span className="inline-flex items-center px-2 py-1 bg-surface-container text-surface-tint text-[12px] font-semibold rounded">
                  {inv.status}
                </span>
                <button className="text-secondary hover:text-primary transition-colors text-[14px] font-medium">PDF</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
