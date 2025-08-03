import { Link, useLocation } from 'react-router-dom'

function Footer() {
    const location = useLocation()

     const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <footer className="bg-white py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <Link to="/">
                <img src="/src/assets/images/llogo.png" alt="Spavana Logo" className= "filter-enhance" style={{marginBottom: "20px"}} />
              </Link>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-white text-sm">f</span>
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-white text-sm">t</span>
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-white text-sm">in</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h3 className="font-medium text-lg">Product</h3>
                <div className="space-y-2 flex flex-col">
                  <Link to="/pricing" className="text-gray-600 hover:text-blue-600 transition-colors">Pricing</Link>
                  <a href="/features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-medium text-lg">Company</h3>
                <div className="space-y-2 flex flex-col">
                  <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">About</Link>
                  <Link to="/contact" className={`text-gray-600 hover:text-blue-600 transition-colors ${isActive('/contact')}`}>Contact</Link>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-medium text-lg">Legal</h3>
                <div className="space-y-2 flex flex-col">
                  <a href="privacy" className="text-gray-600 hover:text-blue-600 transition-colors">Privacy</a>
                  <a href="terms" className="text-gray-600 hover:text-blue-600 transition-colors">Terms</a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-600 text-sm">© 2024 Spavana. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="privacy" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Privacy Policy</a>
              <a href="terms" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

