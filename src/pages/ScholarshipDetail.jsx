import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { IndianRupee, Calendar, MapPin, Trophy, Users, Star, ArrowLeft } from 'lucide-react'

const ScholarshipDetail = () => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const scholarship = state

  const formatAmount = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  // Map the scholarship to one or more known official portals
  const getOfficialLinks = (s) => {
    if (!s) return []
    const links = []

    // India-wide portals
    links.push({ label: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in/' })

    // Sport or institution-specific
    const name = `${s.name} ${s.institution} ${s.sport}`.toLowerCase()
    if (name.includes('khelo india') || name.includes('sports authority of india')) {
      links.push({ label: 'Khelo India (SAI) Portal', url: 'https://nsrs.kheloindia.gov.in/' })
      links.push({ label: 'SAI Official Site', url: 'https://sportsauthorityofindia.nic.in/' })
    }
    if (name.includes('bcci') || name.includes('cricket')) {
      links.push({ label: 'BCCI Official', url: 'https://www.bcci.tv/' })
    }
    if (name.includes('tennis')) {
      links.push({ label: 'AITA (Tennis) India', url: 'https://www.aitatennis.com/' })
    }
    if (name.includes('swim')) {
      links.push({ label: 'Swimming Federation of India', url: 'https://www.swimming.org.in/' })
    }
    if (name.includes('athletics') || name.includes('track')) {
      links.push({ label: 'Athletics Federation of India', url: 'https://indianathletics.in/' })
    }
    if (name.includes('soccer') || name.includes('football')) {
      links.push({ label: 'All India Football Federation', url: 'https://www.the-aiff.com/' })
    }

    // Deduplicate by URL
    const seen = new Set()
    return links.filter(l => (seen.has(l.url) ? false : (seen.add(l.url), true)))
  }

  if (!scholarship) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button onClick={() => navigate(-1)} className="btn-outline mb-6 inline-flex items-center">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </button>
        <div className="glass-effect p-8 rounded-2xl text-center">
          <h2 className="text-2xl font-semibold mb-2">Scholarship not found</h2>
          <p className="text-gray-600">Please go back and select a scholarship again.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen section-gradient">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button onClick={() => navigate(-1)} className="btn-outline mb-6 inline-flex items-center">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </button>

        <div className="glass-effect rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div>
                <h1 className="text-3xl font-bold gradient-text mb-2">{scholarship.name}</h1>
                <p className="text-gray-700 mb-3">{scholarship.institution}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="inline-flex items-center"><MapPin className="h-4 w-4 mr-1" /> {scholarship.location}</span>
                  <span className="inline-flex items-center"><Trophy className="h-4 w-4 mr-1" /> {scholarship.sport}</span>
                  <span className="inline-flex items-center"><Users className="h-4 w-4 mr-1" /> {scholarship.applicants} applicants</span>
                  <span className="inline-flex items-center"><Star className="h-4 w-4 text-yellow-400 fill-current mr-1" /> {scholarship.rating}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold gradient-text">{formatAmount(scholarship.amount)}</div>
                <div className="mt-2 inline-flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-1" />
                  {getDaysUntilDeadline(scholarship.deadline) > 0 
                    ? `${getDaysUntilDeadline(scholarship.deadline)} days left`
                    : 'Deadline passed'}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2">About this scholarship</h2>
              <p className="text-gray-700 leading-relaxed">{scholarship.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="text-lg font-semibold mb-2">Requirements</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {scholarship.requirements?.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Benefits</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {scholarship.benefits?.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Official portals */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold mb-3">Official portals</h3>
              <p className="text-gray-700 mb-4">Use the links below to verify eligibility, deadlines, and application instructions on the official websites.</p>
              <div className="flex flex-wrap gap-3">
                {getOfficialLinks(scholarship).map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Guidance */}
            <div className="mt-8 glass-effect p-4 rounded-xl">
              <h4 className="font-semibold mb-2">How to apply effectively</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Prepare transcripts, sports certificates, and ID proofs as clear PDFs.</li>
                <li>Get a recent coach recommendation highlighting your latest achievements.</li>
                <li>Double-check eligibility criteria on the official portal before submission.</li>
                <li>Apply at least a week before the deadline to avoid last-minute issues.</li>
              </ul>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                className="btn-primary inline-flex items-center"
                onClick={() => navigate('/scholarships')}
              >
                <IndianRupee className="h-4 w-4 mr-2" /> Apply Now
              </button>
              <button
                className="btn-outline"
                onClick={() => navigate('/scholarships')}
              >
                Back to all scholarships
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScholarshipDetail
