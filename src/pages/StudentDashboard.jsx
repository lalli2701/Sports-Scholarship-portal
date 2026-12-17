import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'
import { 
  User, 
  Trophy, 
  FileText, 
  Upload, 
  Edit, 
  CheckCircle, 
  Clock, 
  XCircle,
  TrendingUp,
  Award,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Download,
  Plus,
  Zap
} from 'lucide-react'

const StudentDashboard = () => {
  const { user, isStudent } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [applications, setApplications] = useState([])
  const [performanceData, setPerformanceData] = useState([])
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockApplications = [
      {
        id: 1,
        scholarshipName: 'Basketball Excellence Scholarship',
        institution: 'State University',
        amount: '$25,000',
        status: 'pending',
        appliedDate: '2024-01-15',
        deadline: '2024-02-15'
      },
      {
        id: 2,
        scholarshipName: 'Athletic Achievement Award',
        institution: 'Sports College',
        amount: '$15,000',
        status: 'approved',
        appliedDate: '2024-01-10',
        deadline: '2024-02-01'
      },
      {
        id: 3,
        scholarshipName: 'Student-Athlete Grant',
        institution: 'Community College',
        amount: '$10,000',
        status: 'rejected',
        appliedDate: '2024-01-05',
        deadline: '2024-01-25'
      }
    ]

    const mockPerformanceData = [
      {
        id: 1,
        date: '2024-01-20',
        type: 'Game Performance',
        sport: 'Basketball',
        metrics: {
          points: 28,
          rebounds: 12,
          assists: 8,
          steals: 3
        },
        notes: 'Season high performance'
      },
      {
        id: 2,
        date: '2024-01-18',
        type: 'Training Session',
        sport: 'Basketball',
        metrics: {
          '3-point accuracy': '75%',
          'Free throw accuracy': '90%',
          'Training hours': 3
        },
        notes: 'Excellent shooting practice'
      }
    ]

    setApplications(mockApplications)
    setPerformanceData(mockPerformanceData)
    setLoading(false)
  }, [])

  if (!isStudent) {
    return <Navigate to="/login" replace />
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />
      case 'rejected': return <XCircle className="h-4 w-4" />
      case 'pending': return <Clock className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl mr-4">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text mb-2">Student Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user?.name || 'Athlete'}!</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card card-hover">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white">
                <FileText className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
              </div>
            </div>
          </div>

          <div className="card card-hover">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl text-white">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-gray-900">
                  {applications.filter(app => app.status === 'approved').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card card-hover">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl text-white">
                <Clock className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {applications.filter(app => app.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card card-hover">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Performance Records</p>
                <p className="text-2xl font-bold text-gray-900">{performanceData.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 glass-effect rounded-xl p-1 mb-6">
          {[
            { key: 'overview', label: 'Overview', icon: <User className="h-4 w-4" /> },
            { key: 'applications', label: 'Applications', icon: <FileText className="h-4 w-4" /> },
            { key: 'performance', label: 'Performance', icon: <TrendingUp className="h-4 w-4" /> },
            { key: 'profile', label: 'Profile', icon: <Edit className="h-4 w-4" /> }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-2 flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="card">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <>
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold gradient-text">Recent Activity</h2>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Applications */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Applications</h3>
                      <div className="space-y-3">
                        {applications.slice(0, 3).map(app => (
                          <div key={app.id} className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-200">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-gray-900">{app.scholarshipName}</p>
                                <p className="text-sm text-gray-500">{app.institution}</p>
                              </div>
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(app.status)}`}>
                                {app.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Performance */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Performance</h3>
                      <div className="space-y-3">
                        {performanceData.slice(0, 3).map(perf => (
                          <div key={perf.id} className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-200">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium text-gray-900">{perf.type}</p>
                              <p className="text-sm text-gray-500">{perf.date}</p>
                            </div>
                            <p className="text-sm text-gray-600">{perf.notes}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Applications Tab */}
              {activeTab === 'applications' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold gradient-text">My Applications</h2>
                    <button className="btn-primary flex items-center">
                      <Plus className="h-4 w-4 mr-2" />
                      New Application
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Scholarship</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Institution</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applied</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {applications.map(app => (
                          <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{app.scholarshipName}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {app.institution}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {app.amount}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(app.status)}`}>
                                {getStatusIcon(app.status)}
                                <span className="ml-1">{app.status}</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(app.appliedDate).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button className="text-blue-600 hover:text-blue-900 mr-3 transition-colors">
                                View
                              </button>
                              <button className="text-gray-600 hover:text-gray-900 transition-colors">
                                <Download className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Performance Tab */}
              {activeTab === 'performance' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold gradient-text">Performance Data</h2>
                    <button className="btn-primary flex items-center">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Data
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {performanceData.map(perf => (
                      <div key={perf.id} className="card card-hover">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white mr-3">
                              <Trophy className="h-5 w-5" />
                            </div>
                            <span className="font-medium text-gray-900">{perf.type}</span>
                          </div>
                          <span className="text-sm text-gray-500">{perf.date}</span>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          {Object.entries(perf.metrics).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-gray-600">{key}:</span>
                              <span className="font-medium text-gray-900">{value}</span>
                            </div>
                          ))}
                        </div>
                        
                        <p className="text-sm text-gray-600 italic">{perf.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold gradient-text">My Profile</h2>
                    <button 
                      onClick={() => setIsEditing(!isEditing)}
                      className="btn-outline flex items-center"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      {isEditing ? 'Cancel' : 'Edit Profile'}
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Personal Information */}
                    <div className="card">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <User className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-gray-500">Name</p>
                            <p className="font-medium text-gray-900">{user?.name || 'John Doe'}</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Mail className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-medium text-gray-900">{user?.email || 'john.doe@email.com'}</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-gray-500">Phone</p>
                            <p className="font-medium text-gray-900">+1 (555) 123-4567</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-gray-500">Location</p>
                            <p className="font-medium text-gray-900">New York, NY</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sports Information */}
                    <div className="card">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Sports Information</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <Trophy className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-gray-500">Primary Sport</p>
                            <p className="font-medium text-gray-900">Basketball</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Award className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-gray-500">Experience</p>
                            <p className="font-medium text-gray-900">8 years</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-gray-500">Achievements</p>
                            <p className="font-medium text-gray-900">State Champion, MVP</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
