import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Menu, X, Search } from 'lucide-react'
import { cn } from '../lib/utils'
import emblemSvg from '../assets/emblem.svg'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white shadow-drdo border-b border-gray-100 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left - Government Emblem */}
          <div className="flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex-shrink-0"
            >
              <img 
                src={emblemSvg} 
                alt="Government of India Emblem" 
                className="h-12 w-12"
              />
            </motion.div>
            
            {/* Title - Hidden on mobile */}
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-drdo-navy">
                Technology Intelligence & Forecasting Platform
              </h1>
              <p className="text-xs text-gray-600 font-medium">
                Ministry of Defence | DRDO
              </p>
            </div>
          </div>

          {/* Center - Mobile Title */}
          <div className="md:hidden flex-1 text-center">
            <h1 className="text-lg font-bold text-drdo-navy">
              TIFP
            </h1>
            <p className="text-xs text-gray-600">
              DRDO
            </p>
          </div>

          {/* Right - Navigation Items */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 text-gray-700 hover:text-drdo-navy transition-colors duration-200"
            >
              <Search className="h-5 w-5" />
              <span className="font-medium">Search</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-drdo-navy text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-opacity-90"
            >
              <User className="h-5 w-5" />
              <span>Login</span>
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-drdo-navy p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <motion.div
          initial={false}
          animate={{ height: isMenuOpen ? 'auto' : 0, opacity: isMenuOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-3 border-t border-gray-100">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-2 w-full text-left text-gray-700 hover:text-drdo-navy transition-colors duration-200 p-2"
            >
              <Search className="h-5 w-5" />
              <span className="font-medium">Search Technologies</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-2 w-full text-left bg-drdo-navy text-white px-4 py-2 rounded-lg font-medium"
            >
              <User className="h-5 w-5" />
              <span>Login / Register</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  )
}

export default Navbar