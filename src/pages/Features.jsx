import { Button } from '@/components/ui/button.jsx'
import { Calendar, MessageSquare, CreditCard, BarChart3, Users, Clock, Shield, Smartphone } from 'lucide-react'

function Features() {
  const features = [
    {
      icon: Calendar,
      title: "Smart Appointment Scheduling",
      description: "Intelligent booking system that prevents double bookings and optimizes therapist schedules automatically.",
      benefits: ["Automated conflict detection", "Real-time availability", "Recurring appointments", "Waitlist management"]
    },
    {
      icon: MessageSquare,
      title: "Automated Reminders",
      description: "Reduce no-shows by 60% with smart SMS and email reminders sent at optimal times.",
      benefits: ["SMS & email notifications", "Customizable timing", "Confirmation requests", "Reduced no-shows"]
    },
    {
      icon: CreditCard,
      title: "Secure Payment Processing",
      description: "Accept all payment types with PCI-compliant processing and automatic receipt generation.",
      benefits: ["Credit card processing", "Cash & check tracking", "Insurance billing", "Automatic receipts"]
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Comprehensive reporting and insights to help you make data-driven business decisions.",
      benefits: ["Revenue tracking", "Client retention metrics", "Staff performance", "Trend analysis"]
    },
    {
      icon: Users,
      title: "Client Management",
      description: "Complete client profiles with treatment history, preferences, and communication logs.",
      benefits: ["Detailed client profiles", "Treatment history", "Preference tracking", "Communication logs"]
    },
    {
      icon: Clock,
      title: "Staff Scheduling",
      description: "Optimize staff schedules with availability tracking, time-off management, and payroll integration.",
      benefits: ["Availability tracking", "Time-off requests", "Shift management", "Payroll integration"]
    },
    {
      icon: Shield,
      title: "Data Security",
      description: "Bank-level security with encrypted data storage and HIPAA-compliant client information handling.",
      benefits: ["256-bit encryption", "HIPAA compliance", "Regular backups", "Secure access controls"]
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Full-featured mobile app for staff and clients with real-time synchronization.",
      benefits: ["iOS & Android apps", "Real-time sync", "Offline capability", "Push notifications"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      {/* Features Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div 
          className="bg-cover bg-center bg-no-repeat py-20 relative"
          style={{
            backgroundImage: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
          }}
        >
          <div className="max-w-6xl mx-auto px-8">
            <div className="text-center space-y-8">
              <h1 className="text-5xl lg:text-6xl font-semibold leading-tight">
                Smart{' '}
                <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                  spa management
                </span>{' '}
                features
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Discover powerful spa management features: automated reminders, online booking, staff scheduling, 
                payment processing, and analytics that reduce no-shows by 60% and streamline your operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              See it in{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                action
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience how our features work together to create a seamless spa management experience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Dashboard Preview */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Analytics Dashboard</h3>
              <div className="relative">
                <img 
                  src="/src/assets/images/admin-dashboard.png" 
                  alt="Spavana Analytics Dashboard"
                  className="w-full h-auto rounded-lg shadow-md filter-enhance"
                />
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold mb-3">Appointment Reminders</h3>
                <img 
                  src="/src/assets/images/reminder.png" 
                  alt="Appointment Reminders"
                  className="w-full h-auto rounded-lg mb-3 filter-enhance"
                />
                <p className="text-sm text-gray-600">Automated SMS and email reminders reduce no-shows significantly.</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold mb-3">Payment Processing</h3>
                <img 
                  src="/src/assets/images/payment.png" 
                  alt="Payment Processing"
                  className="w-full h-auto rounded-lg mb-3 filter-enhance"
                />
                <p className="text-sm text-gray-600">Secure payment processing with multiple payment options.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Seamless{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                integrations
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Connect with your favorite tools and services for a complete business solution.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              "QuickBooks", "Stripe", "Square", "Mailchimp", "Google Calendar", "Zoom"
            ].map((integration, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-600">{integration.slice(0, 2)}</span>
                </div>
                <p className="text-sm font-medium text-gray-700">{integration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold text-white mb-4">
              Why choose{' '}
              <span className="bg-gradient-to-b from-cyan-400 to-white bg-clip-text text-transparent">
                Spavana?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Our features are designed specifically for spa businesses, delivering real results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { stat: "60%", label: "Reduction in no-shows" },
              { stat: "15hrs", label: "Saved per week" },
              { stat: "35%", label: "Revenue increase" },
              { stat: "98%", label: "Customer satisfaction" }
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{benefit.stat}</div>
                <div className="text-gray-400">{benefit.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button 
              size="lg" 
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg button-primary-hover transform hover:scale-105 transition-all duration-300"
            >
              Try All Features Free
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Feature{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about our spa management features.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Can I customize the appointment reminder messages?",
                answer: "Yes, you can fully customize all reminder messages, including timing, content, and branding. You can set different messages for different services or client types."
              },
              {
                question: "How does the payment processing work?",
                answer: "We integrate with major payment processors like Stripe and Square. You can accept credit cards, debit cards, and digital payments. All transactions are PCI-compliant and secure."
              },
              {
                question: "Is there a mobile app for staff and clients?",
                answer: "Yes, we provide native iOS and Android apps for both staff and clients. Staff can manage schedules and view appointments, while clients can book services and receive notifications."
              },
              {
                question: "Can I integrate with my existing accounting software?",
                answer: "Absolutely. We integrate with QuickBooks, Xero, and other popular accounting platforms to automatically sync your financial data and streamline bookkeeping."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Features
