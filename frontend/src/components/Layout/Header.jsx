import React from 'react'

const Header = () => {
    return (
        <header className="flex items-center justify-between px-6 py-3 h-16 border-b border-slate-200 bg-white" style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-card-bg)' }}>
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded flex items-center justify-center text-white" style={{ backgroundColor: 'var(--color-accent)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>gavel</span>
                </div>
                <h2 className="text-lg font-bold tracking-tight" style={{ color: 'var(--color-primary)' }}>SME Legal Assistant</h2>
            </div>

            <div className="flex items-center gap-4">
                <button className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <div className="w-px h-6 bg-slate-200 mx-1"></div>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                        JD
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
