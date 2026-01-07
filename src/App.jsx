import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Templates from './pages/Templates'
import Builder from './pages/Builder'
import FinalPreview from './pages/FinalPreview'
import MainLayout from './components/Layout/MainLayout'
import MyResumes from './pages/MyResumes'
import About from './pages/About'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages with Layout */}
        <Route path="/" element={<MainLayout><Landing /></MainLayout>} />
        <Route path="/templates" element={<MainLayout><Templates /></MainLayout>} />
        <Route path="/my-resumes" element={<MainLayout><MyResumes /></MainLayout>} />
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
        <Route path="/privacy" element={<MainLayout><Privacy /></MainLayout>} />

        {/* Builder Steps (No Layout or Custom Layout) */}
        <Route path="/builder/:step" element={<Builder />} />

        {/* Final Preview (Standalone) */}
        <Route path="/preview" element={<FinalPreview />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
