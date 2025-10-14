import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Menu, X, Search } from 'lucide-react'
import logo from '../assets/logo.png'
import emblemSvg from '../assets/emblem.svg'


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-[#001540] shadow-drdo border-b border-gray-100 sticky top-0 z-50"
    >
      {/* Full-width flex layout */}
      <div className="w-full px-6 flex justify-between items-center h-24 md:h-28">
        
        {/* Left - Emblem + Title */}
        <div className="flex items-center space-x-4">
          <motion.div whileHover={{ scale: 1.05 }} className="flex-shrink-0">
            <img 
              src= {logo}
              alt="Government of India Emblem" 
              className="h-20 w-20"
            />
          </motion.div>

          {/* Title - Hidden on mobile */}
          <div className="hidden md:block">
            <h1 className="text-2xl text-gray-300 font-bold text-drdo-navy">
              Technology Intelligence & Forecasting Platform
            </h1>
            <p className="text-md text-gray-400 font-medium">
              Ministry of Defence | DRDO
            </p>
          </div>
        </div>

        {/* Center - Mobile title (for small screens only) */}
        <div className="md:hidden flex-1 text-center">
          <h1 className="text-lg font-bold text-drdo-navy">TIFP</h1>
          <p className="text-xs text-gray-600">DRDO</p>
        </div>

        {/* Right - Buttons */}
        <div className="hidden md:flex items-center space-x-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 text-gray-200 hover:text-drdo-navy transition-colors duration-200"
          >
            <span className="font-medium text-lg">हिन्दी</span>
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

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-300 hover:text-white p-2"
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
        className="md:hidden overflow-hidden border-t border-gray-700"
      >
        <div className="py-4 space-y-3 px-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-2 w-full text-left text-gray-200 hover:text-white transition-colors duration-200 p-2"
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
    </motion.nav>
  )
}

export default Navbar
