import React from 'react'

const RiskDashboard = () => {
    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>Risk Dashboard</h1>

            {/* Top Row: KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center justify-center gap-2">
                    <div className="relative size-32">
                        <svg className="size-full rotate-[-90deg]" viewBox="0 0 36 36">
                            <path className="text-slate-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                            <path className="text-orange-500" strokeDasharray="65, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-slate-800">65</span>
                            <span className="text-xs text-slate-500 uppercase">Avg Risk</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Risk Distribution</h3>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <span className="w-16 text-xs font-semibold text-red-600">High</span>
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-red-500 w-[20%]"></div>
                            </div>
                            <span className="text-xs font-bold">20%</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-16 text-xs font-semibold text-amber-600">Medium</span>
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-amber-500 w-[45%]"></div>
                            </div>
                            <span className="text-xs font-bold">45%</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-16 text-xs font-semibold text-green-600">Low</span>
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 w-[35%]"></div>
                            </div>
                            <span className="text-xs font-bold">35%</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Top Issues</h3>
                    <ul className="flex flex-col gap-2">
                        <li className="flex items-center justify-between p-2 bg-slate-50 rounded">
                            <span className="text-sm font-medium text-slate-700">Indemnity</span>
                            <span className="text-xs font-bold text-red-500">12 flags</span>
                        </li>
                        <li className="flex items-center justify-between p-2 bg-slate-50 rounded">
                            <span className="text-sm font-medium text-slate-700">Termination</span>
                            <span className="text-xs font-bold text-amber-500">8 flags</span>
                        </li>
                        <li className="flex items-center justify-between p-2 bg-slate-50 rounded">
                            <span className="text-sm font-medium text-slate-700">Confidentiality</span>
                            <span className="text-xs font-bold text-blue-500">5 flags</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Heatmap Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold mb-6 text-slate-800">Clause Risk Heatmap</h3>
                <div className="grid grid-cols-10 gap-1 h-32">
                    {/* Mock Heatmap Grid */}
                    {Array.from({ length: 50 }).map((_, i) => {
                        const rand = Math.random();
                        const color = rand > 0.8 ? 'bg-red-500' : rand > 0.5 ? 'bg-amber-400' : 'bg-green-300';
                        const opacity = rand > 0.8 ? 0.8 : 0.5;
                        return (
                            <div
                                key={i}
                                className={`rounded-sm ${color} hover:opacity-100 cursor-pointer transition-opacity`}
                                style={{ opacity }}
                                title={`Clause ${i + 1}: Risk Score ${(rand * 100).toFixed(0)}`}
                            ></div>
                        )
                    })}
                </div>
                <div className="flex justify-between mt-2 text-xs text-slate-400">
                    <span>Clause 1</span>
                    <span>Clause 50</span>
                </div>
            </div>
        </div>
    )
}

export default RiskDashboard
