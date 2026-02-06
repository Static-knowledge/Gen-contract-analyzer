import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ClauseExplorer from './pages/ClauseExplorer'
import RiskDashboard from './pages/RiskDashboard'
import Layout from './components/Layout/Layout'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="clauses" element={<ClauseExplorer />} />
                    <Route path="risk" element={<RiskDashboard />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
