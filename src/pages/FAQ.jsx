import React, { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle, Search } from 'lucide-react'

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set())
  const [searchTerm, setSearchTerm] = useState('')

  const faqData = [
    {
      category: 'General',
      questions: [
        {
          question: 'What is the Sports Scholarship Portal?',
          answer: 'The Sports Scholarship Portal is a comprehensive platform that connects athletes with scholarship opportunities. It provides athlete-centric profiles, performance data upload capabilities, and transparent tracking for both applicants and review panels.'
        },
        {
          question: 'Who can use this portal?',
          answer: 'The portal is designed for student-athletes looking for scholarship opportunities, as well as administrators and review panels who evaluate applications. Both students and administrators can register and use the platform.'
        },
        {
          question: 'Is the portal free to use?',
          answer: 'Yes, the portal is completely free for students to register, create profiles, and apply for scholarships. There are no hidden fees or charges for using our services.'
        }
      ]
    },
    {
      category: 'Registration & Profiles',
      questions: [
        {
          question: 'How do I create an athlete profile?',
          answer: 'To create an athlete profile, click on the "Register" button in the navigation. You\'ll need to provide personal information, sports experience, achievements, and upload supporting documents. The process takes about 10-15 minutes to complete.'
        },
        {
          question: 'What documents do I need to upload?',
          answer: 'You should upload your resume, academic transcripts, sports certificates, performance records, and any other relevant documents that showcase your athletic and academic achievements. All documents should be in PDF, DOC, DOCX, JPG, JPEG, or PNG format.'
        },
        {
          question: 'Can I update my profile after registration?',
          answer: 'Yes, you can update your profile at any time through your student dashboard. You can modify personal information, add new achievements, upload additional documents, and update your performance data.'
        }
      ]
    },
    {
      category: 'Scholarship Applications',
      questions: [
        {
          question: 'How do I apply for scholarships?',
          answer: 'Once you have a complete profile, you can browse available scholarships on the Scholarships page. Click on "Apply Now" for any scholarship you\'re interested in. The system will automatically use your profile information for the application.'
        },
        {
          question: 'How long does the application process take?',
          answer: 'The initial application submission is quick since it uses your existing profile data. However, the review process typically takes 2-4 weeks, depending on the scholarship and the number of applicants.'
        },
        {
          question: 'Can I apply for multiple scholarships?',
          answer: 'Yes, you can apply for multiple scholarships simultaneously. Each application is processed independently, and you can track the status of all your applications in your student dashboard.'
        },
        {
          question: 'What happens after I submit an application?',
          answer: 'After submission, your application will be reviewed by the scholarship committee. You\'ll receive status updates via email and in your dashboard. The review process includes evaluation of your athletic achievements, academic performance, and supporting documents.'
        }
      ]
    },
    {
      category: 'Performance Tracking',
      questions: [
        {
          question: 'How do I upload performance data?',
          answer: 'You can upload performance data through your student dashboard. Go to the Performance tab and click "Upload Data". You can add game statistics, training records, competition results, and other relevant performance metrics.'
        },
        {
          question: 'What types of performance data can I track?',
          answer: 'You can track various performance metrics including game statistics, training sessions, competition results, fitness assessments, and personal records. The system supports both quantitative data (scores, times, distances) and qualitative notes.'
        },
        {
          question: 'Is my performance data secure?',
          answer: 'Yes, all performance data is stored securely and is only accessible to you and authorized review panels. We use industry-standard encryption and security measures to protect your information.'
        }
      ]
    },
    {
      category: 'Admin & Review Process',
      questions: [
        {
          question: 'How do administrators review applications?',
          answer: 'Administrators have access to a comprehensive dashboard where they can view all applications, filter by various criteria, and make approval/rejection decisions. They can also view detailed student profiles and performance data.'
        },
        {
          question: 'What criteria are used to evaluate applications?',
          answer: 'Applications are evaluated based on athletic achievements, academic performance, experience level, supporting documents, and overall fit for the scholarship program. Each scholarship may have specific criteria that are clearly outlined.'
        },
        {
          question: 'How transparent is the review process?',
          answer: 'The review process is designed to be completely transparent. Students can track the status of their applications in real-time, and administrators provide clear feedback on decisions. All communications are logged and accessible.'
        }
      ]
    },
    {
      category: 'Technical Support',
      questions: [
        {
          question: 'What if I forget my password?',
          answer: 'You can reset your password by clicking on "Forgot Password" on the login page. You\'ll receive an email with instructions to create a new password. Make sure to use the email address associated with your account.'
        },
        {
          question: 'How do I contact support?',
          answer: 'You can contact our support team through the Contact page, or email us directly at support@sportsscholarship.com. We typically respond within 24 hours during business days.'
        },
        {
          question: 'What browsers are supported?',
          answer: 'The portal works best with modern browsers including Chrome, Firefox, Safari, and Edge. We recommend using the latest version of your preferred browser for the best experience.'
        }
      ]
    }
  ]

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`
    const newOpenItems = new Set(openItems)
    
    if (newOpenItems.has(key)) {
      newOpenItems.delete(key)
    } else {
      newOpenItems.add(key)
    }
    
    setOpenItems(newOpenItems)
  }

  const filteredFAQ = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <HelpCircle className="h-16 w-16 text-primary-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our sports scholarship portal
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10 w-full"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredFAQ.map((category, categoryIndex) => (
            <div key={categoryIndex} className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h2>
              
              <div className="space-y-4">
                {category.questions.map((item, questionIndex) => {
                  const key = `${categoryIndex}-${questionIndex}`
                  const isOpen = openItems.has(key)
                  
                  return (
                    <div key={questionIndex} className="border border-gray-200 rounded-lg">
                      <button
                        onClick={() => toggleItem(categoryIndex, questionIndex)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-medium text-gray-900">{item.question}</span>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-12 text-center">
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Still have questions?</h3>
            <p className="text-gray-600 mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn-primary"
              >
                Contact Support
              </a>
              <a
                href="mailto:support@sportsscholarship.com"
                className="btn-outline"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQ
