import { Shield, Lock, Eye, Database, Users, FileText } from 'lucide-react'

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      {/* Privacy Policy Hero Section */}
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
                <Shield className="w-10 h-10 text-purple-600" />
              </div>
              <h1 className="text-5xl lg:text-6xl font-semibold leading-tight">
                Privacy{' '}
                <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                  Policy
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Learn how Spavana protects your spa's client data, payment information, and business details. 
                We take privacy seriously with bank-level security and HIPAA compliance.
              </p>
              <p className="text-sm text-gray-500">Last updated: January 15, 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Lock,
                title: "Bank-Level Security",
                description: "256-bit SSL encryption protects all data transmission and storage."
              },
              {
                icon: Eye,
                title: "HIPAA Compliant",
                description: "Full compliance with healthcare privacy regulations for client data."
              },
              {
                icon: Database,
                title: "Secure Storage",
                description: "Data stored in SOC 2 certified data centers with regular backups."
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

      {/* Privacy Policy Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg space-y-12">
            
            {/* Introduction */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">Introduction</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                At Spavana ("we," "our," or "us"), we are committed to protecting your privacy and the privacy of your clients. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our 
                spa management platform and related services.
              </p>
              <p className="text-gray-600 leading-relaxed">
                By using Spavana, you agree to the collection and use of information in accordance with this policy. 
                We will not use or share your information with anyone except as described in this Privacy Policy.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">Information We Collect</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center">
                    <Users className="w-5 h-5 text-purple-600 mr-2" />
                    Account Information
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    When you create an account, we collect information such as your name, email address, phone number, 
                    business name, and billing information. This information is necessary to provide our services and 
                    communicate with you about your account.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center">
                    <Database className="w-5 h-5 text-purple-600 mr-2" />
                    Client Data
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    You may input client information into our platform, including names, contact details, appointment history, 
                    treatment preferences, and payment information. This data is stored securely and is only accessible to 
                    authorized users within your spa organization.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center">
                    <FileText className="w-5 h-5 text-purple-600 mr-2" />
                    Usage Information
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We automatically collect information about how you use our platform, including login times, 
                    features accessed, and system performance data. This helps us improve our services and provide 
                    better support.
                  </p>
                </div>
              </div>
            </div>

            {/* How We Use Information */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">How We Use Your Information</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Service Provision:</strong> To provide, maintain, and improve our spa management platform
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Communication:</strong> To send you important updates, security alerts, and support messages
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Analytics:</strong> To analyze usage patterns and improve our platform performance
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Legal Compliance:</strong> To comply with applicable laws and regulations
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">Data Security</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We implement industry-standard security measures to protect your information:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold mb-2">Encryption</h4>
                  <p className="text-sm text-gray-600">All data is encrypted in transit and at rest using 256-bit SSL encryption.</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold mb-2">Access Controls</h4>
                  <p className="text-sm text-gray-600">Role-based access controls ensure only authorized users can access sensitive data.</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold mb-2">Regular Audits</h4>
                  <p className="text-sm text-gray-600">We conduct regular security audits and vulnerability assessments.</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold mb-2">Backup & Recovery</h4>
                  <p className="text-sm text-gray-600">Automated daily backups with secure disaster recovery procedures.</p>
                </div>
              </div>
            </div>

            {/* Information Sharing */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">Information Sharing</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, 
                except in the following limited circumstances:
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Service Providers:</strong> We may share information with trusted third-party service providers 
                    who assist us in operating our platform (e.g., payment processors, hosting providers)
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Legal Requirements:</strong> We may disclose information when required by law or to protect 
                    our rights and the safety of our users
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, 
                    user information may be transferred as part of the transaction
                  </p>
                </div>
              </div>
            </div>

            {/* Your Rights */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You have the following rights regarding your personal information:
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Access and review your personal information</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Request corrections to inaccurate information</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Request deletion of your personal information</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Export your data in a portable format</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Withdraw consent for data processing</span>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="space-y-2">
                  <p className="text-gray-700"><strong>Email:</strong> privacy@spavana.com</p>
                  <p className="text-gray-700"><strong>Phone:</strong> +1 (555) 123-4567</p>
                  <p className="text-gray-700"><strong>Address:</strong> 123 Wellness Boulevard, Suite 456, San Francisco, CA 94105</p>
                </div>
              </div>
            </div>

            {/* Updates */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">Policy Updates</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the 
                new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this 
                Privacy Policy periodically for any changes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPolicy