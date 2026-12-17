import React from 'react'
import { Link } from 'react-router-dom'
import { User, Shield, Users, ArrowRight, Zap } from 'lucide-react'

const LoginSelection = () => {
  const loginOptions = [
    {
      title: 'Student Login',
      description: 'Access your athlete profile, track applications, and manage your sports scholarship journey.',
      icon: <User className="h-12 w-12" />,
      path: '/login',
      color: 'from-blue-500 to-purple-600',
      bgColor: 'from-blue-50 to-purple-50',
      features: [
        'View scholarship applications',
        'Track performance data',
        'Update athlete profile',
        'Monitor application status'
      ]
    },
    {
      title: 'Admin Login',
      description: 'Manage scholarship applications, review student profiles, and oversee the portal operations.',
      icon: <Shield className="h-12 w-12" />,
      path: '/admin/login',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      features: [
        'Review applications',
        'Approve/reject students',
        'Manage scholarships',
        'Generate reports'
      ]
    },
    {
      title: 'Coach Login',
      description: 'Access coaching tools, manage team profiles, and support athlete development.',
      icon: <Users className="h-12 w-12" />,
      path: '/coach/login',
      color: 'from-orange-500 to-red-600',
      bgColor: 'from-orange-50 to-red-50',
      features: [
        'Manage team profiles',
        'Track athlete progress',
        'Submit recommendations',
        'Access training resources'
      ]
    }
  ]

  return (
    <div className="min-h-screen section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full float-animation">
              <Zap className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Choose Your Login Type
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the appropriate login option based on your role in the sports scholarship portal
          </p>
        </div>

        {/* Login Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {loginOptions.map((option, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105">
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${option.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="relative glass-effect p-8 h-full">
                {/* Icon */}
                
                <div className={`flex justify-center mb-6`}>
                  <div className={`p-4 bg-gradient-to-r ${option.color} rounded-2xl text-white shadow-lg`}>
                    {option.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {option.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                    Features:
                  </h4>
                  <ul className="space-y-2">
                    {option.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className={`w-2 h-2 bg-gradient-to-r ${option.color} rounded-full mr-3`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Login Button */}
                <Link
                  to={option.path}
                  className={`block w-full bg-gradient-to-r ${option.color} hover:shadow-lg text-white font-semibold py-4 px-6 rounded-xl text-center transition-all duration-200 hover:scale-105 flex items-center justify-center`}
                >
                  Login as {option.title.split(' ')[0]}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold gradient-text mb-4">
              New to the Portal?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              If you're a student athlete looking to apply for scholarships, you can create a new account and start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="btn-primary"
              >
                Create Student Account
              </Link>
              <Link
                to="/contact"
                className="btn-outline"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginSelection