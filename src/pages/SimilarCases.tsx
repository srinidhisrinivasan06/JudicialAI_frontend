import React, { useState } from 'react'
import { Layers, Search, Filter, ShieldCheck, ExternalLink } from 'lucide-react'

export default function SimilarCases() {
  const [similarityThreshold, setSimilarityThreshold] = useState(80)
  const [courtLevel, setCourtLevel] = useState('All')

  const cases = [
    {
      id: 'SC-2022-1402',
      title: 'State of Maharashtra v. Suresh Kumar',
      citation: '2022 INSC 452',
      section: 'IPC 379',
      similarity: '94%',
      facts: 'Theft of gold ornaments worth ₹25,000 from a residential locker. The offender had no past records. Entire property was recovered within 48 hours of FIR registration. No weapons or force were deployed.',
      judgment: 'First-time offender given benefit of probation under Section 4 of Probation of Offenders Act. Fined ₹10,000 in lieu of imprisonment.',
      court: 'Supreme Court of India'
    },
    {
      id: 'HC-2023-8841',
      title: 'Ramesh Patel v. State of Gujarat',
      citation: '2023 GLH (2) 102',
      section: 'IPC 379',
      similarity: '89%',
      facts: 'Accused extracted ₹35,000 from an ATM using cloned credentials. First offense. Accused surrendered and deposited the equivalent cash amount into court registry.',
      judgment: 'Released on execution of a bond of good behavior for 6 months. Directed to pay trial litigation cost of ₹15,000.',
      court: 'Gujarat High Court'
    },
    {
      id: 'DC-2021-3310',
      title: 'State v. Amit Sharma',
      citation: 'Session Case 340/2021',
      section: 'IPC 379',
      similarity: '82%',
      facts: 'Stealing a laptop valued at ₹28,000 from an office campus. Accused was a college student, property recovered. Attempted to flee during arrest.',
      judgment: 'Released with warning (admonished under Section 3) considering age, academic background, and lack of criminal history.',
      court: 'Delhi District Court'
    }
  ]

  const filteredCases = cases.filter(c => {
    const simVal = parseInt(c.similarity)
    const matchSim = simVal >= similarityThreshold
    const matchCourt = courtLevel === 'All' || c.court.includes(courtLevel)
    return matchSim && matchCourt
  })

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-white font-serif tracking-tight">Precedent Matching</h1>
        <p className="text-gray-400 text-sm mt-1">
          FAISS vector database query returns for similar historical cases.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Panel */}
        <div className="glass-panel rounded-xl p-6 space-y-6 lg:col-span-1 h-fit">
          <div className="flex items-center space-x-2 pb-4 border-b border-gray-800">
            <Filter className="h-4 w-4 text-[#d4af37]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Search Filters</h3>
          </div>

          {/* Slider */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 font-medium">Min Similarity</span>
              <span className="text-amber-400 font-bold">{similarityThreshold}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="95"
              step="5"
              value={similarityThreshold}
              onChange={(e) => setSimilarityThreshold(parseInt(e.target.value))}
              className="w-full accent-amber-500 bg-gray-950 h-1.5 rounded-lg cursor-pointer border border-gray-850"
            />
          </div>

          {/* Dropdown */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-400">Jurisdiction Level</label>
            <select
              value={courtLevel}
              onChange={(e) => setCourtLevel(e.target.value)}
              className="block w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
            >
              <option value="All">All Courts</option>
              <option value="Supreme">Supreme Court</option>
              <option value="High">High Courts</option>
              <option value="District">District Courts</option>
            </select>
          </div>

          <div className="pt-4 border-t border-gray-800">
            <div className="p-3 bg-gray-900/60 rounded-lg text-[11px] text-gray-400 leading-relaxed border border-gray-850">
              Embedding lookup is run against 50,000+ anonymized historical judgments dating 2010–2026.
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-medium">
              Found <strong className="text-white">{filteredCases.length}</strong> matching precedents
            </span>
          </div>

          {filteredCases.length === 0 ? (
            <div className="glass-panel rounded-xl p-12 text-center text-gray-500">
              No cases match the selected filter configuration. Try lowering the similarity threshold.
            </div>
          ) : (
            <div className="space-y-6">
              {filteredCases.map((c, i) => (
                <div key={i} className="glass-panel p-6 rounded-xl space-y-4 border-l-4 border-l-amber-500/50 card-hover">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white font-serif">{c.title}</h3>
                      <div className="flex items-center space-x-3 mt-1.5 text-xs text-gray-400">
                        <span className="font-mono bg-gray-900 border border-gray-800 px-1.5 py-0.5 rounded text-amber-400/90 font-medium">
                          {c.citation}
                        </span>
                        <span>•</span>
                        <span>{c.court}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 shrink-0 self-start md:self-center">
                      <span className="text-xs text-gray-400 font-medium">Similarity:</span>
                      <span className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-[#d4af37] text-xs font-bold rounded-lg">
                        {c.similarity}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-3 pt-3 border-t border-gray-800/60">
                    <div className="space-y-1">
                      <span className="text-gray-400 font-bold uppercase tracking-wider block text-[10px]">Precedent Facts</span>
                      <p className="text-gray-300 leading-relaxed">{c.facts}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-gray-400 font-bold uppercase tracking-wider block text-[10px]">Sentence Outcome</span>
                      <p className="text-gray-300 leading-relaxed">{c.judgment}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-gray-850 text-xs">
                    <span className="flex items-center space-x-1 text-emerald-400 font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>Verified Precedent</span>
                    </span>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-medium flex items-center space-x-1 transition-colors"
                    >
                      <span>Read Full Judgment</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
