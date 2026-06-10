import React from 'react'
import { BarChart3, TrendingUp, ShieldAlert, Award, FileText, Calendar } from 'lucide-react'

export default function Analytics() {
  const categories = [
    { name: 'IPC 379 (Theft)', percentage: 42, count: 524, color: 'bg-amber-500' },
    { name: 'IPC 323 (Voluntary Hurt)', percentage: 28, count: 350, color: 'bg-blue-500' },
    { name: 'IPC 420 (Cheating)', percentage: 15, count: 187, color: 'bg-purple-500' },
    { name: 'IPC 406 (Criminal Breach)', percentage: 10, count: 125, color: 'bg-emerald-500' },
    { name: 'Others', percentage: 5, count: 62, color: 'bg-gray-500' }
  ]

  const metrics = [
    { title: 'Consistency Score', value: '92.4%', sub: 'Within target guidelines', icon: Award, color: 'text-emerald-400' },
    { title: 'Avg. Research Time Saved', value: '4.2 hrs', sub: 'Per case analysis', icon: TrendingUp, color: 'text-amber-400' },
    { title: 'Precedent Match Rate', value: '88.1%', sub: 'Precedents accepted', icon: FileText, color: 'text-blue-400' }
  ]

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold text-white font-serif tracking-tight">Sentencing Analytics</h1>
          <p className="text-gray-400 text-sm mt-1">
            Historical consistency metrics and offense distributions.
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-gray-900 px-4 py-2 rounded-lg border border-gray-800 text-sm shrink-0">
          <Calendar className="h-4 w-4 text-[#d4af37]" />
          <span className="text-gray-300 font-medium">Reporting Range: Jan – Jun 2026</span>
        </div>
      </div>

      {/* Metric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, i) => {
          const Icon = metric.icon
          return (
            <div key={i} className="glass-panel p-6 rounded-xl card-hover flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{metric.title}</p>
                <p className="text-3xl font-bold text-white font-serif">{metric.value}</p>
                <p className="text-xs text-gray-500 font-medium">{metric.sub}</p>
              </div>
              <div className="p-4 bg-gray-950 rounded-lg border border-gray-800">
                <Icon className={`h-6 w-6 ${metric.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Distribution layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charge Distribution Chart Mock */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl space-y-6">
          <div>
            <h3 className="text-base font-bold text-white font-serif">Charge Volume Distribution</h3>
            <p className="text-xs text-gray-400 mt-0.5">Primary penal code sections processed.</p>
          </div>

          <div className="space-y-5">
            {categories.map((cat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-300 font-medium">{cat.name}</span>
                  <span className="text-gray-400 font-medium">
                    <strong className="text-white">{cat.count}</strong> cases ({cat.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-950 h-3 rounded-full overflow-hidden border border-gray-850">
                  <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${cat.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sentencing trends */}
        <div className="glass-panel p-6 rounded-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white font-serif flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-amber-500" />
              <span>Decisional Alignment</span>
            </h3>
            
            <p className="text-sm text-gray-300 leading-relaxed">
              Sentencing deviation metrics measure how close final judicial decrees align with the statutory bounds recommended by model analysis.
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Current indicators show that <strong>92.4%</strong> of sentences remain within standard deviation guidelines, fostering court consistency.
            </p>
          </div>

          <div className="p-4 bg-[#991b1b]/10 border border-[#991b1b]/20 rounded-lg text-xs leading-relaxed text-red-400 flex items-start space-x-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
            <p>
              Analytics are aggregated from anonymized judicial records. Local court data filters can be requested from the administration panel.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
