import { Button } from '@/components/ui/button.jsx'
import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false)

  const isActive = (path) => {
    return window.location.pathname === path
  }

  // Check if any dropdown page is active
  const isDropdownActive = () => {
    const dropdownPaths = ['/privacy', '/terms', '/demo']
    return dropdownPaths.includes(window.location.pathname)
  }

  return (
    <>
      <nav className="relative z-50 bg-transparent pt-8 pb-8">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex items-center justify-between bg-white rounded-2xl p-2.5 shadow-lg">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/">
                <img src="/src/assets/images/llogo.png" alt="Spavana Logo" className="filter-enhance" />
              </a>
            </div>

            {/* Desktop Navigation - Hidden on mobile */}
            <div className="hidden md:flex justify-center space-x-8">
              <a
                href="/"
                className={`px-5 py-0 font-medium transition-colors ${isActive('/')
                  ? 'text-purple-600'
                  : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                Home
              </a>
              <a
                href="/pricing"
                className={`px-5 py-0 font-medium transition-colors ${isActive('/pricing')
                  ? 'text-purple-600'
                  : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                Pricing
              </a>
              <a
                href="/about"
                className={`px-5 py-0 font-medium transition-colors ${isActive('/about')
                  ? 'text-purple-600'
                  : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                About
              </a>
              <a
                href="/contact"
                className={`px-5 py-0 font-medium transition-colors ${isActive('/contact')
                  ? 'text-purple-600'
                  : 'text-gray-700 hover:text-blue-600'
                  }`}
              >
                Contact
              </a>

              {/* Desktop Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  className={`px-5 py-0 font-medium transition-colors flex items-center ${isDropdownActive()
                    ? 'text-purple-600'
                    : 'text-gray-700 hover:text-blue-600'
                    } focus:outline-none`}
                >
                  Pages <span className="ml-1">▾</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 w-48 bg-white border rounded-md shadow-lg z-50">
                    <a
                      href="/privacy"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Privacy Policy
                    </a>
                    <a
                      href="/terms"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Terms & Conditions
                    </a>
                    <a
                      href="/demo"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Request Demo
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right side - Desktop buttons + Mobile hamburger */}
            <div className="flex items-center space-x-2">
              {/* Desktop Login/Signup - Hidden on mobile */}

              <a href="http://localhost:5173/admin/login" target='_blank'>
                <Button variant="outline" className="hidden md:inline-flex font-medium">
                  Log In
                </Button>
              </a>


              {/* Sign Up Button - Always visible */}
              <a href="http://localhost:5173/admin/signup" target='_blank'>
                <Button className="bg-purple-600 hover:bg-purple-700 button-primary-hover font-medium text-sm md:text-base px-3 py-2 md:px-4 md:py-2">
                  Sign Up
                </Button>
              </a>

              {/* Mobile Hamburger Menu - Only visible on mobile */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-gray-700" />
                ) : (
                  <Menu className="w-5 h-5 text-gray-700" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Only visible when hamburger is clicked */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 md:hidden">
          {/* Mobile Menu Header - Simple close button only */}
          <div className="flex items-center justify-between p-6 border-b bg-white">
            <h2 className="text-xl font-semibold text-gray-800">Menu</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="px-6 py-6 space-y-4 bg-white h-full overflow-y-auto">
            <a
              href="/"
              className={`block px-4 py-4 rounded-lg font-medium text-lg transition-colors ${isActive('/')
                ? 'bg-purple-100 text-purple-600'
                : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              Home
            </a>

            <a
              href="/pricing"
              className={`block px-4 py-4 rounded-lg font-medium text-lg transition-colors ${isActive('/pricing')
                ? 'bg-purple-100 text-purple-600'
                : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              Pricing
            </a>

            <a
              href="/about"
              className={`block px-4 py-4 rounded-lg font-medium text-lg transition-colors ${isActive('/about')
                ? 'bg-purple-100 text-purple-600'
                : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              About
            </a>

            <a
              href="/contact"
              className={`block px-4 py-4 rounded-lg font-medium text-lg transition-colors ${isActive('/contact')
                ? 'bg-purple-100 text-purple-600'
                : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              Contact
            </a>

            {/* Mobile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                className={`flex items-center justify-between w-full px-4 py-4 rounded-lg font-medium text-lg transition-colors ${isDropdownActive()
                  ? 'bg-purple-100 text-purple-600'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                Pages
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileDropdownOpen && (
                <div className="mt-2 ml-6 space-y-2">
                  <a
                    href="/privacy"
                    className="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="/terms"
                    className="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    Terms & Conditions
                  </a>
                  <a
                    href="/demo"
                    className="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    Request Demo
                  </a>
                </div>
              )}
            </div>

            {/* Mobile Login Button */}
            <div className="pt-8 border-t mt-8">
              <Button variant="outline" className="w-full py-4 text-lg font-medium">
                Log In
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Header