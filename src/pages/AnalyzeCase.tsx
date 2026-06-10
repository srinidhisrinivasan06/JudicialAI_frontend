import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileSearch, Sparkles, AlertCircle, FileText, ChevronRight } from 'lucide-react'

export default function AnalyzeCase() {
  const navigate = useNavigate()
  const [caseDescription, setCaseDescription] = useState(
    'Theft of ₹30,000 by a first-time offender. Property recovered. No violence involved.'
  )
  const [isFirstOffender, setIsFirstOffender] = useState(true)
  const [hasViolence, setHasViolence] = useState(false)
  const [isPropertyRecovered, setIsPropertyRecovered] = useState(true)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<any>(null)

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault()
    setIsAnalyzing(true)
    
    // Simulate API processing delay
    setTimeout(() => {
      setIsAnalyzing(false)
      setAnalysisResult({
        primarySection: 'IPC Section 379',
        offenseType: 'Theft (Simple)',
        factors: [
          'First-time offender (Mitigating factor)',
          'Property fully recovered (Mitigating factor)',
          'No physical violence observed (Mitigating factor)'
        ],
        confidence: '94.2%'
      })
    }, 1500)
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-white font-serif tracking-tight">Analyze Case</h1>
        <p className="text-gray-400 text-sm mt-1">
          Submit raw case descriptions to evaluate applicable statutory provisions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form panel */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white font-serif flex items-center space-x-2">
            <FileText className="h-5 w-5 text-amber-500" />
            <span>Case Facts & Background</span>
          </h2>

          <form onSubmit={handleAnalyze} className="space-y-6">
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                Detailed Case Statement / FIR Narrative
              </label>
              <textarea
                id="description"
                rows={6}
                value={caseDescription}
                onChange={(e) => setCaseDescription(e.target.value)}
                placeholder="Type or paste the circumstances, incident actions, recovered items, and victim statement..."
                className="block w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-colors resize-none"
              />
            </div>

            {/* Severity Markers */}
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800 space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide">Incident Classification</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center space-x-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isFirstOffender}
                    onChange={(e) => setIsFirstOffender(e.target.checked)}
                    className="h-4.5 w-4.5 rounded bg-gray-950 border-gray-800 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-sm text-gray-300">First-time Offender</span>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasViolence}
                    onChange={(e) => setHasViolence(e.target.checked)}
                    className="h-4.5 w-4.5 rounded bg-gray-950 border-gray-800 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-sm text-gray-300">Violence Involved</span>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isPropertyRecovered}
                    onChange={(e) => setIsPropertyRecovered(e.target.checked)}
                    className="h-4.5 w-4.5 rounded bg-gray-950 border-gray-800 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-sm text-gray-300">Property Recovered</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isAnalyzing}
              className="btn-gold flex items-center justify-center space-x-2 w-full sm:w-auto"
            >
              {isAnalyzing ? (
                <>
                  <div className="h-4 w-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                  <span>Running AI Parser...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Analyze Case & Retrieve Precedents</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results / Preview panel */}
        <div className="glass-panel rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white font-serif">Analysis Summary</h3>

            {!analysisResult && !isAnalyzing && (
              <div className="h-64 flex flex-col items-center justify-center text-center p-4 border border-dashed border-gray-850 rounded-lg">
                <FileSearch className="h-10 w-10 text-gray-600 mb-3" />
                <p className="text-sm text-gray-400 font-medium">No active analysis</p>
                <p className="text-xs text-gray-500 mt-1">Submit the form on the left to invoke NLP parser.</p>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-64 flex flex-col items-center justify-center text-center p-4 space-y-3">
                <div className="h-8 w-8 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin"></div>
                <p className="text-sm text-amber-400 font-medium">Extracting Entities...</p>
                <p className="text-xs text-gray-500">Checking penal codes and FAISS indices</p>
              </div>
            )}

            {analysisResult && !isAnalyzing && (
              <div className="space-y-5 animate-fadeIn">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <span className="text-xs text-amber-400 font-bold block uppercase tracking-wide">Primary Classification</span>
                  <span className="text-lg font-bold text-white block mt-1">{analysisResult.primarySection}</span>
                  <span className="text-xs text-gray-400 block mt-0.5">{analysisResult.offenseType}</span>
                </div>

                <div className="space-y-2.5">
                  <span className="text-xs text-gray-400 font-bold block uppercase tracking-wide">Mitigating / Aggravating factors</span>
                  <ul className="space-y-1.5">
                    {analysisResult.factors.map((factor: string, i: number) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start space-x-2">
                        <span className="text-[#d4af37] font-semibold">•</span>
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-800 text-xs">
                  <span className="text-gray-400 font-medium">NLP Extraction confidence:</span>
                  <span className="text-emerald-400 font-bold">{analysisResult.confidence}</span>
                </div>
              </div>
            )}
          </div>

          {analysisResult && !isAnalyzing && (
            <div className="pt-6">
              <button
                onClick={() => navigate('/cases')}
                className="w-full bg-gray-900 border border-gray-800 text-amber-400 hover:text-white hover:border-amber-500/30 font-medium py-2 rounded-lg text-sm flex items-center justify-center space-x-2 transition-all"
              >
                <span>Navigate to Similar Cases</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
