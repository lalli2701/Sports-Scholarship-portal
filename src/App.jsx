import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import StudentRegister from './pages/StudentRegister'
import StudentLogin from './pages/StudentLogin'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import StudentDashboard from './pages/StudentDashboard'
import Scholarships from './pages/Scholarships'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Events from './pages/Events'
import LoginSelection from './pages/LoginSelection'
import CoachLogin from './pages/CoachLogin'
import CoachDashboard from './pages/CoachDashboard'
import { AuthProvider } from './context/AuthContext'
import AdminRegister from './pages/AdminRegister'
import CoachRegister from './pages/CoachRegister'
import ScholarshipDetail from './pages/ScholarshipDetail'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<StudentRegister />} />
              <Route path="/login-selection" element={<LoginSelection />} />
              <Route path="/login" element={<StudentLogin />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/coach/login" element={<CoachLogin />} />
              <Route path="/admin/register" element={<AdminRegister />} />
              <Route path="/coach/register" element={<CoachRegister />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/coach/dashboard" element={<CoachDashboard />} />
              <Route path="/scholarships" element={<Scholarships />} />
              <Route path="/scholarships/:id" element={<ScholarshipDetail />} />
              <Route path="/events" element={<Events />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
