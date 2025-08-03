
import { Button } from '@/components/ui/button.jsx'
import { Play } from 'lucide-react'
import { useEffect, useState } from 'react'

function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [sectionsVisible, setSectionsVisible] = useState({
    features: false,
    benefits: false,
    howItWorks: false,
    statistics: false,
    testimonials: false,
    integrations: false,
    pricing: false
  })
  const [elementsVisible, setElementsVisible] = useState({
    title: false,
    description: false,
    buttons: false,
    preText: false,
    image: false
  })

  useEffect(() => {
    // Trigger page load animation
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 100)

    // Staggered element animations like the HTML version
    const animateElements = () => {
      const delays = [
        { key: 'title', delay: 300 },
        { key: 'description', delay: 500 },
        { key: 'buttons', delay: 700 },
        { key: 'preText', delay: 900 },
        { key: 'image', delay: 1100 }
      ]

      delays.forEach(({ key, delay }) => {
        setTimeout(() => {
          setElementsVisible(prev => ({ ...prev, [key]: true }))
        }, delay)
      })
    }

    // Section animations with proper delays
    const animateSections = () => {
      const sectionDelays = [
        { key: 'features', delay: 1300 },
        { key: 'benefits', delay: 1800 },
        { key: 'howItWorks', delay: 2300 },
        { key: 'statistics', delay: 2800 },
        { key: 'testimonials', delay: 3300 },
        { key: 'integrations', delay: 3800 },
        { key: 'pricing', delay: 4300 }
      ]

      sectionDelays.forEach(({ key, delay }) => {
        setTimeout(() => {
          setSectionsVisible(prev => ({ ...prev, [key]: true }))
        }, delay)
      })
    }

    if (isLoaded) {
      animateElements()
      animateSections()
    }

    return () => clearTimeout(timer)
  }, [isLoaded])

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-section">
        <div
          className="bg-cover bg-center bg-no-repeat pt-20 pb-12 relative"
          style={{
            backgroundImage: "url('https://cdn.prod.website-files.com/68241ee9cb67214ae1ffdc28/682484868c9dbb359d96f101_2dffd0b4bd29da066ce3a9eee869384b_hero-bg-image.png')"
          }}
        >
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[500px] hero-grid">
              {/* Hero Content */}
              <div className="hero-content">
                <h1 className={`text-5xl lg:text-6xl font-semibold leading-tight transition-all duration-1000 ${elementsVisible.title ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                  }`}>
                  Transform your{' '}
                  <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent hero-span-text">
                    spa with intelligent
                  </span>{' '}
                  management!
                </h1>

                <p className={`text-lg text-gray-600 leading-relaxed mt-6 transition-all duration-1000 ${elementsVisible.description ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                  }`}>
                  Complete spa management platform with automated appointment reminders, seamless booking flow,
                  secure payments, and powerful analytics. Reduce no-shows by 60% and boost revenue effortlessly.
                </p>

                <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-8 mb-4 transition-all duration-1000 ${elementsVisible.buttons ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                  }`}>
                  <a href="http://localhost:5173/admin/signup" target='_blank'>
                    <Button
                      size="lg"
                      className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-4 text-base font-medium button-primary-hover transform hover:scale-105 transition-all duration-300"
                    >
                      Start free trial
                    </Button>

                  </a>

                  <button className="flex items-center gap-3 text-blue-600 font-semibold text-base hover:text-blue-700 transition-colors group">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        <Play className="w-4 h-4 text-white ml-0.5" fill="currentColor" />
                      </div>
                      <div className="absolute inset-0 w-12 h-12 bg-blue-400 rounded-full opacity-50 animate-ping"></div>
                      <div className="absolute inset-0 w-12 h-12 bg-blue-400 rounded-full opacity-30 animate-ping animation-delay-150"></div>
                    </div>
                    See it in action
                  </button>
                </div>

                <p className={`text-sm text-gray-500 transition-all duration-1000 ${elementsVisible.preText ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                  }`}>
                  <sup>*</sup>No credit card required
                </p>
              </div>

              {/* Hero Image - Matching HTML version exactly */}
              <div className="hero-image-wrap">
                <img
                  src="/src/assets/images/servess.png"
                  alt="Spavana Service Selection Interface"
                  className={`hero-dashboard transition-all duration-1000 ${elementsVisible.image ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                    }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom spacing */}
        <div className="relative z-10 bg-gray-50 pt-28 pb-4"></div>
      </section>

      {/* Features Section */}
      <section className={`py-20 bg-gray-50 transition-all duration-1200 ease-out ${sectionsVisible.features ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-20 relative z-10">
            <h2 className={`text-4xl lg:text-5xl font-semibold mb-4 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.features ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
              Everything your spa needs in{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                one platform
              </span>
            </h2>
            <p className={`text-lg text-gray-600 max-w-2xl mx-auto transition-all duration-1000 delay-500 ease-out ${sectionsVisible.features ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
              From intelligent appointment reminders to secure payment processing - streamline every aspect
              of your spa operations with features that actually work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Feature 1 - Automated Reminders */}
            <div className={`bg-white rounded-2xl p-6 transform hover:scale-105 transition-all duration-500 hover:shadow-xl card-hover-effect ${sectionsVisible.features ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 -rotate-2'}`} style={{ transitionDelay: '700ms' }}>
              <div className="bg-gradient-to-b from-gray-50 to-purple-50 rounded-xl p-8 h-full flex flex-col">
                <div className={`transition-all duration-600 ease-out mb-6 ${sectionsVisible.features ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`} style={{ transitionDelay: '1100ms' }}>
                  <h3 className="text-xl font-semibold mb-3">Automated appointment reminders</h3>
                  <p className="text-gray-600">Smart email & SMS reminders that reduce no-shows by 60%. Keep your schedule full and your clients happy.</p>
                </div>
                <div className={`relative bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl overflow-hidden p-4 flex items-center justify-center flex-1 min-h-[300px] transition-all duration-800 ease-out ${sectionsVisible.features ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} style={{ transitionDelay: '900ms' }}>
                  <img
                    src="/src/assets/images/remindermobile.png"
                    alt="Appointment Reminders Dashboard"
                    className="w-full h-full max-w-none max-h-none object-contain filter-enhance animate-float images"
                  />
                </div>
              </div>
            </div>

            {/* Feature 2 - Analytics Dashboard */}
            <div className={`bg-white rounded-2xl p-6 transform hover:scale-105 transition-all duration-500 hover:shadow-xl card-hover-effect ${sectionsVisible.features ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-1'}`} style={{ transitionDelay: '900ms' }}>
              <div className="bg-gradient-to-b from-gray-50 to-pink-50 rounded-xl p-8 h-full flex flex-col">
                <div className={`transition-all duration-600 ease-out mb-6 ${sectionsVisible.features ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`} style={{ transitionDelay: '1300ms' }}>
                  <h3 className="text-xl font-semibold mb-3">Analytics dashboard</h3>
                  <p className="text-gray-600">Track revenue, client retention, and therapist utilization with detailed insights and reports.</p>
                </div>
                <div className={`relative w-full flex-1 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl overflow-hidden p-4 flex items-center justify-center min-h-[300px] transition-all duration-800 ease-out ${sectionsVisible.features ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1100ms' }}>
                  <img
                    src="/src/assets/images/mobiledashboard.png"
                    alt="Analytics Dashboard"
                    className="w-full h-full max-w-none max-h-none object-contain filter-enhance animate-floatSlow images"
                  />
                </div>
              </div>
            </div>

            {/* Feature 3 - Payment Processing */}
            <div className={`bg-white rounded-2xl p-6 transform hover:scale-105 transition-all duration-500 hover:shadow-xl card-hover-effect ${sectionsVisible.features ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-2'}`} style={{ transitionDelay: '1100ms' }}>
              <div className="bg-gradient-to-b from-white to-blue-50 rounded-xl p-8 h-full flex flex-col relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-b from-blue-600/10 to-blue-50/50 transition-all duration-1000 ease-out ${sectionsVisible.features ? 'scale-100' : 'scale-110'}`}></div>

                <div className={`relative z-10 transition-all duration-600 ease-out mb-6 ${sectionsVisible.features ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`} style={{ transitionDelay: '1500ms' }}>
                  <h3 className="text-xl font-semibold mb-3">Secure payment processing</h3>
                  <p className="text-gray-600">Accept credit cards, Interac e-Transfer, insurance, and cash payments seamlessly and securely.</p>
                </div>

                <div className={`relative z-10 flex-1 flex justify-center items-center bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 min-h-[300px] transition-all duration-800 ease-out ${sectionsVisible.features ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 rotate-6'}`} style={{ transitionDelay: '1300ms' }}>
                  <img
                    src="/src/assets/images/payment.png"
                    alt="Secure Payment Processing"
                    className="w-full h-full max-w-none max-h-none object-contain filter-enhance animate-float images"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={`text-center mt-12 transition-all duration-800 ease-out ${sectionsVisible.features ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'}`} style={{ transitionDelay: '1700ms' }}>
            <a href="/features">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 px-8 py-6 text-lg button-primary-hover transform hover:scale-105 transition-all duration-300 animate-glow">
                Explore all features
              </Button>
            </a>

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={`py-20 transition-all duration-1200 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className="max-w-6xl mx-auto px-8">
          <div className={`bg-black rounded-3xl p-12 overflow-hidden transform transition-all duration-1000 ease-out ${sectionsVisible.benefits ? 'scale-100 rotate-0' : 'scale-95 rotate-1'} hover:scale-[1.02]`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-12">
              <div className={`space-y-6 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-12'}`}>
                <h2 className={`text-4xl lg:text-5xl font-semibold text-white leading-tight transition-all duration-800 delay-500 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`}>
                  The{' '}
                  <span className="bg-gradient-to-b from-cyan-400 to-white bg-clip-text text-transparent gradient-text-animated">
                    results
                  </span>{' '}
                  your spa deserves
                </h2>
                <p className={`text-gray-400 text-lg transition-all duration-600 delay-700 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`}>
                  Stop losing money to no-shows and inefficient operations. Our platform delivers
                  measurable improvements to your bottom line.
                </p>
                <a href="http://localhost:5173/admin/signup" target='_blank'>    <Button
                  className={`bg-purple-600 hover:bg-purple-700 text-white px-5 py-4 text-base font-medium button-primary-hover transform hover:scale-105 transition-all duration-500 ease-out ${sectionsVisible.benefits ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                  style={{ transitionDelay: '900ms' }}
                  size="lg"
                >
                  Start free trial
                </Button>
                </a>

              </div>
              <div className={`flex justify-end transition-all duration-1000 delay-400 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-x-0 rotate-0' : 'opacity-0 transform translate-x-12 rotate-3'}`}>
                <img
                  src="/src/assets/images/servess.png"
                  alt="Spavana Analytics Dashboard Overview"
                  className="w-auto h-80 object-contain filter-enhance animate-float images"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { title: "Reduce no-shows & maximize revenue", icon: "🎯" },
                  { title: "Secure payment processing", icon: "🔒" },
                  { title: "Streamlined operations", icon: "⚡" },
                  { title: "Business intelligence & insights", icon: "📊" }
                ].map((benefit, index) => (
                  <div key={index} className={`border border-dashed border-gray-600 rounded-2xl p-8 flex flex-col space-y-6 transform hover:scale-105 transition-all duration-500 hover:border-gray-400 card-hover-effect ${sectionsVisible.benefits ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-8 rotate-1'}`} style={{ transitionDelay: `${600 + index * 150}ms` }}>
                    <div className={`w-10 h-10 bg-gradient-to-b from-green-400 to-white rounded-sm flex items-center justify-center relative transition-all duration-600 ease-out ${sectionsVisible.benefits ? 'scale-100 rotate-0' : 'scale-75 rotate-12'}`} style={{ transitionDelay: `${800 + index * 150}ms` }}>
                      <div className="absolute inset-0 bg-black rounded-sm shadow-inner"></div>
                      <span className="relative z-10 text-lg animate-bounceIn" style={{ animationDelay: `${1000 + index * 150}ms` }}>{benefit.icon}</span>
                    </div>
                    <h3 className={`text-white text-lg font-normal leading-relaxed transition-all duration-500 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`} style={{ transitionDelay: `${1000 + index * 150}ms` }}>{benefit.title}</h3>
                  </div>
                ))}
              </div>

              <div className={`lg:col-span-2 space-y-6 text-gray-400 transition-all duration-1000 delay-800 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform translate-x-8'}`}>
                <p className={`text-base leading-relaxed transition-all duration-800 delay-1000 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`}>
                  "Since implementing Spavana, we've completely eliminated double bookings and reduced our no-show rate
                  from 25% to just 8%. The automated reminder system is incredible - clients love getting timely
                  notifications, and we love the steady revenue stream. The analytics dashboard helps us track which
                  treatments are most popular and optimize our therapist schedules."
                </p>
                <div className={`flex items-center space-x-4 transition-all duration-600 delay-1200 ease-out ${sectionsVisible.benefits ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`}>
                  <img
                    src="https://cdn.prod.website-files.com/68241ee9cb67214ae1ffdc28/6825cf7d2f60a21afe3a6795_client-01.svg"
                    alt="Spa Owner Avatar"
                    className="w-5 h-5 filter-enhance animate-scaleIn"
                    style={{ animationDelay: '1400ms' }}
                  />
                  <div>
                    <h4 className="text-white text-base font-normal">Jennifer L.</h4>
                    <p className="text-sm">Wellness Spa Owner</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`py-20 bg-gray-50 transition-all duration-1200 ease-out ${sectionsVisible.howItWorks ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl lg:text-5xl font-semibold mb-4 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.howItWorks ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'}`}>
              How it <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent gradient-text-animated">works</span>
            </h2>
            <p className={`text-lg text-gray-600 max-w-2xl mx-auto transition-all duration-800 delay-500 ease-out ${sectionsVisible.howItWorks ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`}>
              No more scheduling conflicts, no more stress! Streamline your spa operations and enhance client
              satisfaction effortlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Setup Your Spa Profile", step: "1" },
              { title: "Configure Services & Staff", step: "2" },
              { title: "Start Taking Bookings", step: "3" }
            ].map((item, index) => (
              <div key={index} className={`text-center transform hover:scale-105 transition-all duration-500 ease-out card-hover-effect ${sectionsVisible.howItWorks ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-2'}`} style={{ transitionDelay: `${700 + index * 200}ms` }}>
                <div className={`relative mb-6 transition-all duration-800 ease-out ${sectionsVisible.howItWorks ? 'scale-100 rotate-0' : 'scale-75 rotate-12'}`} style={{ transitionDelay: `${900 + index * 200}ms` }}>
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg animate-glow">
                    <span className={`text-2xl font-bold text-white transition-all duration-600 ease-out ${sectionsVisible.howItWorks ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{ transitionDelay: `${1100 + index * 200}ms` }}>{item.step}</span>
                  </div>
                  <div className="absolute inset-0 w-20 h-20 bg-purple-400 rounded-full opacity-20 animate-ping mx-auto"></div>
                </div>
                <h3 className={`text-xl font-semibold mb-2 transition-all duration-600 ease-out ${sectionsVisible.howItWorks ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`} style={{ transitionDelay: `${1300 + index * 200}ms` }}>{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className={`py-20 transition-all duration-1200 ease-out ${sectionsVisible.statistics ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className="max-w-4xl mx-auto px-8">
          <h3 className={`text-3xl font-semibold text-center mb-12 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.statistics ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'}`}>
            Real results from real spa businesses
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "850K+", title: "Massage appointments booked" },
              { number: "60%", title: "Average reduction in no-shows", center: true },
              { number: "1,200+", title: "Spa professionals served" }
            ].map((stat, index) => (
              <div key={index} className={`text-center ${stat.center ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-2xl p-8 transform scale-110 animate-glow' : 'bg-white rounded-xl p-6 border border-gray-200'} transition-all duration-800 ease-out card-hover-effect ${sectionsVisible.statistics ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-1'}`} style={{ transitionDelay: `${500 + index * 200}ms` }}>
                <h4 className={`text-4xl font-bold mb-2 ${stat.center ? 'text-white' : 'text-purple-600'} transition-all duration-600 ease-out ${sectionsVisible.statistics ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} style={{ transitionDelay: `${700 + index * 200}ms` }}>{stat.number}</h4>
                <p className={`${stat.center ? 'text-purple-100' : 'text-gray-600'} transition-all duration-500 ease-out ${sectionsVisible.statistics ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`} style={{ transitionDelay: `${900 + index * 200}ms` }}>{stat.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`py-20 bg-gray-50 transition-all duration-1200 ease-out ${sectionsVisible.testimonials ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 delay-300 ease-out ${sectionsVisible.testimonials ? 'opacity-100 transform translate-x-0 rotate-0' : 'opacity-0 transform -translate-x-12 -rotate-2'}`}>
              <img
                src="/src/assets/images/anatomicalModel.png"
                alt="Spavana Login Interface"
                className="w-full rounded-2xl shadow-lg filter-enhance animate-floatSlow hover-lift images"
              />
            </div>
            <div className={`space-y-6 transition-all duration-1000 delay-500 ease-out ${sectionsVisible.testimonials ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform translate-x-12'}`}>
              <h4 className={`text-2xl lg:text-3xl font-semibold text-gray-900 leading-relaxed transition-all duration-800 ease-out ${sectionsVisible.testimonials ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`} style={{ transitionDelay: '700ms' }}>
                "We used to struggle with double bookings and missed appointments. Now, we manage everything from one intuitive dashboard—a total game-changer. We especially love the client reminder system and automated scheduling features."
              </h4>
              <div className={`flex items-center space-x-4 transition-all duration-600 ease-out ${sectionsVisible.testimonials ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-6'}`} style={{ transitionDelay: '900ms' }}>
                <img
                  src="https://cdn.prod.website-files.com/68241ee9cb67214ae1ffdc28/68257850f5d14c323e9368cc_avatar-02.png"
                  alt="Spa Owner Avatar"
                  className="w-12 h-12 rounded-full filter-enhance animate-scaleIn"
                  style={{ animationDelay: '1100ms' }}
                />
                <div className={`transition-all duration-500 ease-out ${sectionsVisible.testimonials ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-3'}`} style={{ transitionDelay: '1200ms' }}>
                  <h5 className="font-semibold text-gray-900">Maya R.</h5>
                  <p className="text-gray-600">Spa Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className={`py-20 relative overflow-hidden transition-all duration-1200 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className={`absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 transition-all duration-1000 ease-out ${sectionsVisible.integrations ? 'scale-100' : 'scale-110'}`}></div>
        <div className="max-w-6xl mx-auto px-8 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Power-Up with <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent gradient-text-animated">Integrations</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { title: "BookNow", description: "Online booking widget for your website.", color: "from-blue-500 to-cyan-500" },
              { title: "PayPro", description: "Seamless payment processing for treatments.", color: "from-green-500 to-emerald-500" },
              { title: "InventoryMax", description: "Track spa supplies and product inventory.", color: "from-orange-500 to-red-500" },
              { title: "MarketingHub", description: "Send automated appointment reminders and promotions.", color: "from-purple-500 to-pink-500" },
              { title: "WellnessConnect", description: "Connect with wellness apps and wearables.", color: "from-indigo-500 to-blue-500" },
              { title: "Analytics Pro", description: "Advanced reporting and business insights.", color: "from-teal-500 to-green-500" }
            ].map((integration, index) => (
              <div key={index} className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-500 ease-out card-hover-effect ${sectionsVisible.integrations ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-8 rotate-1'}`} style={{ transitionDelay: `${500 + index * 100}ms` }}>
                <div className={`w-12 h-12 bg-gradient-to-r ${integration.color} rounded-xl flex items-center justify-center mb-4 transition-all duration-600 ease-out ${sectionsVisible.integrations ? 'scale-100 rotate-0' : 'scale-75 rotate-12'}`} style={{ transitionDelay: `${700 + index * 100}ms` }}>
                  <span className={`text-white font-bold text-lg transition-all duration-400 ease-out ${sectionsVisible.integrations ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${900 + index * 100}ms` }}>{integration.title[0]}</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 transition-all duration-500 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-3'}`} style={{ transitionDelay: `${800 + index * 100}ms` }}>{integration.title}</h3>
                <p className={`text-gray-600 transition-all duration-400 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2'}`} style={{ transitionDelay: `${1000 + index * 100}ms` }}>{integration.description}</p>
              </div>
            ))}
          </div>

          <div className={`text-center transition-all duration-1000 delay-800 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'}`}>
            <div className={`bg-white rounded-2xl p-8 shadow-lg inline-block hover-lift transition-all duration-600 ease-out ${sectionsVisible.integrations ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1000ms' }}>
              <h5 className={`text-xl font-semibold mb-4 transition-all duration-500 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`} style={{ transitionDelay: '1200ms' }}>Built to work seamlessly with your spa ecosystem</h5>
              <div className="flex flex-wrap justify-center gap-6 mb-6">
                {["Real-time Sync", "One-click Setup", "No Technical Hassles"].map((feature, index) => (
                  <div key={index} className={`flex items-center gap-2 transition-all duration-400 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-3'}`} style={{ transitionDelay: `${1400 + index * 100}ms` }}>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <a href="http://localhost:5173/admin/signup" target='_blank'>
                <Button className={`bg-purple-600 hover:bg-purple-700 px-6 py-3 button-primary-hover transform hover:scale-105 transition-all duration-500 ease-out ${sectionsVisible.integrations ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1600ms' }}>
                  View more integrations
                </Button>
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className={`py-20 bg-gray-50 transition-all duration-1200 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className="max-w-6xl mx-auto px-8">
          <div className={`text-center mb-16 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Choose your spa <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent gradient-text-animated">success</span> plan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-600 ease-out card-hover-effect ${sectionsVisible.pricing ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 -rotate-1'}`} style={{ transitionDelay: '500ms' }}>
              <div className={`text-center mb-8 transition-all duration-800 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`} style={{ transitionDelay: '700ms' }}>
                <h3 className="text-2xl font-semibold mb-2">Starter plan</h3>
                <p className="text-gray-600 mb-4">Perfect to start your spa journey</p>
                <div className="text-4xl font-bold text-purple-600 mb-4">$0<span className="text-lg text-gray-500">/month</span></div>
              </div>
              <a href="http://localhost:5173/admin/signup" target='_blank'>
                <Button className={`w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 mb-4 transition-all duration-500 ease-out ${sectionsVisible.pricing ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '900ms' }}>
                  Get started for free
                </Button>
              </a>
              <p className={`text-center text-sm text-gray-500 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '1100ms' }}>No credit card needed</p>
            </div>

            {/* Professional Plan */}
            <div className={`bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 shadow-2xl transform scale-105 relative overflow-hidden transition-all duration-800 ease-out card-hover-effect animate-glow ${sectionsVisible.pricing ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-8 rotate-0'}`} style={{ transitionDelay: '700ms' }}>
              <div className={`absolute inset-0 bg-white/10 backdrop-blur-sm transition-all duration-1000 ease-out ${sectionsVisible.pricing ? 'scale-100' : 'scale-110'}`}></div>
              <div className={`relative z-10 text-center mb-8 transition-all duration-800 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`} style={{ transitionDelay: '900ms' }}>
                <h3 className="text-2xl font-semibold mb-2 text-white">Professional plan</h3>
                <p className="text-purple-100 mb-4">Perfect for growing spa businesses</p>
                <div className="text-4xl font-bold text-white mb-4">$49<span className="text-lg text-purple-200">/month</span></div>
              </div>
              <a href="http://localhost:5173/admin/signup" target='_blank'>

                <Button className={`w-full bg-white text-purple-600 hover:bg-purple-50 py-3 mb-6 font-semibold transition-all duration-500 ease-out ${sectionsVisible.pricing ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1100ms' }}>
                  Start Now
                </Button>
              </a>
              <div className="space-y-3 text-white">
                {[
                  "Up to 500 monthly bookings",
                  "Client management & profiles",
                  "Staff scheduling & management",
                  "Automated appointment reminders",
                  "Email support"
                ].map((feature, index) => (
                  <div key={index} className={`flex items-center gap-3 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`} style={{ transitionDelay: `${1300 + index * 100}ms` }}>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <p className={`text-center text-sm text-purple-200 mt-4 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '1800ms' }}>Easy setup, instant productivity</p>
            </div>

            {/* Enterprise Plan */}
            <div className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-600 ease-out card-hover-effect ${sectionsVisible.pricing ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-1'}`} style={{ transitionDelay: '900ms' }}>
              <div className={`text-center mb-8 transition-all duration-800 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`} style={{ transitionDelay: '1100ms' }}>
                <h3 className="text-2xl font-semibold mb-2">Enterprise plan</h3>
                <p className="text-gray-600 mb-4">Ideal for large spas & multi-locations</p>
                <div className="text-4xl font-bold text-purple-600 mb-4">$99<span className="text-lg text-gray-500">/month</span></div>
              </div>
              <a href="http://localhost:5173/admin/signup" target='_blank'>

                <Button className={`w-full bg-purple-600 hover:bg-purple-700 text-white py-3 mb-6 button-primary-hover transition-all duration-500 ease-out ${sectionsVisible.pricing ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1300ms' }}>
                  Upgrade Now
                </Button>
              </a>
              <div className="space-y-3">
                {[
                  "Unlimited bookings & clients",
                  "Advanced reporting & analytics",
                  "Integrated payment processing",
                  "Multi-location management",
                  "Custom branding & white-label options",
                  "Priority support & training"
                ].map((feature, index) => (
                  <div key={index} className={`flex items-center gap-3 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`} style={{ transitionDelay: `${1500 + index * 100}ms` }}>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <p className={`text-center text-sm text-gray-500 mt-4 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '2100ms' }}>All features unlocked, unlimited potential</p>
            </div>
          </div>
        </div>
      </section>      {/* Integrations Section */}
      <section className={`py-20 relative overflow-hidden transition-all duration-1200 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className={`absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 transition-all duration-1000 ease-out ${sectionsVisible.integrations ? 'scale-100' : 'scale-110'}`}></div>
        <div className="max-w-6xl mx-auto px-8 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Power-Up with <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent gradient-text-animated">Integrations</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { title: "BookNow", description: "Online booking widget for your website.", color: "from-blue-500 to-cyan-500" },
              { title: "PayPro", description: "Seamless payment processing for treatments.", color: "from-green-500 to-emerald-500" },
              { title: "InventoryMax", description: "Track spa supplies and product inventory.", color: "from-orange-500 to-red-500" },
              { title: "MarketingHub", description: "Send automated appointment reminders and promotions.", color: "from-purple-500 to-pink-500" },
              { title: "WellnessConnect", description: "Connect with wellness apps and wearables.", color: "from-indigo-500 to-blue-500" },
              { title: "Analytics Pro", description: "Advanced reporting and business insights.", color: "from-teal-500 to-green-500" }
            ].map((integration, index) => (
              <div key={index} className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-500 ease-out card-hover-effect ${sectionsVisible.integrations ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-8 rotate-1'}`} style={{ transitionDelay: `${500 + index * 100}ms` }}>
                <div className={`w-12 h-12 bg-gradient-to-r ${integration.color} rounded-xl flex items-center justify-center mb-4 transition-all duration-600 ease-out ${sectionsVisible.integrations ? 'scale-100 rotate-0' : 'scale-75 rotate-12'}`} style={{ transitionDelay: `${700 + index * 100}ms` }}>
                  <span className={`text-white font-bold text-lg transition-all duration-400 ease-out ${sectionsVisible.integrations ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${900 + index * 100}ms` }}>{integration.title[0]}</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 transition-all duration-500 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-3'}`} style={{ transitionDelay: `${800 + index * 100}ms` }}>{integration.title}</h3>
                <p className={`text-gray-600 transition-all duration-400 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2'}`} style={{ transitionDelay: `${1000 + index * 100}ms` }}>{integration.description}</p>
              </div>
            ))}
          </div>

          <div className={`text-center transition-all duration-1000 delay-800 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'}`}>
            <div className={`bg-white rounded-2xl p-8 shadow-lg inline-block hover-lift transition-all duration-600 ease-out ${sectionsVisible.integrations ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1000ms' }}>
              <h5 className={`text-xl font-semibold mb-4 transition-all duration-500 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`} style={{ transitionDelay: '1200ms' }}>Built to work seamlessly with your spa ecosystem</h5>
              <div className="flex flex-wrap justify-center gap-6 mb-6">
                {["Real-time Sync", "One-click Setup", "No Technical Hassles"].map((feature, index) => (
                  <div key={index} className={`flex items-center gap-2 transition-all duration-400 ease-out ${sectionsVisible.integrations ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-3'}`} style={{ transitionDelay: `${1400 + index * 100}ms` }}>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Button className={`bg-purple-600 hover:bg-purple-700 px-6 py-3 button-primary-hover transform hover:scale-105 transition-all duration-500 ease-out ${sectionsVisible.integrations ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1600ms' }}>
                View more integrations
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className={`py-20 bg-gray-50 transition-all duration-1200 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'}`}>
        <div className="max-w-6xl mx-auto px-8">
          <div className={`text-center mb-16 transition-all duration-1000 delay-300 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Choose your spa <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent gradient-text-animated">success</span> plan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-600 ease-out card-hover-effect ${sectionsVisible.pricing ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 -rotate-1'}`} style={{ transitionDelay: '500ms' }}>
              <div className={`text-center mb-8 transition-all duration-800 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`} style={{ transitionDelay: '700ms' }}>
                <h3 className="text-2xl font-semibold mb-2">Starter plan</h3>
                <p className="text-gray-600 mb-4">Perfect to start your spa journey</p>
                <div className="text-4xl font-bold text-purple-600 mb-4">$0<span className="text-lg text-gray-500">/month</span></div>
              </div>
              <a href="http://localhost:5173/admin/signup" target='_blank'>

                <Button className={`w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 mb-4 transition-all duration-500 ease-out ${sectionsVisible.pricing ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '900ms' }}>
                  Get started for free
                </Button>
              </a>
              <p className={`text-center text-sm text-gray-500 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '1100ms' }}>No credit card needed</p>
            </div>

            {/* Professional Plan */}
            <div className={`bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 shadow-2xl transform scale-105 relative overflow-hidden transition-all duration-800 ease-out card-hover-effect animate-glow ${sectionsVisible.pricing ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-8 rotate-0'}`} style={{ transitionDelay: '700ms' }}>
              <div className={`absolute inset-0 bg-white/10 backdrop-blur-sm transition-all duration-1000 ease-out ${sectionsVisible.pricing ? 'scale-100' : 'scale-110'}`}></div>
              <div className={`relative z-10 text-center mb-8 transition-all duration-800 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`} style={{ transitionDelay: '900ms' }}>
                <h3 className="text-2xl font-semibold mb-2 text-white">Professional plan</h3>
                <p className="text-purple-100 mb-4">Perfect for growing spa businesses</p>
                <div className="text-4xl font-bold text-white mb-4">$49<span className="text-lg text-purple-200">/month</span></div>
              </div>
              <a href="http://localhost:5173/admin/signup" target='_blank'>

                <Button className={`w-full bg-white text-purple-600 hover:bg-purple-50 py-3 mb-6 font-semibold transition-all duration-500 ease-out ${sectionsVisible.pricing ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1100ms' }}>
                  Start Now
                </Button>
              </a>
              <div className="space-y-3 text-white">
                {[
                  "Up to 500 monthly bookings",
                  "Client management & profiles",
                  "Staff scheduling & management",
                  "Automated appointment reminders",
                  "Email support"
                ].map((feature, index) => (
                  <div key={index} className={`flex items-center gap-3 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`} style={{ transitionDelay: `${1300 + index * 100}ms` }}>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <p className={`text-center text-sm text-purple-200 mt-4 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '1800ms' }}>Easy setup, instant productivity</p>
            </div>

            {/* Enterprise Plan */}
            <div className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-600 ease-out card-hover-effect ${sectionsVisible.pricing ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-1'}`} style={{ transitionDelay: '900ms' }}>
              <div className={`text-center mb-8 transition-all duration-800 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-6'}`} style={{ transitionDelay: '1100ms' }}>
                <h3 className="text-2xl font-semibold mb-2">Enterprise plan</h3>
                <p className="text-gray-600 mb-4">Ideal for large spas & multi-locations</p>
                <div className="text-4xl font-bold text-purple-600 mb-4">$99<span className="text-lg text-gray-500">/month</span></div>
              </div>
              <a href="http://localhost:5173/admin/signup" target='_blank'>

                <Button className={`w-full bg-purple-600 hover:bg-purple-700 text-white py-3 mb-6 button-primary-hover transition-all duration-500 ease-out ${sectionsVisible.pricing ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '1300ms' }}>
                  Upgrade Now
                </Button>
              </a>
              <div className="space-y-3">
                {[
                  "Unlimited bookings & clients",
                  "Advanced reporting & analytics",
                  "Integrated payment processing",
                  "Multi-location management",
                  "Custom branding & white-label options",
                  "Priority support & training"
                ].map((feature, index) => (
                  <div key={index} className={`flex items-center gap-3 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-4'}`} style={{ transitionDelay: `${1500 + index * 100}ms` }}>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <p className={`text-center text-sm text-gray-500 mt-4 transition-all duration-400 ease-out ${sectionsVisible.pricing ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '2100ms' }}>All features unlocked, unlimited potential</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home