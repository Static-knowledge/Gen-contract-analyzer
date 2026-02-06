import React from 'react'
import UploadCard from '../components/Dashboard/UploadCard'

const Dashboard = () => {
    return (
        <div className="max-w-5xl mx-auto w-full flex flex-col gap-8">
            <div>
                <h1 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>New Analysis</h1>
                <UploadCard />
            </div>

            <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>Recent Contracts</h3>
                    <a href="#" className="text-sm font-medium hover:underline flex items-center gap-1" style={{ color: 'var(--color-accent)' }}>
                        View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                </div>

                {/* Grid of Contracts */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                    {/* Card 1 */}
                    <div className="flex flex-col p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow" style={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border)' }}>
                        <div className="flex items-start justify-between mb-3">
                            <div className="p-2 rounded bg-red-50 text-red-600">
                                <span className="material-symbols-outlined">warning</span>
                            </div>
                            <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-50 text-red-700">High Risk</span>
                        </div>
                        <h4 className="text-sm font-bold line-clamp-1 mb-1" style={{ color: 'var(--color-primary)' }}>Vendor Agreement - ABC Corp</h4>
                        <p className="text-xs text-slate-500 mb-4">Analyzed on Oct 24, 2023</p>
                        <div className="mt-auto pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
                            <span className="text-xs font-medium text-slate-600">8 Critical Issues</span>
                            <button className="text-xs font-semibold hover:underline" style={{ color: 'var(--color-accent)' }}>View Report</button>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="flex flex-col p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow" style={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border)' }}>
                        <div className="flex items-start justify-between mb-3">
                            <div className="p-2 rounded bg-blue-50 text-blue-600">
                                <span className="material-symbols-outlined">verified</span>
                            </div>
                            <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700">Low Risk</span>
                        </div>
                        <h4 className="text-sm font-bold line-clamp-1 mb-1" style={{ color: 'var(--color-primary)' }}>Employment Contract - J. Doe</h4>
                        <p className="text-xs text-slate-500 mb-4">Analyzed on Oct 22, 2023</p>
                        <div className="mt-auto pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
                            <span className="text-xs font-medium text-slate-600">Safe to Sign</span>
                            <button className="text-xs font-semibold hover:underline" style={{ color: 'var(--color-accent)' }}>View Report</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
