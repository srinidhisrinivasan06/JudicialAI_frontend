import React from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Layers, 
  Clock, 
  TrendingUp, 
  ArrowRight, 
  Scale, 
  Calendar 
} from 'lucide-react'

export default function Dashboard() {
  const stats = [
    { label: 'Cases Analyzed', value: '1,248', icon: FileText, change: '+12% this month', color: 'text-blue-400' },
    { label: 'Precedents Retained', value: '4,102', icon: Layers, change: '99.4% confidence', color: 'text-amber-400' },
    { label: 'Pending Queue', value: '14', icon: Clock, change: '3 urgent reviews', color: 'text-rose-400' },
    { label: 'Sentencing Variance', value: '-8.2%', icon: TrendingUp, change: 'Improved consistency', color: 'text-emerald-400' }
  ]

  const recentCases = [
    { id: 'CAS-2026-009', title: 'Theft of ₹45,000 (First Offender)', date: 'June 08, 2026', section: 'IPC 379', status: 'Completed', advisory: 'Probation 3-6m' },
    { id: 'CAS-2026-008', title: 'Assault with dangerous weapon', date: 'June 07, 2026', section: 'IPC 324', status: 'Completed', advisory: 'Imprisonment 1-2y' },
    { id: 'CAS-2026-007', title: 'Financial forgery / corporate fraud', date: 'June 05, 2026', section: 'IPC 467', status: 'In Review', advisory: 'Draft Recommendation' },
    { id: 'CAS-2026-006', title: 'Trespass and property destruction', date: 'June 04, 2026', section: 'IPC 447', status: 'Completed', advisory: 'Fine ₹15k' }
  ]

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold text-white font-serif tracking-tight">Judicial Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Real-time analytical insights and legal research assistant.</p>
        </div>
        <div className="flex items-center space-x-3 bg-gray-900 px-4 py-2 rounded-lg border border-[#1e293b] text-sm">
          <Calendar className="h-4 w-4 text-[#d4af37]" />
          <span className="text-gray-300 font-medium">Session Term: Summer 2026</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} className="glass-panel p-6 rounded-xl card-hover relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-2 font-serif">{stat.value}</p>
                </div>
                <div className="p-3 bg-gray-850/80 rounded-lg border border-[#1e293b]">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4 flex items-center font-medium">
                {stat.change}
              </p>
            </div>
          )
        })}
      </div>

      {/* Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Table of Analyses */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-6 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-white font-serif">Recent Case Analyses</h2>
              <p className="text-xs text-gray-400 mt-0.5">List of cases run through JusticeLens parser.</p>
            </div>
            <Link to="/analyze" className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center space-x-1">
              <span>New Analysis</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="pb-3">Case ID</th>
                  <th className="pb-3">Details</th>
                  <th className="pb-3">Code Section</th>
                  <th className="pb-3">Advisory Outcome</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {recentCases.map((c, i) => (
                  <tr key={i} className="hover:bg-gray-800/10 transition-colors">
                    <td className="py-3.5 font-mono text-xs text-amber-400/90 font-medium">{c.id}</td>
                    <td className="py-3.5 font-medium text-white">{c.title}</td>
                    <td className="py-3.5 text-gray-300"><span className="px-2 py-0.5 bg-gray-900 border border-gray-800 rounded font-mono text-xs">{c.section}</span></td>
                    <td className="py-3.5 text-xs text-gray-400">{c.advisory}</td>
                    <td className="py-3.5 text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        c.status === 'Completed' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Help & Advisory Info */}
        <div className="glass-panel rounded-xl p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-amber-400">
              <Scale className="h-5 w-5" />
              <h2 className="text-lg font-bold text-white font-serif">Judicial Guidance</h2>
            </div>
            
            <p className="text-sm text-gray-300 leading-relaxed">
              This system implements vector similarity search using FAISS to query state-wide legal precedents from the historical archive. 
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              To request a new case precedent recommendation, navigate to the <strong>Analyze Case</strong> tab, paste the case facts (including charges, recoverables, and defendant background), and retrieve the suggested outcomes.
            </p>
          </div>

          <div className="bg-[#991b1b]/10 border border-[#991b1b]/20 p-4 rounded-lg space-y-2">
            <h4 className="text-xs font-bold text-red-400 uppercase tracking-wide">Usage Compliance</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Decisions are generated based on statutory guidelines. All model outputs must be validated against current legislation before drafting final decrees.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
