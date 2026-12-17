import React, { useState, useEffect } from 'react'
import { 
  Calendar, 
  MapPin, 
  Users, 
  Trophy, 
  Search, 
  Filter, 
  Clock, 
  Zap,
  Target,
  Award,
  TrendingUp
} from 'lucide-react'

const Events = () => {
  const [events, setEvents] = useState([])
  const [filteredEvents, setFilteredEvents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSport, setFilterSport] = useState('all')
  const [filterDistance, setFilterDistance] = useState('all')
  const [loading, setLoading] = useState(true)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  // Format amount to INR. Accepts number or string like "$10,000 Cash Prize".
  const formatINR = (value) => {
    if (value == null) return '₹0'
    // If value is a number, format directly
    if (typeof value === 'number' && !isNaN(value)) {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
    }
    // If it's a string, extract the first numeric chunk
    if (typeof value === 'string') {
      // Remove commas, keep digits
      const match = value.replace(/,/g, '').match(/\d+(?:\.\d+)?/)
      if (match) {
        const num = parseFloat(match[0])
        if (!isNaN(num)) {
          return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num)
        }
      }
      // If no number found, return original string
      return value
    }
    return String(value)
  }

  // Mock data for demonstration
  useEffect(() => {
    const mockEvents = [
      {
        id: 1,
        name: 'Basketball Championship Tournament',
        sport: 'Basketball',
        date: '2024-02-15',
        time: '14:00',
        location: 'Sports Complex Arena',
        address: '123 Athletic Drive, Sports City',
        distance: '2.5 km',
        participants: 24,
        maxParticipants: 32,
        prize: '$5,000',
        difficulty: 'Advanced',
        description: 'Annual basketball championship featuring top teams from the region. Open to all skill levels with separate divisions.',
        organizer: 'City Sports Association',
        contact: '+1 (555) 123-4567',
        requirements: ['Age 16+', 'Team registration', 'Medical clearance'],
        features: ['Professional referees', 'Live streaming', 'Awards ceremony', 'Food & refreshments'],
        rating: 4.8,
        featured: true
      },
      {
        id: 2,
        name: 'Swimming Meet & Competition',
        sport: 'Swimming',
        date: '2024-02-20',
        time: '09:00',
        location: 'Aquatic Center',
        address: '456 Pool Street, Watertown',
        distance: '5.1 km',
        participants: 45,
        maxParticipants: 60,
        prize: '$3,000',
        difficulty: 'Intermediate',
        description: 'Regional swimming competition with multiple categories. Perfect for swimmers looking to improve their times.',
        organizer: 'Aquatic Sports Club',
        contact: '+1 (555) 234-5678',
        requirements: ['Swimming certification', 'Age 12+', 'Registration fee'],
        features: ['Olympic-size pool', 'Professional timing', 'Medals for winners', 'Coaching sessions'],
        rating: 4.6,
        featured: false
      },
      {
        id: 3,
        name: 'Soccer Youth League',
        sport: 'Soccer',
        date: '2024-02-18',
        time: '16:00',
        location: 'Community Soccer Fields',
        address: '789 Field Road, Green Valley',
        distance: '1.8 km',
        participants: 18,
        maxParticipants: 24,
        prize: '$2,000',
        difficulty: 'Beginner',
        description: 'Youth soccer league for players aged 14-18. Great opportunity for skill development and team building.',
        organizer: 'Youth Sports Foundation',
        contact: '+1 (555) 345-6789',
        requirements: ['Age 14-18', 'Team formation', 'Basic equipment'],
        features: ['Professional coaching', 'Uniforms provided', 'Weekly matches', 'Skill workshops'],
        rating: 4.7,
        featured: true
      },
      {
        id: 4,
        name: 'Tennis Open Tournament',
        sport: 'Tennis',
        date: '2024-02-25',
        time: '10:00',
        location: 'Tennis Club Courts',
        address: '321 Court Avenue, Tennis Town',
        distance: '8.3 km',
        participants: 32,
        maxParticipants: 48,
        prize: '$4,500',
        difficulty: 'Advanced',
        description: 'Open tennis tournament with singles and doubles categories. Professional ranking points available.',
        organizer: 'Tennis Association',
        contact: '+1 (555) 456-7890',
        requirements: ['USTA membership', 'Age 16+', 'Tournament experience'],
        features: ['Professional courts', 'Line judges', 'Live scoring', 'Prize ceremony'],
        rating: 4.9,
        featured: true
      },
      {
        id: 5,
        name: 'Track & Field Meet',
        sport: 'Track & Field',
        date: '2024-02-22',
        time: '08:00',
        location: 'University Stadium',
        address: '654 Track Boulevard, University City',
        distance: '6.7 km',
        participants: 67,
        maxParticipants: 100,
        prize: '$3,500',
        difficulty: 'All Levels',
        description: 'Comprehensive track and field meet with multiple events. Open to athletes of all skill levels.',
        organizer: 'University Athletics',
        contact: '+1 (555) 567-8901',
        requirements: ['Age 12+', 'Event registration', 'Safety briefing'],
        features: ['Professional timing', 'Medical support', 'Multiple events', 'Awards'],
        rating: 4.5,
        featured: false
      },
      {
        id: 6,
        name: 'Volleyball Beach Tournament',
        sport: 'Volleyball',
        date: '2024-02-28',
        time: '11:00',
        location: 'Beach Sports Complex',
        address: '987 Beach Road, Coastal City',
        distance: '12.5 km',
        participants: 28,
        maxParticipants: 36,
        prize: '$2,800',
        difficulty: 'Intermediate',
        description: 'Beach volleyball tournament with stunning ocean views. Perfect for summer sports enthusiasts.',
        organizer: 'Beach Sports Club',
        contact: '+1 (555) 678-9012',
        requirements: ['Age 18+', 'Team of 2', 'Beach experience'],
        features: ['Beach courts', 'Ocean view', 'Food vendors', 'Music entertainment'],
        rating: 4.4,
        featured: false
      }
    ]

    setEvents(mockEvents)
    setFilteredEvents(mockEvents)
    setLoading(false)
  }, [])

  // Filter events based on search and filters
  useEffect(() => {
    let filtered = events

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sport filter
    if (filterSport !== 'all') {
      filtered = filtered.filter(event => event.sport === filterSport)
    }

    // Distance filter
    if (filterDistance !== 'all') {
      switch (filterDistance) {
        case 'near':
          filtered = filtered.filter(event => parseFloat(event.distance) <= 5)
          break
        case 'medium':
          filtered = filtered.filter(event => parseFloat(event.distance) > 5 && parseFloat(event.distance) <= 10)
          break
        case 'far':
          filtered = filtered.filter(event => parseFloat(event.distance) > 10)
          break
        default:
          break
      }
    }

    setFilteredEvents(filtered)
  }, [events, searchTerm, filterSport, filterDistance])

  const sports = [...new Set(events.map(e => e.sport))]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-100'
      case 'Intermediate': return 'text-yellow-600 bg-yellow-100'
      case 'Advanced': return 'text-red-600 bg-red-100'
      case 'All Levels': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getDaysUntilEvent = (date) => {
    const today = new Date()
    const eventDate = new Date(date)
    const diffTime = eventDate - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full float-animation">
              <Zap className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Nearby Sports Events
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover exciting sports events in your area and showcase your athletic talents
          </p>
        </div>

        {/* Filters */}
        <div className="glass-effect rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
            
            <div>
              <select
                value={filterSport}
                onChange={(e) => setFilterSport(e.target.value)}
                className="input-field"
              >
                <option value="all">All Sports</option>
                {sports.map(sport => (
                  <option key={sport} value={sport}>{sport}</option>
                ))}
              </select>
            </div>
            
            <div>
              <select
                value={filterDistance}
                onChange={(e) => setFilterDistance(e.target.value)}
                className="input-field"
              >
                <option value="all">All Distances</option>
                <option value="near">Under 5 km</option>
                <option value="medium">5-10 km</option>
                <option value="far">Over 10 km</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredEvents.length} of {events.length} events
          </p>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredEvents.map((event) => (
              <div key={event.id} className={`group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105`}>
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative glass-effect p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {event.name}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {event.location}
                        </div>
                        <div className="flex items-center">
                          <Target className="h-4 w-4 mr-1" />
                          {event.sport}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold gradient-text mb-1">
                        {formatINR(event.prize)}
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(event.difficulty)}`}>
                        {event.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-2" />
                      <div>
                        <div className="font-medium">{formatDate(event.date)}</div>
                        <div>{event.time}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-2" />
                      <div>
                        <div className="font-medium">{event.participants}/{event.maxParticipants}</div>
                        <div>participants</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{event.distance}</span>
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      {getDaysUntilEvent(event.date) > 0 
                        ? `${getDaysUntilEvent(event.date)} days left`
                        : 'Event today'
                      }
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        setSelectedEvent(event)
                        setShowRegisterModal(true)
                      }}
                      className="btn-primary flex-1 flex items-center justify-center"
                    >
                      <Trophy className="h-4 w-4 mr-2" />
                      Register Now
                    </button>
                    <button
                      onClick={() => { setSelectedEvent(event); setShowDetailsModal(true) }}
                      className="btn-outline flex items-center"
                    >
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredEvents.length === 0 && !loading && (
          <div className="text-center py-12">
            <Zap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="glass-effect rounded-2xl p-8">
            <h2 className="text-2xl font-bold gradient-text mb-4">
              Want to Organize an Event?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Are you a sports organization or club looking to host an event? 
              Get in touch with us to list your event and reach thousands of athletes.
            </p>
            <button className="btn-primary">
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Event Registration Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-xl w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold gradient-text">Register for {selectedEvent?.name}</h2>
                <button
                  onClick={() => setShowRegisterModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setShowRegisterModal(false)
                  alert('Registration successful! We have recorded your interest for ' + (selectedEvent?.name || 'the event') + '.')
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                    <input type="tel" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                    <select required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="">Select</option>
                      <option value="individual">Individual</option>
                      <option value="team">Team</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Any special requests or details..." />
                </div>
                <div className="flex items-start space-x-3">
                  <input type="checkbox" required className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                  <label className="text-sm text-gray-700">I agree to the event terms and conditions.</label>
                </div>
                <div className="flex space-x-3 pt-2">
                  <button type="button" onClick={() => setShowRegisterModal(false)} className="flex-1 btn-outline">Cancel</button>
                  <button type="submit" className="flex-1 btn-primary">Confirm Registration</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      {showDetailsModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold gradient-text">{selectedEvent.name}</h2>
                <button onClick={() => setShowDetailsModal(false)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="text-gray-700 space-y-2">
                  <div className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> {selectedEvent.location}</div>
                  <div className="flex items-center"><Target className="h-4 w-4 mr-2" /> {selectedEvent.sport}</div>
                  <div className="flex items-center"><Users className="h-4 w-4 mr-2" /> {selectedEvent.participants}/{selectedEvent.maxParticipants} participants</div>
                </div>
                <div className="text-right space-y-2">
                  <div className="flex items-center justify-end text-sm text-gray-600"><Calendar className="h-4 w-4 mr-2" /> {formatDate(selectedEvent.date)} • {selectedEvent.time}</div>
                  <div className="text-lg font-semibold gradient-text">Prize: {formatINR(selectedEvent.prize)}</div>
                  <div><span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(selectedEvent.difficulty)}`}>{selectedEvent.difficulty}</span></div>
                </div>
              </div>

              <p className="text-gray-700 mb-6">{selectedEvent.description}</p>

              {selectedEvent.requirements?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Requirements</h3>
                  <ul className="list-disc pl-6 text-gray-700 space-y-1">
                    {selectedEvent.requirements.map((r, i) => (<li key={i}>{r}</li>))}
                  </ul>
                </div>
              )}

              {selectedEvent.features?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Features</h3>
                  <ul className="list-disc pl-6 text-gray-700 space-y-1">
                    {selectedEvent.features.map((f, i) => (<li key={i}>{f}</li>))}
                  </ul>
                </div>
              )}

              <div className="text-sm text-gray-600 mb-6">
                <div>Organizer: {selectedEvent.organizer}</div>
                <div>Contact: {selectedEvent.contact}</div>
              </div>

              <div className="flex space-x-3">
                <button onClick={() => setShowDetailsModal(false)} className="flex-1 btn-outline">Close</button>
                <button
                  onClick={() => { setShowDetailsModal(false); setShowRegisterModal(true) }}
                  className="flex-1 btn-primary flex items-center justify-center"
                >
                  Register Now <Trophy className="h-4 w-4 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Events
