import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
    const navItems = [
        { icon: 'dashboard', label: 'Dashboard', path: '/dashboard' },
        { icon: 'gavel', label: 'Clause Explorer', path: '/clauses' },
        { icon: 'shield', label: 'Risk Dashboard', path: '/risk' },
        { icon: 'description', label: 'Templates', path: '/templates' },
        { icon: 'history', label: 'Audit Trail', path: '/audit' },
    ]

    return (
        <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col flex-shrink-0" style={{ borderRight: '1px solid var(--color-border)', backgroundColor: 'var(--color-card-bg)' }}>
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                ? 'bg-blue-50 text-blue-600'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`
                        }
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
                            color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                        })}
                    >
                        <span className="material-symbols-outlined">{item.icon}</span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Executive Summary Mini Panel */}
            <div className="p-4 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Daily Stat</h4>
                <div className="bg-slate-50 rounded p-3">
                    <p className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>12</p>
                    <p className="text-xs text-slate-500">Contracts Active</p>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
