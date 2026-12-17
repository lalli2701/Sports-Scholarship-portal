import React from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Users, TrendingUp, Shield, ArrowRight, Star, Award, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { user, isAuthenticated, isAdmin, isCoach, isStudent } = useAuth()
  const dashboardLink = isAdmin ? '/admin/dashboard' : isCoach ? '/coach/dashboard' : isStudent ? '/student/dashboard' : '/login-selection'

  const features = [
    {
      icon: <Trophy className="h-8 w-8 text-blue-600" />,
      title: 'Athlete Profiles',
      description: 'Create comprehensive athlete profiles with performance data and achievements.'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-purple-600" />,
      title: 'Performance Tracking',
      description: 'Upload and track your sports performance data with transparent analytics.'
    },
    {
      icon: <Shield className="h-8 w-8 text-indigo-600" />,
      title: 'Secure Applications',
      description: 'Submit scholarship applications securely with real-time status updates.'
    },
    {
      icon: <Users className="h-8 w-8 text-emerald-600" />,
      title: 'Expert Review',
      description: 'Applications reviewed by experienced sports professionals and coaches.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Athletes Supported', icon: <Users className="h-6 w-6" /> },
    { number: '₹2M+', label: 'Scholarships Awarded', icon: <Trophy className="h-6 w-6" /> },
    { number: '50+', label: 'Sports Programs', icon: <TrendingUp className="h-6 w-6" /> },
    { number: '95%', label: 'Success Rate', icon: <Star className="h-6 w-6" /> }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      sport: 'Swimming',
      text: 'The portal made my scholarship application process so much easier. I could track everything in real-time!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      sport: 'Basketball',
      text: 'Professional and transparent. I received my scholarship within weeks of applying.',
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      sport: 'Soccer',
      text: 'The performance tracking feature helped me showcase my progress effectively.',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full float-animation">
                <Zap className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Unlock Your Athletic Potential
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Connect with sports scholarship opportunities through our transparent, 
              athlete-centric portal. Track your progress and get the support you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 inline-flex items-center justify-center hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/scholarships"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 hover:scale-105"
              >
                View Scholarships
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Banner for logged-in users */}
      {isAuthenticated && (
        <section className="py-6 section-gradient">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-600">Welcome back,</p>
                <p className="text-xl font-semibold text-gray-900">{user?.name || 'Athlete'}</p>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <Link to={dashboardLink} className="btn-primary flex-1 md:flex-none text-center">Go to Dashboard</Link>
                <Link to="/scholarships" className="btn-outline flex-1 md:flex-none text-center">Scholarships</Link>
                <Link to="/events" className="btn-outline flex-1 md:flex-none text-center">Events</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="py-16 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center card-hover">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Why Choose Our Portal?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide a comprehensive platform designed specifically for athletes 
              to showcase their talents and connect with scholarship opportunities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center card-hover">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              What Athletes Say
            </h2>
            <p className="text-xl text-gray-600">
              Hear from athletes who have successfully secured scholarships through our portal.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card card-hover">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.sport}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of athletes who have found their path to success through 
            our sports scholarship portal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Register Now
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
