import React from 'react'
import { FileText, Download, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react'

export default function Recommendations() {
  const caseDetails = {
    id: 'CAS-2026-009',
    charge: 'Theft under IPC Section 379',
    inputFacts: 'Theft of ₹30,000 by a first-time offender. Property recovered. No violence involved.'
  }

  const recommendations = [
    { type: 'Fine', range: '₹10,000 – ₹25,000', suggestion: '₹15,000 recommended', percentage: 70 },
    { type: 'Probation', range: '3 – 6 Months', suggestion: '4 months with supervision', percentage: 90 },
    { type: 'Imprisonment', range: 'Not Recommended', suggestion: 'First-time non-violent offender exception applies', percentage: 5 }
  ]

  const reasoningPoints = [
    { type: 'mitigating', text: 'First-time offender: Clean record reduces punitive imprisonment priority.' },
    { type: 'mitigating', text: 'Property recovered: Assets returned to victim reduces societal damage.' },
    { type: 'mitigating', text: 'No violence: Absence of threat, force, or weapons mitigates criminal intent severity.' },
    { type: 'neutral', text: 'Statutory provisions: IPC 379 allows fine, imprisonment up to 3 years, or both.' }
  ]

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold text-white font-serif tracking-tight">Sentencing Recommendations</h1>
          <p className="text-gray-400 text-sm mt-1">
            Explainable sentencing parameters derived from statutory guidelines.
          </p>
        </div>
        <button className="btn-gold flex items-center space-x-2 shrink-0">
          <Download className="h-4.5 w-4.5" />
          <span>Export Decree Draft</span>
        </button>
      </div>

      {/* Case Details Block */}
      <div className="glass-panel p-5 rounded-xl border border-gray-800 bg-[#0e1422]">
        <div className="flex items-center space-x-2.5 text-xs text-gray-400">
          <span className="font-mono text-amber-400 font-semibold">{caseDetails.id}</span>
          <span>•</span>
          <span className="font-medium text-white">{caseDetails.charge}</span>
        </div>
        <p className="mt-2 text-sm text-gray-300 font-medium italic">
          "{caseDetails.inputFacts}"
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recommendation Ranges */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white font-serif">Recommended Penalty Ranges</h3>
            
            <div className="space-y-6">
              {recommendations.map((rec, i) => (
                <div key={i} className="p-4 bg-gray-900/40 border border-gray-800 rounded-lg space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">{rec.type} Range</span>
                      <span className="text-lg font-bold text-white mt-1 block font-serif">{rec.range}</span>
                    </div>
                    <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded">
                      {rec.suggestion}
                    </span>
                  </div>

                  {/* Confidence Slider Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-gray-500 font-medium">
                      <span>Model Recommendation Weight</span>
                      <span>{rec.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-950 h-2 rounded-full overflow-hidden border border-gray-850">
                      <div 
                        className={`h-full rounded-full ${
                          rec.percentage > 50 ? 'bg-gradient-to-r from-amber-500 to-amber-600' : 'bg-gray-800'
                        }`}
                        style={{ width: `${rec.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reasoning and Disclaimers */}
        <div className="space-y-6 lg:col-span-1">
          {/* Explanation Factors */}
          <div className="glass-panel rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white font-serif">Reasoning & Logic</h3>
            
            <div className="space-y-4">
              {reasoningPoints.map((pt, i) => (
                <div key={i} className="flex items-start space-x-3 text-xs">
                  {pt.type === 'mitigating' ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-4.5 w-4.5 text-gray-500 shrink-0 mt-0.5" />
                  )}
                  <p className="text-gray-300 leading-relaxed">{pt.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Legal disclaimer */}
          <div className="bg-[#991b1b]/10 border border-[#991b1b]/30 p-5 rounded-xl space-y-3">
            <div className="flex items-center space-x-2 text-red-400">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Statutory Disclaimer</h4>
            </div>
            <p className="text-[11px] text-gray-300 leading-relaxed">
              These suggestions are advisory only and derived from machine-learned models trained on past judicial rulings. 
            </p>
            <p className="text-[11px] text-gray-300 leading-relaxed">
              The Presiding Judge retains absolute and independent authority. Under Section 354 of CrPC, the final sentence formulation requires direct judicial review and signing.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
