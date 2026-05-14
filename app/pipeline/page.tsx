import { GitBranch, Clock, AlertTriangle, CheckCircle2, PlayCircle, Filter } from "lucide-react";

export default function PipelinePage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight">
          Pipeline
        </h2>
        <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
          Surveillez et gérez les flux d'exécution et de déploiement en temps réel.
        </p>
      </div>

      {/* Grid Status */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        {[
          { label: "En cours", value: "2", icon: PlayCircle, color: "text-secondary" },
          { label: "En file d'attente", value: "5", icon: Clock, color: "text-outline" },
          { label: "Terminés (24h)", value: "128", icon: CheckCircle2, color: "text-surface-tint" },
          { label: "Échecs (24h)", value: "3", icon: AlertTriangle, color: "text-error" },
        ].map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm">
            <div className={`flex items-center gap-2 mb-2 ${stat.color}`}>
              <stat.icon className="w-4 h-4 shrink-0" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-on-surface-variant truncate">
                {stat.label}
              </span>
            </div>
            <span className="text-[28px] sm:text-3xl font-display font-bold text-on-surface leading-none">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Active Jobs Layout */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-5 border-b border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between bg-surface-bright">
          <h3 className="text-xl font-display font-semibold text-on-surface">Exécutions récentes</h3>
          <button className="mt-4 sm:mt-0 px-4 py-2 border border-outline-variant/50 bg-white rounded-lg hover:bg-surface-variant transition-colors text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider flex items-center justify-center gap-2 w-fit">
            <Filter className="w-4 h-4" /> Par Statut
          </button>
        </div>

        <div className="flex flex-col">
          {[
            { id: "#PL-1049", type: "Extraction de données", time: "Il y a 2 min", duration: "En cours (4m 12s)", status: "Running", progress: "65%" },
            { id: "#PL-1048", type: "Synchronisation BDD", time: "Il y a 14 min", duration: "1m 30s", status: "Success", progress: "100%" },
            { id: "#PL-1047", type: "Génération de rapports", time: "Il y a 1h", duration: "N/A", status: "Failed", progress: "20%" },
            { id: "#PL-1046", type: "Rotation des Proxies", time: "Il y a 2h", duration: "4m 02s", status: "Success", progress: "100%" },
          ].map((job, i) => (
            <div key={i} className="border-b border-outline-variant/10 p-5 hover:bg-surface-variant/20 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4 w-full sm:w-1/3">
                <div className={`mt-1 w-2.5 h-2.5 rounded-full shrink-0 ${
                  job.status === 'Running' ? 'bg-secondary animate-pulse' : 
                  job.status === 'Success' ? 'bg-surface-tint' : 'bg-error'
                }`} />
                <div>
                  <h4 className="text-[14px] font-semibold text-on-surface flex items-center gap-2">
                    {job.id} <span className="font-normal text-on-surface-variant">· {job.type}</span>
                  </h4>
                  <p className="text-[12px] text-outline mt-1">{job.time}</p>
                </div>
              </div>

              {/* Progress Bar (Visible on Running/Failed) */}
              <div className="w-full sm:w-1/3 flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-outline-variant/20 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${job.status === 'Failed' ? 'bg-error' : 'bg-secondary'}`} 
                    style={{ width: job.progress }}
                  />
                </div>
                <span className="text-[12px] font-medium text-on-surface-variant w-10 text-right">{job.progress}</span>
              </div>

              <div className="w-full sm:w-1/6 text-left sm:text-right">
                <span className="text-[12px] font-medium text-on-surface-variant">{job.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
