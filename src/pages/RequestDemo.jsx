import React, { useState } from 'react';
import { Button } from '@/components/ui/button.jsx'
import { Calendar, Users, Clock, CheckCircle, Play, Star } from 'lucide-react'

function RequestDemo() {
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    company: '', // Spa/Business Name
    locations: '',
    challenges: '',
    preferredtime: '',
    subject: 'Demo Request' // Default subject for demo requests
  });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);

  // Use the same shared webhook URL as contact form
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
    if (!formData.firstname || !formData.lastname || !formData.email || !formData.phone || !formData.company) {
      setStatus('error');
      setIsSubmitting(false);
      return;
    }

    if (!consentAccepted) {
      setStatus('consent-error');
      setIsSubmitting(false);
      return;
    }

    try {
      // Create a hidden form and submit it - this bypasses CORS issues
      const form = document.createElement('form');
      form.action = WEBHOOK_URL;
      form.method = 'POST';
      form.target = 'hiddenFrame';
      form.style.display = 'none';

      // Add demo-specific data as hidden inputs
      const demoData = {
        firstname: formData.firstname,
        lastname: formData.lastname,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        locations: formData.locations,
        challenges: formData.challenges,
        preferredtime: formData.preferredtime
      };

      Object.keys(demoData).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = demoData[key];
        form.appendChild(input);
      });

      // Add form type flag for demo form
      const formTypeInput = document.createElement('input');
      formTypeInput.type = 'hidden';
      formTypeInput.name = 'formType';
      formTypeInput.value = 'demo';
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

      setStatus('success');
      setFormData({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        company: '',
        locations: '',
        challenges: '',
        preferredtime: ''
      });
      setConsentAccepted(false);

    } catch (error) {
      setStatus('error');
      console.error('Network error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      {/* Request Demo Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div 
          className="bg-cover bg-center bg-no-repeat py-20 relative"
          style={{
            backgroundImage: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
          }}
        >
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h1 className="text-5xl lg:text-6xl font-semibold leading-tight">
                  See{' '}
                  <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                    Spavana
                  </span>{' '}
                  in action
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Book a personalized demo and discover how Spavana can transform your spa operations. 
                  Our experts will show you exactly how to reduce no-shows, streamline scheduling, 
                  and boost your revenue.
                </p>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">30-minute demo</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Personalized walkthrough</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">No commitment</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="/src/assets/images/admin-dashboard.png" 
                  alt="Spavana Demo Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl filter-enhance images"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300 group">
                    <Play className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Schedule your{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                demo
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Fill out the form below and we'll contact you within 24 hours to schedule your personalized demo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Demo Form */}
            <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 shadow-lg">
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
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Demo Request Submitted!</h3>
                  <p className="text-gray-600 mb-8">
                    Thank you for your interest in Spavana. Our team will contact you within 24 hours to schedule your personalized demo.
                  </p>
                  <Button 
                    onClick={() => setStatus('')}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
                  >
                    Schedule Another Demo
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
                        <span className="font-medium">Failed to submit demo request</span>
                      </div>
                      <p className="mt-1 text-sm">Please check all required fields and try again.</p>
                    </div>
                  )}

                  {status === 'consent-error' && (
                    <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg">
                      <p className="font-medium">Please accept the communication consent to continue.</p>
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
                        placeholder="Enter your email address"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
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

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Spa/Business Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                        placeholder="Enter your spa or business name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Number of Locations
                      </label>
                      <select 
                        name="locations"
                        value={formData.locations}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                      >
                        <option value="">Select number of locations</option>
                        <option value="1 location">1 location</option>
                        <option value="2-5 locations">2-5 locations</option>
                        <option value="6-10 locations">6-10 locations</option>
                        <option value="11+ locations">11+ locations</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Challenges
                      </label>
                      <textarea
                        rows={4}
                        name="challenges"
                        value={formData.challenges}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-none"
                        placeholder="Tell us about your current spa management challenges..."
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Demo Time
                      </label>
                      <select 
                        name="preferredtime"
                        value={formData.preferredtime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                      >
                        <option value="">Select preferred time</option>
                        <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                        <option value="Afternoon (12 PM - 5 PM)">Afternoon (12 PM - 5 PM)</option>
                        <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
                      </select>
                    </div>

                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="consent"
                        checked={consentAccepted}
                        onChange={(e) => setConsentAccepted(e.target.checked)}
                        className="mt-1 w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                      />
                      <label htmlFor="consent" className="text-sm text-gray-600">
                        I agree to receive communications from Spavana regarding the demo and product information. 
                        I can unsubscribe at any time.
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
                          Scheduling Demo...
                        </div>
                      ) : (
                        'Schedule My Demo'
                      )}
                    </Button>
                  </div>
                </>
              )}
            </div>

            {/* Demo Benefits */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">What you'll see in your demo:</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: Calendar,
                      title: "Smart Scheduling",
                      description: "See how our intelligent booking system prevents conflicts and optimizes your calendar."
                    },
                    {
                      icon: Users,
                      title: "Client Management",
                      description: "Explore comprehensive client profiles with treatment history and preferences."
                    },
                    {
                      icon: Clock,
                      title: "Automated Reminders",
                      description: "Learn how our reminder system reduces no-shows by 60%."
                    }
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1">{benefit.title}</h4>
                        <p className="text-gray-600 text-sm">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-4">Demo includes:</h3>
                <div className="space-y-3">
                  {[
                    "Personalized walkthrough based on your spa type",
                    "Live Q&A with our spa management experts",
                    "Custom pricing discussion",
                    "Implementation timeline and support overview"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              What spa owners say about{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                our demos
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Hear from spa owners who transformed their business after seeing Spavana in action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Spa Owner, Wellness Retreat",
                content: "The demo was incredibly thorough. I could immediately see how Spavana would solve our scheduling conflicts and reduce no-shows. We signed up the same day!",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Manager, Urban Spa Chain",
                content: "The personalized demo showed exactly how we could manage multiple locations efficiently. The team understood our specific needs perfectly.",
                rating: 5
              },
              {
                name: "Emily Rodriguez",
                role: "Owner, Boutique Day Spa",
                content: "I was skeptical about spa software, but the demo changed my mind completely. The interface is so intuitive, and the results speak for themselves.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Demo{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about our demo process.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How long does the demo take?",
                answer: "Our demos typically last 30 minutes. This gives us enough time to show you the key features and answer your questions without taking up too much of your busy schedule."
              },
              {
                question: "Is the demo really free with no commitment?",
                answer: "Absolutely! Our demo is completely free with no strings attached. We believe in letting our software speak for itself, and there's no pressure to make a decision during or after the demo."
              },
              {
                question: "Can I see features specific to my type of spa?",
                answer: "Yes! We customize each demo based on your spa type and specific needs. Whether you run a day spa, medical spa, or wellness center, we'll focus on the features most relevant to your business."
              },
              {
                question: "What if I need to reschedule my demo?",
                answer: "No problem at all. We understand that spa schedules can be unpredictable. You can easily reschedule your demo through the confirmation email or by contacting our team directly."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6">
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
            Ready to see{' '}
            <span className="bg-gradient-to-b from-cyan-400 to-white bg-clip-text text-transparent">
              the difference?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of spa owners who have transformed their business with Spavana. 
            Schedule your personalized demo today.
          </p>
          <Button 
            size="lg" 
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg button-primary-hover transform hover:scale-105 transition-all duration-300"
          >
            Schedule Demo Now
          </Button>
        </div>
      </section>
    </div>
  )
}

export default RequestDemo