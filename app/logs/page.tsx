import { Terminal, Download, Search, Settings2 } from "lucide-react";

export default function LogsPage() {
  return (
    <div className="flex flex-col gap-4 lg:gap-6 pb-12 h-content">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight">
            Logs
          </h2>
          <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
            Journal complet du système et des événements de l'infrastructure.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="border border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant px-3 py-2 rounded-lg text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-surface-variant/50 transition-colors shadow-sm">
            <Settings2 className="w-4 h-4" />
          </button>
          <button className="border border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant px-4 py-2 rounded-lg text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-surface-variant/50 transition-colors shadow-sm">
            <Download className="w-4 h-4" /> Exporter
          </button>
        </div>
      </div>

      <div className="bg-inverse-surface text-inverse-on-surface rounded-xl overflow-hidden flex flex-col font-mono text-[13px] shadow-lg flex-1 min-h-[600px] border border-inverse-surface">
        {/* Terminal Header */}
        <div className="bg-[#0f1c2c] p-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <Terminal className="w-5 h-5 text-white/50" />
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Grep logs..." 
                className="w-full bg-[#1b324a] border border-transparent focus:border-secondary-fixed rounded px-9 py-1 text-white placeholder:text-white/40 outline-none transition-colors"
              />
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            {['Tout', 'INFO', 'WARN', 'ERROR'].map((lvl) => (
              <button 
                key={lvl} 
                className={`px-3 py-1 rounded font-sans text-[12px] font-semibold uppercase tracking-wider shrink-0 ${
                  lvl === 'Tout' ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-[#1b324a] text-white/70 hover:bg-white/10'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Log Viewer Area */}
        <div className="p-4 flex flex-col gap-1 overflow-y-auto flex-1 h-full bg-[#031d34]">
          {[
            { time: "14:32:01.002", level: "INFO", process: "scheduler", msg: "Triggered sync workflow pipeline-id=PL-1049" },
            { time: "14:32:02.145", level: "INFO", process: "proxy-manager", msg: "Allocating 4 IPs from residential-eu pool" },
            { time: "14:32:04.512", level: "WARN", process: "scraper-node-03", msg: "High latency detected on proxy endpoint (850ms)" },
            { time: "14:32:05.100", level: "ERROR", process: "validation-hook", msg: "[Err: OCR_FAIL] Content unreadable. Flagged for manual review." },
            { time: "14:32:05.105", level: "INFO", process: "scheduler", msg: "Pipeline PL-1049 paused awaiting validation" },
            { time: "14:35:10.020", level: "INFO", process: "auth-service", msg: "Successful login for user email=admin@jvn.lab" },
          ].map((log, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-1 md:gap-4 hover:bg-white/5 px-2 py-1 md:py-0.5 rounded transition-colors group">
              <div className="flex gap-4">
                <span className="text-white/40 shrink-0 w-24">{log.time}</span>
                <span className={`shrink-0 w-12 font-bold ${
                  log.level === 'INFO' ? 'text-secondary-fixed-dim' :
                  log.level === 'WARN' ? 'text-tertiary-fixed' : 'text-[#ffb4ab]'
                }`}>
                  {log.level}
                </span>
                <span className="text-white/60 shrink-0 truncate md:w-32 hidden md:block">[{log.process}]</span>
              </div>
              <div className="flex gap-2">
                <span className="text-white/60 shrink-0 truncate md:hidden">[{log.process}]</span>
                <span className="text-white/90 break-all">{log.msg}</span>
              </div>
            </div>
          ))}
          <div className="mt-4 flex items-center justify-center text-white/40 px-2 py-1">
            ~ Fin des logs ~
          </div>
        </div>
      </div>
    </div>
  );
}
