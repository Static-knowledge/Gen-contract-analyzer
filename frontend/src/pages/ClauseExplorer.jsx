import React, { useState } from 'react'

const ClauseExplorer = () => {
    const [activeClause, setActiveClause] = useState('1')

    const clauses = [
        {
            id: '1',
            title: '9.2 Indemnification',
            risk: 'High',
            text: 'The Service Provider shall indemnify, defend and hold harmless the Client from and against any and all claims, damages, liabilities, costs and expenses...',
            plain: 'You have to pay for any legal issues or damages caused by your work, even if it wasn\'t entirely your fault. This is very broad.',
            rationale: ['Unlimited liability cap', 'Includes "any and all claims"', 'Defend and hold harmless language'],
            suggestion: 'Limit indemnification to direct damages and cap at contract value.'
        },
        {
            id: '2',
            title: '14.1 Governing Law',
            risk: 'Medium',
            text: 'This Agreement shall be governed by the laws of the State of New York, without regard to its conflict of laws principles.',
            plain: 'If there is a dispute, it will be handled under New York laws. Since we are in India, this might be expensive and complicated.',
            rationale: ['Foreign jurisdiction', 'No arbitration clause'],
            suggestion: 'Change to laws of India, courts of Bangalore.'
        }
    ]

    return (
        <div className="flex h-full gap-6">
            {/* List of Clauses */}
            <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-2">
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                    <span>Contracts</span>
                    <span>/</span>
                    <span>Vendor Agreement</span>
                    <span>/</span>
                    <span className="font-semibold text-slate-900">Clause Explorer</span>
                </div>
                <h1 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>Clause Explorer</h1>

                <div className="flex flex-col gap-3">
                    {clauses.map((clause) => (
                        <div
                            key={clause.id}
                            className={`border rounded-lg overflow-hidden transition-all ${activeClause === clause.id ? 'ring-2 ring-blue-500 shadow-md' : 'shadow-sm hover:shadow'}`}
                            style={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border)' }}
                        >
                            <div
                                className="p-4 cursor-pointer flex items-center justify-between bg-white border-b border-slate-100"
                                onClick={() => setActiveClause(activeClause === clause.id ? null : clause.id)}
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`px-2 py-0.5 text-xs font-bold rounded uppercase ${clause.risk === 'High' ? 'bg-red-100 text-red-700' :
                                                clause.risk === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                                            }`}
                                    >
                                        {clause.risk}
                                    </span>
                                    <span className="font-semibold text-slate-900">{clause.title}</span>
                                </div>
                                <span className="material-symbols-outlined text-slate-400">
                                    {activeClause === clause.id ? 'expand_less' : 'expand_more'}
                                </span>
                            </div>

                            {/* Expanded Content */}
                            {activeClause === clause.id && (
                                <div className="p-4 bg-slate-50 flex flex-col gap-4">
                                    <div>
                                        <h5 className="text-xs font-bold text-slate-500 uppercase mb-1">Original Text</h5>
                                        <p className="text-sm text-slate-800 font-mono bg-white p-3 rounded border border-slate-200 leading-relaxed">
                                            {clause.text}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <h5 className="text-xs font-bold text-slate-500 uppercase mb-1">Plain English</h5>
                                            <p className="text-sm text-slate-700 bg-blue-50 p-3 rounded text-blue-900">
                                                {clause.plain}
                                            </p>
                                        </div>
                                        <div>
                                            <h5 className="text-xs font-bold text-slate-500 uppercase mb-1">Risk Rationale</h5>
                                            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 pl-1">
                                                {clause.rationale.map((r, i) => <li key={i}>{r}</li>)}
                                            </ul>
                                        </div>
                                    </div>

                                    {clause.suggestion && (
                                        <div>
                                            <h5 className="text-xs font-bold text-slate-500 uppercase mb-1">Suggestion</h5>
                                            <div className="bg-green-50 p-3 rounded border border-green-100">
                                                <p className="text-sm text-green-800 font-medium mb-2">{clause.suggestion}</p>
                                                <button className="text-xs bg-green-600 text-white px-3 py-1.5 rounded font-bold hover:bg-green-700">Apply Suggestion</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Document Preview (Sidebar) */}
            <div className="w-1/3 hidden xl:flex flex-col border rounded-lg overflow-hidden bg-white shadow-sm" style={{ height: 'calc(100vh - 140px)', borderColor: 'var(--color-border)' }}>
                <div className="p-3 border-b bg-slate-50 flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="font-semibold text-sm">Document Preview</span>
                    <div className="flex gap-2">
                        <button className="p-1 hover:bg-slate-200 rounded"><span className="material-symbols-outlined text-sm">zoom_in</span></button>
                        <button className="p-1 hover:bg-slate-200 rounded"><span className="material-symbols-outlined text-sm">zoom_out</span></button>
                    </div>
                </div>
                <div className="flex-1 p-6 overflow-y-auto bg-slate-100 font-serif text-sm leading-relaxed text-slate-800">
                    <p className="mb-4">AGREEMENT made this 24th day of October, 2023...</p>
                    <p className="mb-4">1. DEFINITIONS...</p>
                    <p className="mb-4 bg-red-100 p-1 border-l-4 border-red-500 rounded-r">9.2 Indemnification. The Service Provider shall indemnify, defend and hold harmless the Client...</p>
                    <p className="mb-4">...</p>
                    <p className="mb-4 p-1">14.1 Governing Law. This Agreement shall be governed by the laws of the State of New York...</p>
                </div>
            </div>
        </div>
    )
}

export default ClauseExplorer
