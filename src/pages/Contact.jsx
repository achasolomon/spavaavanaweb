import React, { useState } from 'react';
import { Button } from '@/components/ui/button.jsx'
import { Mail, Phone, MapPin, Clock, MessageCircle, Headphones } from 'lucide-react'

function Contact() {
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    company: '', // This will be the spa name
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  // Replace this with your shared webhook URL
  const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwaFlFQGUWr3auIU5j3yquX2AZX7ll28Y5g1L_dS9Di0lVUtDvjXfVt6d8OUqHLvN5azA/exec';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setStatus('');

    // Basic validation
    if (!formData.firstname || !formData.lastname || !formData.email || !formData.subject || !formData.message) {
      setStatus('error');
      setIsSubmitting(false);
      return;
    }

    if (!privacyAccepted) {
      setStatus('privacy-error');
      setIsSubmitting(false);
      return;
    }

    try {
      // Create a hidden form and submit it - this bypasses CORS issues
      const form = document.createElement('form');
      form.action = WEBHOOK_URL;
      form.method = 'POST';
      form.target = 'hiddenFrame'; // Submit to hidden iframe instead of new tab
      form.style.display = 'none';

      // Add form data as hidden inputs
      Object.keys(formData).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = formData[key];
        form.appendChild(input);
      });

      // Add form type flag for contact form
      const formTypeInput = document.createElement('input');
      formTypeInput.type = 'hidden';
      formTypeInput.name = 'formType';
      formTypeInput.value = 'contact';
      form.appendChild(formTypeInput);

      // Create hidden iframe to catch the response
      let iframe = document.getElementById('hiddenFrame');
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = 'hiddenFrame';
        iframe.name = 'hiddenFrame';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
      }

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);

      // Show success message
      setStatus('success');
      setFormData({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
      });
      setPrivacyAccepted(false);

    } catch (error) {
      setStatus('error');
      console.error('Submit error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      {/* Contact Hero Section */}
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
                Get in{' '}
                <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                  Touch
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Need help with spa management? Contact Spavana's expert support team for assistance
                with appointments, staff scheduling, payments, and more. We're here to help your spa succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Mail,
                title: "Email Support",
                description: "Get detailed help via email",
                contact: "support@spaavana.com",
                action: "Send Email",
                link: "mailto:support@spavana.com?subject=Support Request&body=Hello Spavana Team,%0D%0A%0D%0AI need help with:%0D%0A%0D%0A[Please describe your issue here]%0D%0A%0D%0AThank you!"
              },
              {
                icon: Phone,
                title: "Phone Support",
                description: "Speak directly with our team",
                contact: "+44 161 123 4567",
                action: "Call Now",
                link: "tel:+447727757945"
              },
              {
                icon: MessageCircle,
                title: "Live Chat",
                description: "Get instant help online",
                contact: "Available 24/7",
                action: "Coming Soon..",
                link: "#"
              }
            ].map((method, index) => (
              <div key={index} className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <method.icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <p className="text-purple-600 font-medium mb-6">{method.contact}</p>
                <a
                  href={method.link}
                  target={method.title === "Live Chat" ? "_blank" : "_self"}
                  rel={method.title === "Live Chat" ? "noopener noreferrer" : undefined}
                  className="inline-block w-full"
                >
                  <Button className="bg-purple-600 hover:bg-purple-700 w-full transition-all duration-200 hover:shadow-lg">
                    {method.action}
                  </Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Send us a{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Message
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            {/* Success Message - Hide form and show success */}
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 relative">
                  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Animated Circle Background */}
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="#dcfce7"
                      stroke="#16a34a"
                      strokeWidth="3"
                      strokeDasharray="283"
                      strokeDashoffset="283"
                      className="animate-[drawCircle_0.8s_ease-out_forwards]"
                    />

                    {/* Animated Checkmark */}
                    <path
                      d="M25 50 L40 65 L75 30"
                      stroke="#16a34a"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      strokeDasharray="70"
                      strokeDashoffset="70"
                      className="animate-[drawCheck_0.6s_ease-out_0.4s_forwards]"
                    />
                  </svg>

                  {/* CSS for animations */}
                  <style jsx>{`
                    @keyframes drawCircle {
                      to {
                        stroke-dashoffset: 0;
                      }
                    }
                    
                    @keyframes drawCheck {
                      to {
                        stroke-dashoffset: 0;
                      }
                    }
                  `}</style>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Message Sent Successfully!</h3>
                <p className="text-gray-600 mb-8">
                  Thank you for contacting us. We've received your message and will get back to you within 24 hours.
                </p>
                <Button
                  onClick={() => setStatus('')}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <>
                {/* Error Messages */}
                {status === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium">Failed to send message</span>
                    </div>
                    <p className="mt-1 text-sm">Please check all required fields and try again.</p>
                  </div>
                )}

                {status === 'privacy-error' && (
                  <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg">
                    <p className="font-medium">Please accept the Privacy Policy and Terms of Service to continue.</p>
                  </div>
                )}

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstname"
                        value={formData.firstname}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Spa Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                      placeholder="Enter your spa name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Billing Question">Billing Question</option>
                      <option value="Feature Request">Feature Request</option>
                      <option value="Partnership Opportunity">Partnership Opportunity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={6}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    ></textarea>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                    />
                    <label htmlFor="privacy" className="text-sm text-gray-600">
                      I agree to the{' '}
                      <a href="#" className="text-purple-600 hover:text-purple-700 underline">
                        Privacy Policy
                      </a>{' '}
                      and{' '}
                      <a href="#" className="text-purple-600 hover:text-purple-700 underline">
                        Terms of Service
                      </a>
                    </label>
                  </div>

                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 text-lg button-primary-hover transform hover:scale-105 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending Message...
                      </div>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Office Information Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Visit Our{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Office
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              We'd love to meet you in person. Here's where you can find us.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Address</h3>
                  <p className="text-gray-600">
                    184 Cromwell Road<br />
                    Salford M6 6DE<br />
                    United Kingdom
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Office Hours</h3>
                  <p className="text-gray-600">
                    Monday - Friday: 9:00 AM - 6:00 PM GMT<br />
                    Saturday: 10:00 AM - 4:00 PM GMT<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Headphones className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Support Hours</h3>
                  <p className="text-gray-600">
                    24/7 Live Chat Support<br />
                    Phone Support: 8:00 AM - 8:00 PM GMT<br />
                    Email Support: Responded within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-96 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2374.1234567890123!2d-2.2945!3d53.4808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb1b1b1b1b1b1%3A0x1234567890abcdef!2s184%20Cromwell%20Rd%2C%20Salford%20M6%206DE%2C%20UK!5e0!3m2!1sen!2suk!4v1234567890123!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Spavana Office Location"
                className="w-full h-full"
              ></iframe>

              {/* Map Overlay with Office Info */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Spavana HQ</h4>
                    <p className="text-sm text-gray-600">184 Cromwell Road</p>
                  </div>
                </div>
              </div>

              {/* Directions Button */}
              <div className="absolute bottom-4 right-4">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=184+Cromwell+Road,+Salford+M6+6DE,+UK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-lg"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Frequently Asked{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions about Spavana.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How quickly can I get started with Spavana?",
                answer: "You can be up and running in less than 15 minutes. Our setup wizard guides you through the process, and our support team is available to help if needed."
              },
              {
                question: "Do you offer training for my staff?",
                answer: "Yes! We provide comprehensive training materials, video tutorials, and live training sessions to ensure your entire team is comfortable using Spavana."
              },
              {
                question: "Can I import my existing client data?",
                answer: "Absolutely. We support data imports from most major spa management systems and spreadsheets. Our team can help ensure a smooth transition."
              },
              {
                question: "What if I need help after hours?",
                answer: "Our 24/7 live chat support is always available. For phone support, we're available 8 AM - 8 PM PST, and email support is responded to within 24 hours."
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

export default Contact