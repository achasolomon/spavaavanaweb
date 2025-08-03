import { Button } from '@/components/ui/button.jsx'
import { Users, Target, Award, TrendingUp } from 'lucide-react'

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      {/* About Hero Section */}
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
                About{' '}
                <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                  Spavana
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Discover the passion and innovation behind Spavana - the spa management platform
                trusted by wellness professionals worldwide. We're revolutionizing how spas operate,
                one appointment at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-semibold">
                Our{' '}
                <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                  Mission
                </span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that every spa deserves technology that works as beautifully as the
                services they provide. Our mission is to eliminate the administrative burden
                that keeps spa owners from focusing on what they do best - creating exceptional
                wellness experiences.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Founded by wellness industry veterans who understood the unique challenges of
                spa management, Spavana was built from the ground up to address real-world problems
                with elegant, intuitive solutions.
              </p>
            </div>
            <div className="relative">
              <img
                src="/src/assets/images/admin-dashboard.png"
                alt="Spavana Mission Dashboard"
                className="w-full h-auto rounded-2xl shadow-2xl filter-enhance"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Trusted by{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                thousands
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform has helped spa businesses across the globe streamline their operations
              and grow their revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, number: "2,500+", label: "Active Spas" },
              { icon: Target, number: "60%", label: "Reduced No-Shows" },
              { icon: Award, number: "98%", label: "Customer Satisfaction" },
              { icon: TrendingUp, number: "35%", label: "Average Revenue Increase" }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Our{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Values
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Spavana.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Simplicity First",
                description: "We believe powerful software should be intuitive. Every feature is designed with ease-of-use as the top priority.",
                icon: "🎯"
              },
              {
                title: "Customer Success",
                description: "Your success is our success. We're committed to helping every spa owner achieve their business goals.",
                icon: "🤝"
              },
              {
                title: "Continuous Innovation",
                description: "The wellness industry evolves, and so do we. We're constantly improving and adding new features based on your feedback.",
                icon: "🚀"
              }
            ].map((value, index) => (
              <div key={index} className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <div className="text-4xl mb-6">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              Meet the{' '}
              <span className="bg-gradient-to-b from-purple-600 to-black bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind Spavana's success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO & Founder",
                bio: "Former spa owner with 15+ years in the wellness industry. Passionate about helping spa businesses thrive.",
                image: "https://cdn.prod.website-files.com/68241ee9cb67214ae1ffdc28/6825cf7d2f60a21afe3a6795_client-01.svg"
              },
              {
                name: "Michael Chen",
                role: "CTO",
                bio: "Tech veteran with expertise in scalable SaaS platforms. Ensures Spavana runs smoothly for thousands of users.",
                image: "https://cdn.prod.website-files.com/68241ee9cb67214ae1ffdc28/6825cf7d2f60a21afe3a6795_client-01.svg"
              },
              {
                name: "Emily Rodriguez",
                role: "Head of Customer Success",
                bio: "Dedicated to ensuring every Spavana customer achieves their business goals and maximizes their ROI.",
                image: "https://cdn.prod.website-files.com/68241ee9cb67214ae1ffdc28/6825cf7d2f60a21afe3a6795_client-01.svg"
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 filter-enhance"
                />
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-purple-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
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
              transform
            </span>{' '}
            your spa?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of spa owners who have already revolutionized their business with Spavana.
          </p>
          <a href="http://localhost:5173/admin/signup" target='_blank'>

            <Button
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg button-primary-hover transform hover:scale-105 transition-all duration-300"
            >
              Start Your Free Trial
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}

export default About

