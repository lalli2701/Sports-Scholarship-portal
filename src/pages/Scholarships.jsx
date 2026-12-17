import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  IndianRupee, 
  Calendar, 
  MapPin, 
  Trophy, 
  Users,
  Star,
  ArrowRight,
  Bookmark,
  Share2,
  Zap
} from 'lucide-react'

const Scholarships = () => {
  const [scholarships, setScholarships] = useState([])
  const [filteredScholarships, setFilteredScholarships] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSport, setFilterSport] = useState('all')
  const [filterAmount, setFilterAmount] = useState('all')
  const [loading, setLoading] = useState(true)
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [selectedScholarship, setSelectedScholarship] = useState(null)

  // Mock data for demonstration
  useEffect(() => {
    const mockScholarships = [
      {
        id: 1,
        name: 'Basketball Excellence Scholarship',
        institution: 'State University',
        amount: 45000,
        sport: 'Basketball',
        deadline: '2025-02-15',
        location: 'California',
        description: 'Full scholarship for outstanding basketball players with academic excellence.',
        requirements: [
          'Minimum GPA: 3.5',
          'High school basketball experience',
          'Academic transcripts',
          'Coach recommendation',
          'Personal statement'
        ],
        benefits: [
          'Full tuition coverage',
          'Room and board',
          'Athletic training facilities',
          'Academic support',
          'Career development'
        ],
        rating: 4.8,
        applicants: 45,
        featured: false
      },
      {
        id: 2,
        name: 'Swimming Champions Grant',
        institution: 'Aquatic Sports College',
        amount: 35000,
        sport: 'Swimming',
        deadline: '2025-03-01',
        location: 'Florida',
        description: 'Comprehensive scholarship for competitive swimmers with national-level achievements.',
        requirements: [
          'National swimming records',
          'Minimum GPA: 3.0',
          'Competition history',
          'Physical fitness assessment',
          'Interview'
        ],
        benefits: [
          'Tuition assistance',
          'Training facilities access',
          'Competition travel support',
          'Nutrition guidance',
          'Sports psychology support'
        ],
        rating: 4.6,
        applicants: 32,
        featured: false
      },
      {
        id: 3,
        name: 'Soccer Talent Award',
        institution: 'International Sports Academy',
        amount: 30000,
        sport: 'Soccer',
        deadline: '2025-02-28',
        location: 'Texas',
        description: 'Merit-based scholarship for exceptional soccer players with leadership qualities.',
        requirements: [
          'Team captain experience',
          'Minimum GPA: 3.2',
          'Soccer achievements',
          'Leadership activities',
          'Community service'
        ],
        benefits: [
          'Partial tuition coverage',
          'Soccer equipment',
          'International exposure',
          'Leadership training',
          'Networking opportunities'
        ],
        rating: 4.7,
        applicants: 28,
        featured: false
      },
      {
        id: 4,
        name: 'Tennis Prodigy Scholarship',
        institution: 'Elite Tennis Institute',
        amount: 50000,
        sport: 'Tennis',
        deadline: '2025-01-31',
        location: 'New York',
        description: 'Premium scholarship for tennis players with professional potential.',
        requirements: [
          'USTA ranking',
          'Tournament wins',
          'Minimum GPA: 3.8',
          'Professional coach recommendation',
          'Physical assessment'
        ],
        benefits: [
          'Full scholarship',
          'Professional coaching',
          'Tournament entry fees',
          'Equipment sponsorship',
          'International training'
        ],
        rating: 4.9,
        applicants: 15,
        featured: false
      },
      {
        id: 5,
        name: 'Track & Field Achievement Grant',
        institution: 'Olympic Training Center',
        amount: 20000,
        sport: 'Track & Field',
        deadline: '2025-03-15',
        location: 'Colorado',
        description: 'Performance-based scholarship for track and field athletes.',
        requirements: [
          'State/National records',
          'Minimum GPA: 3.0',
          'Performance metrics',
          'Coach evaluation',
          'Medical clearance'
        ],
        benefits: [
          'Training facility access',
          'Performance monitoring',
          'Nutrition support',
          'Competition travel',
          'Academic tutoring'
        ],
        rating: 4.5,
        applicants: 38,
        featured: false
      },
      {
        id: 6,
        name: 'Khelo India Scholarship',
        institution: 'Sports Authority of India',
        amount: 45000,
        sport: 'Multi-Sport',
        deadline: '2025-03-15',
        location: 'New Delhi, India',
        description: 'Government scholarship for talented athletes across various sports disciplines in India.',
        requirements: [
          'Indian citizenship',
          'Age: 10-25 years',
          'State/National level participation',
          'Medical fitness certificate',
          'Academic records'
        ],
        benefits: [
          'Monthly stipend',
          'Training expenses',
          'Competition support',
          'Equipment allowance',
          'Coaching fees'
        ],
        rating: 4.7,
        applicants: 156,
        featured: true
      },
      {
        id: 7,
        name: 'BCCI Cricket Scholarship',
        institution: 'Board of Control for Cricket in India',
        amount: 40000,
        sport: 'Cricket',
        deadline: '2025-02-20',
        location: 'Mumbai, India',
        description: 'Comprehensive cricket development scholarship for promising young cricketers.',
        requirements: [
          'State/District cricket participation',
          'Minimum GPA: 3.0',
          'Physical fitness test',
          'Team player evaluation',
          'Academic transcripts'
        ],
        benefits: [
          'Tuition assistance',
          'Cricket coaching camps',
          'Strength & conditioning',
          'Academic support',
          'Career guidance'
        ],
        rating: 4.4,
        applicants: 25,
        featured: false
      }
    ]

    setScholarships(mockScholarships)
    setFilteredScholarships(mockScholarships)
    setLoading(false)
  }, [])

  // Filter scholarships based on search and filters
  useEffect(() => {
    let filtered = scholarships

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(scholarship =>
        scholarship.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scholarship.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scholarship.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sport filter
    if (filterSport !== 'all') {
      filtered = filtered.filter(scholarship => scholarship.sport === filterSport)
    }

    // Amount filter
    if (filterAmount !== 'all') {
      switch (filterAmount) {
        case 'low':
          filtered = filtered.filter(scholarship => scholarship.amount < 15000)
          break
        case 'medium':
          filtered = filtered.filter(scholarship => scholarship.amount >= 15000 && scholarship.amount < 25000)
          break
        case 'high':
          filtered = filtered.filter(scholarship => scholarship.amount >= 25000 && scholarship.amount <= 50000)
          break
        default:
          break
      }
    }

    setFilteredScholarships(filtered)
  }, [scholarships, searchTerm, filterSport, filterAmount])

  const sports = [...new Set(scholarships.map(s => s.sport))]

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="min-h-screen section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full float-animation">
              <Trophy className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Available Scholarships
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover and apply for sports scholarships that match your athletic and academic achievements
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
                  placeholder="Search scholarships..."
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
                value={filterAmount}
                onChange={(e) => setFilterAmount(e.target.value)}
                className="input-field"
              >
                <option value="all">All Amounts (INR)</option>
                <option value="low">Under ₹15,000</option>
                <option value="medium">₹15,000 - ₹25,000</option>
                <option value="high">Over ₹25,000 (up to ₹50,000)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredScholarships.length} of {scholarships.length} scholarships
          </p>
        </div>

        {/* Scholarships Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredScholarships.map((scholarship) => (
              <div key={scholarship.id} className={`group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 ${scholarship.featured ? 'ring-2 ring-blue-500' : ''}`}>
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative glass-effect p-6">
                  {scholarship.featured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Featured
                    </div>
                  )}
                  
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {scholarship.name}
                      </h3>
                      <p className="text-gray-600 mb-2">{scholarship.institution}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {scholarship.location}
                        </div>
                        <div className="flex items-center">
                          <Trophy className="h-4 w-4 mr-1" />
                          {scholarship.sport}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text mb-1">
                        {formatAmount(scholarship.amount)}
                      </div>
                      <div className="flex items-center justify-end mb-2">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span className="text-sm text-gray-600">{scholarship.rating}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="h-4 w-4 mr-1" />
                        {scholarship.applicants} applicants
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">{scholarship.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>
                        {getDaysUntilDeadline(scholarship.deadline) > 0 
                          ? `${getDaysUntilDeadline(scholarship.deadline)} days left`
                          : 'Deadline passed'
                        }
                      </span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <Bookmark className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Link
                      to={`/scholarships/${scholarship.id}`}
                      state={scholarship}
                      className="btn-primary flex-1 flex items-center justify-center"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                    <button 
                      onClick={() => {
                        setSelectedScholarship(scholarship)
                        setShowApplicationForm(true)
                      }}
                      className="btn-outline flex items-center"
                    >
                      <IndianRupee className="h-4 w-4 mr-2" />
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredScholarships.length === 0 && !loading && (
          <div className="text-center py-12">
            <Trophy className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No scholarships found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
          </div>
        )}
      </div>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold gradient-text">
                  Apply for {selectedScholarship?.name}
                </h2>
                <button 
                  onClick={() => setShowApplicationForm(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <form className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="+91 9876543210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth *
                    </label>
                    <input 
                      type="date" 
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Academic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Academic Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Grade/Class *
                      </label>
                      <select 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Grade</option>
                        <option value="9">Grade 9</option>
                        <option value="10">Grade 10</option>
                        <option value="11">Grade 11</option>
                        <option value="12">Grade 12</option>
                        <option value="undergraduate">Undergraduate</option>
                        <option value="graduate">Graduate</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current GPA/Percentage *
                      </label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., 3.8 GPA or 85%"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      School/Institution Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your school/institution name"
                    />
                  </div>
                </div>

                {/* Sports Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Sports Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Primary Sport *
                      </label>
                      <input 
                        type="text" 
                        required
                        value={selectedScholarship?.sport || ''}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., Basketball, Cricket, Swimming"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Years of Experience *
                      </label>
                      <select 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Experience</option>
                        <option value="1-2">1-2 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="6-10">6-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Achievements & Awards
                    </label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="List your sports achievements, awards, and recognitions..."
                    ></textarea>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Additional Information</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Why do you deserve this scholarship?
                    </label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Tell us about your goals, passion for sports, and how this scholarship will help you..."
                    ></textarea>
                  </div>
                </div>

                {/* File Uploads */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Required Documents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Academic Transcripts *
                      </label>
                      <input 
                        type="file" 
                        accept=".pdf,.jpg,.jpeg,.png"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sports Certificates *
                      </label>
                      <input 
                        type="file" 
                        accept=".pdf,.jpg,.jpeg,.png"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Coach Recommendation Letter
                    </label>
                    <input 
                      type="file" 
                      accept=".pdf,.doc,.docx"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-3">
                  <input 
                    type="checkbox" 
                    required
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="text-sm text-gray-700">
                    I agree to the <a href="#" className="text-blue-600 hover:underline">terms and conditions</a> and confirm that all information provided is accurate and complete.
                  </label>
                </div>

                {/* Submit Buttons */}
                <div className="flex space-x-4 pt-6">
                  <button 
                    type="button"
                    onClick={() => setShowApplicationForm(false)}
                    className="flex-1 btn-outline"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 btn-primary"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Scholarships
