import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-pink-800 to-red-900 animate-gradient"></div>
      
      {/* Glassmorphism Overlay */}
      <div className="relative backdrop-blur-xl bg-white/5 border-t border-white/20">
        <div className="container mx-auto px-4 py-12">
          
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            
            {/* Shop Info */}
            <div className="group">
              <div className="relative p-6 rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-pink-500/10 group-hover:from-yellow-400/20 group-hover:to-pink-500/20 transition-all duration-500"></div>
                
                <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  Hafiz Sajid Syed
                </h3>
                
                <div className="space-y-3 text-white/80">
                  <p className="flex items-center space-x-2">
                    <i className="fas fa-phone text-yellow-400"></i>
                    <span>0308 4591993</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <i className="fas fa-envelope text-pink-400"></i>
                    <span className="text-sm">sajidsyedhafizsajidsyed@gmail.com</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <i className="fas fa-map-marker-alt text-red-400"></i>
                    <span>Village Adlana, Teh Bhawana, Dist Chiniot</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="group">
              <div className="relative p-6 rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-500/10 group-hover:from-blue-400/20 group-hover:to-purple-500/20 transition-all duration-500"></div>
                
                <h4 className="text-xl font-semibold mb-4 text-white">Quick Links</h4>
                
                <div className="space-y-2">
                  {['About', 'Products', 'Contact', 'Directions'].map((link) => (
                    <Link
                      key={link}
                      href={`/${link.toLowerCase()}`}
                      className="block text-white/70 hover:text-white transition-colors duration-300 transform hover:translate-x-2"
                    >
                      <i className="fas fa-chevron-right mr-2 text-xs text-yellow-400"></i>
                      {link}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="group">
              <div className="relative p-6 rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-teal-500/10 group-hover:from-green-400/20 group-hover:to-teal-500/20 transition-all duration-500"></div>
                
                <h4 className="text-xl font-semibold mb-4 text-white">Categories</h4>
                
                <div className="space-y-2">
                  {['Kitchen Knives', 'Dinner Sets', 'Spoons & Forks', 'Premium Collection'].map((cat) => (
                    <p key={cat} className="text-white/70">
                      <i className="fas fa-tag mr-2 text-xs text-pink-400"></i>
                      {cat}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="group">
              <div className="relative p-6 rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 to-red-500/10 group-hover:from-orange-400/20 group-hover:to-red-500/20 transition-all duration-500"></div>
                
                <h4 className="text-xl font-semibold mb-4 text-white">Stay Updated</h4>
                
                <p className="text-white/70 mb-4">Subscribe for latest offers</p>
                
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 transition-colors"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-lg text-white font-semibold text-sm hover:from-pink-500 hover:to-yellow-400 transition-all duration-300">
                    Go
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="relative pt-8 mt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              {/* Copyright */}
              <p className="text-white/60 text-sm text-center">
                © 2024 Hafiz Sajid Syed Cutlery. All rights reserved.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {['facebook-f', 'twitter', 'instagram', 'whatsapp'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="relative w-10 h-10 rounded-full overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <i className={`fab fa-${social} relative z-10 text-white text-lg flex items-center justify-center h-full`}></i>
                    
                    {/* Glowing Ring */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                  </a>
                ))}
              </div>

              {/* Payment Methods */}
              <div className="flex space-x-2">
                <i className="fab fa-cc-visa text-2xl text-white/60 hover:text-white transition-colors"></i>
                <i className="fab fa-cc-mastercard text-2xl text-white/60 hover:text-white transition-colors"></i>
                <i className="fab fa-cc-amex text-2xl text-white/60 hover:text-white transition-colors"></i>
                <i className="fab fa-cc-paypal text-2xl text-white/60 hover:text-white transition-colors"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}