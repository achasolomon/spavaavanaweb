import { Button } from '@/components/ui/button.jsx'
import { Check, X, Star, Zap, Shield, Headphones } from 'lucide-react'

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for small spas just getting started",
      features: [
        "Up to 100 appointments/month",
        "Basic appointment reminders",
        "Client management",
        "Staff scheduling",
        "Payment processing",
        "Email support",
        "Mobile app access"
      ],
      notIncluded: [
        "Advanced analytics",
        "Custom branding",
        "API access",
        "Priority support"
      ],
      popular: false,
      buttonText: "Start Free Trial",
      buttonClass: "bg-purple-600 hover:bg-purple-700"
    },
    {
      name: "Professional",
      price: "$79",
      period: "/month",
      description: "Most popular choice for growing spa businesses",
      features: [
        "Unlimited appointments",
        "Advanced SMS & email reminders",
        "Client management & history",
        "Staff scheduling & payroll",
        "Payment processing & reporting",
        "Analytics dashboard",
        "Custom branding",
        "Priority email support",
        "Mobile app access",
        "Inventory management"
      ],
      notIncluded: [
        "API access",
        "Phone support",
        "Custom integrations"
      ],
      popular: true,
      buttonText: "Start Free Trial",
      buttonClass: "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
    },
    {
      name: "Enterprise",
      price: "$149",
      period: "/month",
      description: "Advanced features for large spa chains",
      features: [
        "Everything in Professional",
        "Multi-location management",
        "Advanced analytics & reporting",
        "API access",
        "Custom integrations",
        "Phone support",
        "Dedicated account manager",
        "Custom training sessions",
        "White-label options",
        "Advanced security features"
      ],
      notIncluded: [],
      popular: false,
      buttonText: "Contact Sales",
      buttonClass: "bg-gray-900 hover:bg-gray-800"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      {/* Pricing Hero Section */}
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
                Simple{' '}
                <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                  spa pricing
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Transparent pricing designed for spas of all sizes. Our software typically pays for itself
                within the first month through reduced no-shows and increased efficiency.
              </p>
              <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>No setup fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-8 shadow-lg transform hover:scale-105 transition-all duration-300 ${plan.popular ? 'ring-2 ring-purple-500 shadow-2xl' : 'hover:shadow-xl'
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-xl text-gray-600 ml-1">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3 opacity-50">
                      <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>
                <a href="http://localhost:5173/admin/signup" target='_blank'>
                  <Button
                    size="lg"
                    className={`w-full py-4 text-lg font-medium ${plan.buttonClass} button-primary-hover transform hover:scale-105 transition-all duration-300`}
                  >
                    {plan.buttonText}
                  </Button>
                </a>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Compare{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              See what's included in each plan to find the perfect fit for your spa.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Features</th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">Starter</th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">Professional</th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { feature: "Appointments per month", starter: "100", professional: "Unlimited", enterprise: "Unlimited" },
                    { feature: "Staff accounts", starter: "3", professional: "10", enterprise: "Unlimited" },
                    { feature: "Client management", starter: "✓", professional: "✓", enterprise: "✓" },
                    { feature: "Payment processing", starter: "✓", professional: "✓", enterprise: "✓" },
                    { feature: "Mobile app", starter: "✓", professional: "✓", enterprise: "✓" },
                    { feature: "Analytics dashboard", starter: "Basic", professional: "Advanced", enterprise: "Advanced" },
                    { feature: "Custom branding", starter: "✗", professional: "✓", enterprise: "✓" },
                    { feature: "API access", starter: "✗", professional: "✗", enterprise: "✓" },
                    { feature: "Phone support", starter: "✗", professional: "✗", enterprise: "✓" },
                    { feature: "Multi-location", starter: "✗", professional: "✗", enterprise: "✓" }
                  ].map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 text-center">{row.starter}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 text-center">{row.professional}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 text-center">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Pays for{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Itself
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how Spavana typically saves spas more money than it costs, delivering positive ROI from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Monthly Savings</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-green-700">Reduced no-shows (60% reduction)</span>
                    <span className="font-semibold text-green-800">+$1,200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-green-700">Time saved (15 hours/week)</span>
                    <span className="font-semibold text-green-800">+$600</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-green-700">Improved efficiency</span>
                    <span className="font-semibold text-green-800">+$400</span>
                  </div>
                  <div className="border-t border-green-200 pt-3 flex justify-between">
                    <span className="font-semibold text-green-800">Total Monthly Savings</span>
                    <span className="font-bold text-green-800 text-lg">$2,200</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">Monthly Cost</h3>
                <div className="flex justify-between items-center">
                  <span className="text-purple-700">Professional Plan</span>
                  <span className="font-bold text-purple-800 text-2xl">$79</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">Net Monthly Benefit</h3>
                <div className="flex justify-between items-center">
                  <span className="text-blue-700">Savings - Cost</span>
                  <span className="font-bold text-blue-800 text-3xl">+$2,121</span>
                </div>
                <p className="text-sm text-blue-600 mt-2">That's a 2,684% ROI!</p>
              </div>
            </div>

            <div className="relative">
              <img
                src="/src/assets/images/admin-dashboard.png"
                alt="Spavana ROI Dashboard"
                className="w-full h-auto rounded-2xl shadow-2xl filter-enhance images"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Pricing{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about our pricing and plans.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Is there a setup fee?",
                answer: "No, there are no setup fees or hidden costs. You only pay the monthly subscription fee for your chosen plan."
              },
              {
                question: "Can I change plans anytime?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal. All payments are processed securely."
              },
              {
                question: "Is there a long-term contract?",
                answer: "No, all plans are month-to-month. You can cancel anytime without penalty or cancellation fees."
              },
              {
                question: "Do you offer discounts for annual payments?",
                answer: "Yes, we offer a 20% discount when you pay annually. Contact our sales team for more information."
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

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-semibold text-white mb-6">
            Ready to{' '}
            <span className="bg-gradient-to-b from-cyan-400 to-white bg-clip-text text-transparent">
              get started?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of spa owners who have transformed their business with Spavana.
            Start your free trial today - no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="http://localhost:5173/admin/signup" target='_blank'>
              <Button

                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg button-primary-hover transform hover:scale-105 transition-all duration-300"
              >
                Start Free Trial
              </Button>
            </a>
            <a href="/demo">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-6 text-lg"
              >
                Schedule Demo
              </Button>
            </a>

          </div>
        </div>
      </section>
    </div>
  )
}

export default Pricing

