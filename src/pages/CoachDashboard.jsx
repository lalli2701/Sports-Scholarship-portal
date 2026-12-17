import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'
import { 
  Users, 
  Trophy, 
  TrendingUp, 
  Calendar, 
  MessageSquare, 
  FileText, 
  Edit, 
  Plus,
  Zap,
  Target,
  Award,
  Clock,
  Star,
  MapPin,
  Phone,
  Mail
} from 'lucide-react'
import { sendCoachSms } from '../api/sms'

const CoachDashboard = () => {
  const { user, isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [athletes, setAthletes] = useState([])
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [smsModalOpen, setSmsModalOpen] = useState(false)
  const [smsTo, setSmsTo] = useState('')
  const [smsMessage, setSmsMessage] = useState('')
  const [smsSending, setSmsSending] = useState(false)

  // Mock data for demonstration
  useEffect(() => {
    const mockAthletes = [
      {
        id: 1,
        name: 'Sarah Johnson',
        email: 'sarah.johnson@email.com',
        sport: 'Basketball',
        position: 'Point Guard',
        grade: 'Senior',
        performance: 4.8,
        status: 'Active',
        lastPractice: '2024-01-20',
        achievements: ['State Champion', 'Team MVP'],
        phone: '+1 (555) 123-4567'
      },
      {
        id: 2,
        name: 'Michael Chen',
        email: 'michael.chen@email.com',
        sport: 'Basketball',
        position: 'Center',
        grade: 'Junior',
        performance: 4.6,
        status: 'Active',
        lastPractice: '2024-01-19',
        achievements: ['Regional MVP', 'Defensive Player of the Year'],
        phone: '+1 (555) 234-5678'
      },
      {
        id: 3,
        name: 'Emma Rodriguez',
        email: 'emma.rodriguez@email.com',
        sport: 'Basketball',
        position: 'Shooting Guard',
        grade: 'Senior',
        performance: 4.7,
        status: 'Injured',
        lastPractice: '2024-01-15',
        achievements: ['All-State Team', 'Academic Excellence'],
        phone: '+1 (555) 345-6789'
      }
    ]

    const mockTeams = [
      {
        id: 1,
        name: 'Varsity Basketball',
        sport: 'Basketball',
        season: '2023-2024',
        record: '15-3',
        nextGame: '2024-02-01',
        players: 12,
        status: 'Active'
      },
      {
        id: 2,
        name: 'JV Basketball',
        sport: 'Basketball',
        season: '2023-2024',
        record: '8-7',
        nextGame: '2024-01-28',
        players: 10,
        status: 'Active'
      }
    ]

    setAthletes(mockAthletes)
    setTeams(mockTeams)
    setLoading(false)
  }, [])

  if (!isAuthenticated || user?.role !== 'coach') {
    return <Navigate to="/login-selection" replace />
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100'
      case 'Injured': return 'text-red-600 bg-red-100'
      case 'Inactive': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <>
      <div className="min-h-screen section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl mr-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text mb-2">Coach Dashboard</h1>
                <p className="text-gray-600">Welcome back, {user?.name || 'Coach'}!</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card card-hover">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white">
                  <Users className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Athletes</p>
                  <p className="text-2xl font-bold text-gray-900">{athletes.length}</p>
                </div>
              </div>
            </div>

            <div className="card card-hover">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl text-white">
                  <Trophy className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Teams</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {teams.filter(team => team.status === 'Active').length}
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
                  <p className="text-sm font-medium text-gray-600">Avg Performance</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {(athletes.reduce((acc, athlete) => acc + athlete.performance, 0) / athletes.length).toFixed(1)}
                  </p>
                </div>
              </div>
            </div>

            <div className="card card-hover">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl text-white">
                  <Calendar className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Next Game</p>
                  <p className="text-2xl font-bold text-gray-900">2 days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 glass-effect rounded-xl p-1 mb-6">
            {[
              { key: 'overview', label: 'Overview', icon: <Users className="h-4 w-4" /> },
              { key: 'athletes', label: 'Athletes', icon: <Target className="h-4 w-4" /> },
              { key: 'teams', label: 'Teams', icon: <Trophy className="h-4 w-4" /> },
              { key: 'schedule', label: 'Schedule', icon: <Calendar className="h-4 w-4" /> }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center space-x-2 flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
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
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
              </div>
            ) : (
              <>
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold gradient-text">Recent Activity</h2>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Recent Athletes */}
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Athletes</h3>
                        <div className="space-y-3">
                          {athletes.slice(0, 3).map(athlete => (
                            <div key={athlete.id} className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-200">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-gray-900">{athlete.name}</p>
                                  <p className="text-sm text-gray-500">{athlete.position} • {athlete.grade}</p>
                                </div>
                                <div className="text-right">
                                  <div className="flex items-center">
                                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                                    <span className="text-sm font-medium">{athlete.performance}</span>
                                  </div>
                                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(athlete.status)}`}>
                                    {athlete.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Upcoming Games */}
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Upcoming Games</h3>
                        <div className="space-y-3">
                          {teams.slice(0, 3).map(team => (
                            <div key={team.id} className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-200">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-gray-900">{team.name}</p>
                                  <p className="text-sm text-gray-500">Record: {team.record}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-medium text-gray-900">Next Game</p>
                                  <p className="text-sm text-gray-500">{team.nextGame}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Athletes Tab */}
                {activeTab === 'athletes' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-semibold gradient-text">My Athletes</h2>
                      <button className="btn-primary flex items-center">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Athlete
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {athletes.map(athlete => (
                        <div key={athlete.id} className="card card-hover">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center">
                              <div className="p-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg text-white mr-3">
                                <Users className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900">{athlete.name}</h3>
                                <p className="text-sm text-gray-500">{athlete.position}</p>
                              </div>
                            </div>
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(athlete.status)}`}>
                              {athlete.status}
                            </span>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Grade:</span>
                              <span className="font-medium">{athlete.grade}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Performance:</span>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                                <span className="font-medium">{athlete.performance}</span>
                              </div>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Last Practice:</span>
                              <span className="font-medium">{athlete.lastPractice}</span>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2">
                            <button 
                              className="flex-1 btn-outline text-sm py-2"
                              onClick={() => {
                                setSmsTo(athlete.phone || '')
                                setSmsMessage('')
                                setSmsModalOpen(true)
                              }}
                            >
                              <MessageSquare className="h-4 w-4 mr-1" />
                              Message
                            </button>
                            <button className="flex-1 btn-outline text-sm py-2">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Teams Tab */}
                {activeTab === 'teams' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-semibold gradient-text">My Teams</h2>
                      <button className="btn-primary flex items-center">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Team
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {teams.map(team => (
                        <div key={team.id} className="card card-hover">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center">
                              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl text-white mr-4">
                                <Trophy className="h-6 w-6" />
                              </div>
                              <div>
                                <h3 className="text-xl font-semibold text-gray-900">{team.name}</h3>
                                <p className="text-gray-500">{team.sport} • {team.season}</p>
                              </div>
                            </div>
                            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(team.status)}`}>
                              {team.status}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-2xl font-bold text-gray-900">{team.record}</p>
                              <p className="text-sm text-gray-500">Record</p>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-2xl font-bold text-gray-900">{team.players}</p>
                              <p className="text-sm text-gray-500">Players</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center text-sm text-gray-500">
                              <Calendar className="h-4 w-4 mr-1" />
                              Next Game: {team.nextGame}
                            </div>
                          </div>
                          
                          <div className="flex space-x-2">
                            <button className="flex-1 btn-outline">
                              <Users className="h-4 w-4 mr-2" />
                              Manage Roster
                            </button>
                            <button className="flex-1 btn-outline">
                              <Calendar className="h-4 w-4 mr-2" />
                              Schedule
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Schedule Tab */}
                {activeTab === 'schedule' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold gradient-text">Team Schedule</h2>
                    
                    <div className="glass-effect rounded-xl p-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                          <div>
                            <h3 className="font-semibold text-gray-900">Varsity vs. Central High</h3>
                            <p className="text-sm text-gray-500">Home Game • Basketball</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900">Feb 1, 2024</p>
                            <p className="text-sm text-gray-500">7:00 PM</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                          <div>
                            <h3 className="font-semibold text-gray-900">JV vs. East High</h3>
                            <p className="text-sm text-gray-500">Away Game • Basketball</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900">Jan 28, 2024</p>
                            <p className="text-sm text-gray-500">5:30 PM</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                          <div>
                            <h3 className="font-semibold text-gray-900">Practice Session</h3>
                            <p className="text-sm text-gray-500">Team Practice • All Teams</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900">Jan 25, 2024</p>
                            <p className="text-sm text-gray-500">3:00 PM</p>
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
        {smsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Send SMS</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">To (E.164 format)</label>
                  <input 
                    className="input-field w-full" 
                    value={smsTo} 
                    onChange={(e) => setSmsTo(e.target.value)} 
                    placeholder="+91XXXXXXXXXX" 
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Message</label>
                  <textarea 
                    className="input-field w-full" 
                    rows={4}
                    value={smsMessage}
                    onChange={(e) => setSmsMessage(e.target.value)}
                    placeholder="Type your message..."
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-end space-x-2">
                <button className="btn-outline" onClick={() => setSmsModalOpen(false)}>Cancel</button>
                <button 
                  className="btn-primary"
                  disabled={smsSending || !smsTo || !smsMessage}
                  onClick={async () => {
                    try {
                      setSmsSending(true)
                      await sendCoachSms(smsTo, smsMessage)
                      alert('SMS sent')
                      setSmsModalOpen(false)
                    } catch (e) {
                      alert(e.message)
                    } finally {
                      setSmsSending(false)
                    }
                  }}
                >
                  {smsSending ? 'Sending...' : 'Send'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default CoachDashboard
