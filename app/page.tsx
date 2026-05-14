import { 
  Upload, 
  Network, 
  CalendarDays, 
  Users, 
  CreditCard,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Filter,
  AlertTriangle
} from "lucide-react";
import { EngagementChart } from "@/components/engagement-chart";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12">
      {/* Page Title */}
      <div>
        <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight leading-tight">
          Vue d'ensemble
        </h2>
        <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
          A snapshot of your laboratory automation operations.
        </p>
      </div>

      {/* StatCards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 lg:gap-6">
        {[
          { label: "Published Today", value: "6", change: "+12%", changeType: "positive", icon: Upload },
          { label: "In Pipeline", value: "3", icon: Network },
          { label: "This Week", value: "42", change: "+8%", changeType: "positive", icon: CalendarDays },
          { label: "Active Accounts", value: "2", icon: Users },
          { label: "Cost Today", value: "12€", change: "-5%", changeType: "negative", icon: CreditCard },
        ].map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 flex flex-col gap-2 shadow-sm hover:border-secondary transition-colors duration-300 group">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">
                {stat.label}
              </span>
              <stat.icon className="w-5 h-5 text-outline group-hover:text-secondary transition-colors" strokeWidth={1.5} />
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-[28px] sm:text-[32px] font-display font-bold text-on-surface leading-none tracking-tight">
                {stat.value}
              </span>
              {stat.change && (
                <span className={`text-[12px] font-semibold px-2 py-0.5 rounded-sm ${
                  stat.changeType === 'positive' 
                    ? 'text-surface-tint bg-surface-container' 
                    : 'text-error bg-error-container'
                }`}>
                  {stat.change}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Middle Section: Chart & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Chart Area */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 flex flex-col shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-display font-semibold text-on-surface">Engagement 7 Days</h3>
            <button className="text-[14px] font-medium text-secondary hover:text-primary transition-colors flex items-center gap-1.5 group">
              View Report <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
          <div className="flex-1 w-full mt-2 border-b border-l border-outline-variant/20 pt-2 relative min-h-[250px]">
            {/* Grid Lines Overlay */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between pt-4 pb-8 border-b-transparent px-2">
              <div className="w-full border-b border-outline-variant/10 border-dashed border-b-transparent"></div>
              <div className="w-full border-b border-outline-variant/10 border-dashed"></div>
              <div className="w-full border-b border-outline-variant/10 border-dashed"></div>
              <div className="w-full border-b border-outline-variant/10 border-dashed pb-1 border-b-transparent"></div>
            </div>
            <div className="relative z-10 w-full h-[280px]">
              <EngagementChart />
            </div>
          </div>
        </div>

        {/* Active Alerts */}
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl flex flex-col shadow-sm">
          <div className="p-4 lg:p-6 border-b border-outline-variant/20 flex items-center justify-between">
            <h3 className="text-xl font-display font-semibold text-on-surface flex items-center gap-2">
              <AlertTriangle className="text-error w-5 h-5 flex-shrink-0" /> Active Alerts
            </h3>
            <span className="bg-error-container text-on-error-container text-[12px] font-bold px-2 py-0.5 rounded-full">2</span>
          </div>
          
          <div className="p-3 lg:p-4 flex flex-col gap-2 flex-1">
            {/* Alert 1 */}
            <div className="p-4 rounded-lg bg-surface hover:bg-surface-variant/50 border border-transparent hover:border-outline-variant/20 transition-all flex gap-4 items-start cursor-pointer">
              <div className="mt-1.5 w-2 h-2 rounded-full bg-error shrink-0"></div>
              <div>
                <p className="text-[14px] font-medium text-on-surface">W4 failed</p>
                <p className="text-[14px] text-on-surface-variant mt-1 leading-snug">Worker process terminated unexpectedly during validation phase.</p>
                <p className="text-[12px] text-outline mt-2.5 font-medium">10 mins ago</p>
              </div>
            </div>
            
            {/* Alert 2 */}
            <div className="p-4 rounded-lg bg-surface hover:bg-surface-variant/50 border border-transparent hover:border-outline-variant/20 transition-all flex gap-4 items-start cursor-pointer">
              <div className="mt-1.5 w-2 h-2 rounded-full bg-tertiary-fixed shrink-0"></div>
              <div>
                <p className="text-[14px] font-medium text-on-surface">Proxy #3 slow</p>
                <p className="text-[14px] text-on-surface-variant mt-1 leading-snug">Response times exceeding threshold (avg 1500ms).</p>
                <p className="text-[12px] text-outline mt-2.5 font-medium">45 mins ago</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t border-outline-variant/20 outline-none text-center bg-surface-bright/50 rounded-b-xl">
            <button className="text-[14px] font-medium text-secondary hover:text-primary transition-colors">
              View All Logs
            </button>
          </div>
        </div>
      </div>

      {/* Latest Publications Table */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="p-5 lg:px-8 lg:py-6 border-b border-outline-variant/20 flex items-center justify-between bg-surface-bright">
          <h3 className="text-xl font-display font-semibold text-on-surface">Latest Publications</h3>
          <button className="text-[12px] font-semibold tracking-wide border border-outline-variant/50 px-4 py-2 bg-white rounded-lg hover:bg-surface-variant transition-colors flex items-center gap-2 uppercase text-on-surface-variant shadow-sm hover:shadow-none">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
        
        <div className="overflow-x-auto pb-2 scrollbar-none">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-surface-container-lowest border-b border-outline-variant/20">
                <th className="py-4 px-5 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Account</th>
                <th className="py-4 px-5 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Title</th>
                <th className="py-4 px-5 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Published</th>
                <th className="py-4 px-5 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider text-right">Views</th>
                <th className="py-4 px-5 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider text-right">Engagement</th>
              </tr>
            </thead>
            <tbody className="text-[14px] text-on-surface divide-y divide-outline-variant/10">
              {[
                { 
                  accInitials: "A1", accName: "Alpha Core", accColor: "bg-primary-fixed text-on-primary-fixed", 
                  title: "Data Pipeline Optimization Update", time: "Today, 09:41 AM", views: "1,204", 
                  engagement: "4.2%", engType: "up", engColor: "text-surface-tint bg-surface-container" 
                },
                { 
                  accInitials: "B2", accName: "Beta Node", accColor: "bg-secondary-fixed text-on-secondary-fixed", 
                  title: "Weekly Metrics Review - Q3", time: "Today, 08:15 AM", views: "842", 
                  engagement: "3.8%", engType: "up", engColor: "text-surface-tint bg-surface-container" 
                },
                { 
                  accInitials: "G1", accName: "Gamma Sync", accColor: "bg-tertiary-fixed text-on-tertiary-fixed", 
                  title: "Proxy Rotation Log Analysis", time: "Yesterday, 14:30 PM", views: "2,150", 
                  engagement: "2.1%", engType: "right", engColor: "text-on-primary-container bg-primary-fixed-dim" 
                },
                { 
                  accInitials: "A1", accName: "Alpha Core", accColor: "bg-primary-fixed text-on-primary-fixed", 
                  title: "Cost Allocation Report", time: "Yesterday, 09:00 AM", views: "956", 
                  engagement: "-0.5%", engType: "down", engColor: "text-error bg-error-container" 
                },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-surface-variant/30 transition-colors group cursor-default">
                  <td className="py-4 px-5 lg:px-8 flex items-center gap-3">
                    <div className={`w-7 h-7 rounded flex items-center justify-center text-[12px] font-bold ${row.accColor}`}>
                      {row.accInitials}
                    </div>
                    <span className="font-medium">{row.accName}</span>
                  </td>
                  <td className="py-4 px-5 lg:px-8 text-on-surface-variant truncate max-w-sm">{row.title}</td>
                  <td className="py-4 px-5 lg:px-8 whitespace-nowrap text-on-surface-variant">{row.time}</td>
                  <td className="py-4 px-5 lg:px-8 text-right font-medium">{row.views}</td>
                  <td className="py-4 px-5 lg:px-8 text-right">
                    <span className={`inline-flex items-center justify-end gap-1 px-2.5 py-1 rounded-sm text-[12px] font-semibold ${row.engColor}`}>
                      {row.engType === 'up' && <TrendingUp className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      {row.engType === 'down' && <TrendingDown className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      {row.engType === 'right' && <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      {row.engagement}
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
