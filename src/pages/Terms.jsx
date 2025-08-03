import { FileText, Scale, CreditCard, Shield, AlertTriangle, Users } from 'lucide-react'

function TermsConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      {/* Terms & Conditions Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div 
          className="bg-cover bg-center bg-no-repeat py-20 relative"
          style={{
            backgroundImage: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
          }}
        >
          <div className="max-w-4xl mx-auto px-8">
            <div className="text-center space-y-8">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto">
                <Scale className="w-10 h-10 text-purple-600" />
              </div>
              <h1 className="text-5xl lg:text-6xl font-semibold leading-tight">
                Terms &{' '}
                <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                  Conditions
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Read Spavana's Terms & Conditions for spa management software. Learn about billing, data ownership, 
                service availability, and your rights as a spa owner using our platform.
              </p>
              <p className="text-sm text-gray-500">Last updated: January 15, 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: FileText,
                title: "Service Agreement",
                description: "Clear terms for using our spa management platform and services."
              },
              {
                icon: CreditCard,
                title: "Billing Terms",
                description: "Transparent pricing, billing cycles, and payment terms."
              },
              {
                icon: Shield,
                title: "Data Protection",
                description: "Your data ownership rights and our security commitments."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms & Conditions Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg space-y-12">
            
            {/* Acceptance of Terms */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">1. Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                By accessing and using Spavana's spa management platform ("Service"), you accept and agree to be bound 
                by the terms and provision of this agreement. If you do not agree to abide by the above, please do not 
                use this service.
              </p>
              <p className="text-gray-600 leading-relaxed">
                These Terms of Service ("Terms") govern your use of our website located at spavana.com and our spa 
                management software platform operated by Spavana Inc. ("us", "we", or "our").
              </p>
            </div>

            {/* Service Description */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">2. Service Description</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Spavana provides a comprehensive spa management platform that includes:
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Appointment scheduling and management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Client management and communication tools</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Payment processing and financial reporting</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Staff scheduling and management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Analytics and business intelligence</span>
                </div>
              </div>
            </div>

            {/* User Accounts */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">3. User Accounts</h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  <strong>Account Creation:</strong> You must create an account to use our Service. You are responsible 
                  for maintaining the confidentiality of your account credentials and for all activities that occur under 
                  your account.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Account Information:</strong> You agree to provide accurate, current, and complete information 
                  during the registration process and to update such information to keep it accurate, current, and complete.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Account Security:</strong> You are responsible for safeguarding the password and all activities 
                  that occur under your account. You must notify us immediately of any unauthorized use of your account.
                </p>
              </div>
            </div>

            {/* Billing and Payment */}
            <div>
              <h2 className="text-3xl font-semibold mb-6 flex items-center">
                <CreditCard className="w-6 h-6 text-purple-600 mr-2" />
                4. Billing and Payment
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  <strong>Subscription Fees:</strong> Our Service is provided on a subscription basis. You agree to pay 
                  all fees associated with your chosen plan. Fees are billed in advance on a monthly or annual basis.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Payment Methods:</strong> You must provide a valid payment method (credit card, debit card, or 
                  other approved payment method) to pay for your subscription.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Automatic Renewal:</strong> Your subscription will automatically renew at the end of each billing 
                  period unless you cancel your subscription before the renewal date.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Refunds:</strong> We offer a 14-day free trial. After the trial period, all fees are non-refundable 
                  except as required by law or as specifically stated in these Terms.
                </p>
              </div>
            </div>

            {/* Data Ownership and Privacy */}
            <div>
              <h2 className="text-3xl font-semibold mb-6 flex items-center">
                <Shield className="w-6 h-6 text-purple-600 mr-2" />
                5. Data Ownership and Privacy
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  <strong>Your Data:</strong> You retain all rights, title, and interest in and to your data. We do not 
                  claim ownership of your data and will not use it for any purpose other than providing the Service.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Data Security:</strong> We implement appropriate technical and organizational measures to protect 
                  your data against unauthorized access, alteration, disclosure, or destruction.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Data Export:</strong> You can export your data at any time through our platform. Upon termination 
                  of your account, we will provide you with a reasonable opportunity to retrieve your data.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Privacy Policy:</strong> Our collection and use of personal information is governed by our Privacy 
                  Policy, which is incorporated into these Terms by reference.
                </p>
              </div>
            </div>

            {/* Acceptable Use */}
            <div>
              <h2 className="text-3xl font-semibold mb-6 flex items-center">
                <Users className="w-6 h-6 text-purple-600 mr-2" />
                6. Acceptable Use
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You agree not to use the Service to:
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-gray-600">Violate any applicable laws or regulations</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-gray-600">Infringe upon the rights of others</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-gray-600">Transmit harmful, offensive, or inappropriate content</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-gray-600">Attempt to gain unauthorized access to our systems</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-gray-600">Interfere with or disrupt the Service or servers</span>
                </div>
              </div>
            </div>

            {/* Service Availability */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">7. Service Availability</h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  <strong>Uptime:</strong> We strive to maintain 99.9% uptime for our Service. However, we do not guarantee 
                  uninterrupted access and may experience downtime for maintenance, updates, or unforeseen circumstances.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Maintenance:</strong> We may perform scheduled maintenance that may temporarily interrupt the 
                  Service. We will provide advance notice when possible.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Support:</strong> We provide customer support through email, phone, and live chat during business 
                  hours. Emergency support is available 24/7 for critical issues.
                </p>
              </div>
            </div>

            {/* Termination */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">8. Termination</h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  <strong>By You:</strong> You may terminate your account at any time by canceling your subscription 
                  through your account settings or by contacting our support team.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>By Us:</strong> We may terminate or suspend your account immediately, without prior notice, 
                  if you breach these Terms or engage in prohibited activities.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Effect of Termination:</strong> Upon termination, your right to use the Service will cease 
                  immediately. We will provide you with a reasonable opportunity to retrieve your data.
                </p>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div>
              <h2 className="text-3xl font-semibold mb-6 flex items-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600 mr-2" />
                9. Limitation of Liability
              </h2>
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-4">
                <p className="text-gray-700 leading-relaxed">
                  <strong>Disclaimer:</strong> The Service is provided "as is" without warranties of any kind. We do not 
                  warrant that the Service will be uninterrupted, error-free, or completely secure.
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                In no event shall Spavana be liable for any indirect, incidental, special, consequential, or punitive 
                damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, 
                resulting from your use of the Service.
              </p>
            </div>

            {/* Changes to Terms */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">10. Changes to Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to modify these Terms at any time. We will notify you of any changes by posting 
                the new Terms on this page and updating the "Last updated" date. Your continued use of the Service 
                after any such changes constitutes your acceptance of the new Terms.
              </p>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">11. Contact Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about these Terms & Conditions, please contact us:
              </p>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="space-y-2">
                  <p className="text-gray-700"><strong>Email:</strong> legal@spavana.com</p>
                  <p className="text-gray-700"><strong>Phone:</strong> +1 (555) 123-4567</p>
                  <p className="text-gray-700"><strong>Address:</strong> 123 Wellness Boulevard, Suite 456, San Francisco, CA 94105</p>
                </div>
              </div>
            </div>

            {/* Governing Law */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">12. Governing Law</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms shall be interpreted and governed by the laws of the State of California, United States, 
                without regard to its conflict of law provisions. Any disputes arising from these Terms will be resolved 
                in the courts of San Francisco County, California.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TermsConditions