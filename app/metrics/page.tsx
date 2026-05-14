import { LineChart as ChartIcon, BarChart3, Activity } from "lucide-react";

export default function MetricsPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12">
      <div>
        <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight">
          Métriques
        </h2>
        <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
          Analyse globale des performances du système et utilisation de l'API.
        </p>
      </div>

      {/* Placeholder Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Metric Card 1 */}
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-display font-semibold text-on-surface">Temps de Réponse API (ms)</h3>
              <p className="text-[12px] text-on-surface-variant mt-1">Moyenne sur les 30 derniers jours</p>
            </div>
            <div className="p-2 bg-surface-container rounded-lg">
              <Activity className="w-5 h-5 text-surface-tint" />
            </div>
          </div>
          <div className="w-full h-[240px] flex items-center justify-center bg-surface border border-outline-variant/10 rounded-lg">
            <p className="text-outline font-medium flex items-center gap-2">
              <ChartIcon className="w-4 h-4" /> Espace Graphique Réservé (Temps)
            </p>
          </div>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-display font-semibold text-on-surface">Taux de Succès vs Échecs</h3>
              <p className="text-[12px] text-on-surface-variant mt-1">Par type de processus</p>
            </div>
            <div className="p-2 bg-surface-container rounded-lg">
              <BarChart3 className="w-5 h-5 text-surface-tint" />
            </div>
          </div>
          <div className="w-full h-[240px] flex items-center justify-center bg-surface border border-outline-variant/10 rounded-lg">
            <p className="text-outline font-medium flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Espace Graphique Réservé (Distribution)
            </p>
          </div>
        </div>

      </div>

      {/* Aggregate Stats */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm p-6 overflow-hidden">
        <h3 className="text-lg font-display font-semibold text-on-surface mb-6">Répartition de la charge</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:divide-x divide-y md:divide-y-0 divide-outline-variant/20 -mx-6 px-6 md:mx-0 md:px-0">
          <div className="px-0 md:px-4 flex flex-col gap-1 py-3 md:py-0">
            <span className="text-[12px] text-on-surface-variant uppercase tracking-wider font-semibold">Tâches Totales</span>
            <span className="text-2xl font-display font-bold text-on-surface">45,912</span>
          </div>
          <div className="px-4 flex flex-col gap-1 py-3 md:py-0 border-l border-outline-variant/20 md:border-l-0">
            <span className="text-[12px] text-on-surface-variant uppercase tracking-wider font-semibold">Données Ingérées</span>
            <span className="text-2xl font-display font-bold text-on-surface">1.2 TB</span>
          </div>
          <div className="px-0 md:px-4 flex flex-col gap-1 py-3 md:py-0 border-t border-outline-variant/20 md:border-t-0">
            <span className="text-[12px] text-on-surface-variant uppercase tracking-wider font-semibold truncate">Proxies Sollicités</span>
            <span className="text-2xl lg:text-[28px] font-display font-bold text-on-surface">89,204</span>
          </div>
          <div className="px-4 flex flex-col gap-1 py-3 md:py-0 border-l border-t border-outline-variant/20 md:border-t-0 md:border-l-0">
            <span className="text-[12px] text-on-surface-variant uppercase tracking-wider font-semibold">Heures Calcul</span>
            <span className="text-2xl font-display font-bold text-on-surface">342 h</span>
          </div>
        </div>
      </div>
    </div>
  );
}
