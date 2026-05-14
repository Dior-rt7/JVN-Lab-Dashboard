import { ClipboardCheck, Check, X, Eye } from "lucide-react";

export default function ValidationPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight">
            Validation Humaine
          </h2>
          <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
            Tâches signalées nécessitant une révision manuelle avant de poursuivre l'automatisation.
          </p>
        </div>
        <div className="bg-error-container text-on-error-container px-4 py-2 rounded-lg text-[14px] font-semibold flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-error"></span>
          </span>
          4 requêtes en attente
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Validation List */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {[
            { tag: "Incertitude Capture", context: "Échec de reconnaissance de texte (OCR à 45%)", origin: "Job #PL-1033", image: "https://picsum.photos/seed/ocr/400/200" },
            { tag: "Limite Proxy", context: "Détection de bot (Captcha requis)", origin: "Job #PL-1040", image: "https://picsum.photos/seed/captcha/400/200" },
          ].map((item, i) => (
            <div key={i} className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm overflow-hidden p-5 flex flex-col sm:flex-row gap-5">
              <div className="w-full sm:w-1/3 aspect-video bg-surface rounded-lg border border-outline-variant/20 overflow-hidden relative">
                <img src={item.image} alt="Context" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                  <Eye className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-1 bg-surface-container text-on-surface text-[12px] font-semibold tracking-wide rounded uppercase">
                    {item.tag}
                  </span>
                  <h4 className="text-lg font-display font-semibold text-on-surface mt-3">{item.context}</h4>
                  <p className="text-[14px] text-outline mt-1">Source: {item.origin} · Il y a 30 mins</p>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  <button className="flex-1 bg-primary text-on-primary py-2 rounded-lg text-[14px] font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                    <Check className="w-4 h-4" /> Approuver (Poursuivre)
                  </button>
                  <button className="flex-1 border border-outline-variant/40 bg-white text-on-surface-variant py-2 rounded-lg text-[14px] font-semibold hover:bg-surface-variant transition-colors flex items-center justify-center gap-2">
                    <X className="w-4 h-4" /> Rejeter (Annuler)
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* History Panel */}
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm p-6 flex flex-col h-fit">
          <h3 className="text-lg font-display font-semibold text-on-surface mb-4">Historique de validation</h3>
          <div className="flex flex-col gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-4 items-start pb-4 border-b border-outline-variant/10 last:border-0 last:pb-0">
                <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${i % 3 === 0 ? 'bg-error-container text-error' : 'bg-surface-container text-surface-tint'}`}>
                  {i % 3 === 0 ? <X className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                </div>
                <div>
                  <p className="text-[14px] font-medium text-on-surface">Captcha Résolu (Reconnaissance OUI)</p>
                  <p className="text-[12px] text-outline mt-0.5">Admin • Il y a {2*i}h</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 text-[14px] font-medium text-secondary hover:text-primary transition-colors text-center w-full">
            Voir tout l'historique
          </button>
        </div>
      </div>
    </div>
  );
}
