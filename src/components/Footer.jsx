import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-drdo-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Organization Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-drdo-orange">
              Defence Research & Development Organisation
            </h3>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              Advancing India's technological sovereignty through cutting-edge research 
              and development in defense technologies.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-drdo-orange" />
                <span className="text-gray-300">New Delhi, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-drdo-orange" />
                <span className="text-gray-300">+91-11-2301-4000</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-drdo-orange" />
                <span className="text-gray-300">info@drdo.gov.in</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-drdo-orange">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                'Technology Database',
                'Research Publications',
                'Patent Repository',
                'Collaboration Portal',
                'Analytics Dashboard',
                'Knowledge Graph'
              ].map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-drdo-orange transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>{link}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Platform Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-drdo-orange">
              Platform Information
            </h3>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              This Technology Intelligence and Forecasting Platform provides 
              comprehensive insights into emerging technologies, market trends, 
              and indigenous capabilities.
            </p>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <h4 className="font-semibold text-drdo-orange mb-2">
                Smart India Hackathon Initiative
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Developed as part of the Smart India Hackathon to enhance 
                India's technological intelligence capabilities and support 
                strategic decision-making in defense research.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-white/20 mt-8 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-300 text-center md:text-left">
              <p>
                © 2025 Defence Research & Development Organisation (DRDO) | 
                <span className="text-drdo-orange font-medium"> Developed under the Smart India Hackathon Initiative</span>
              </p>
            </div>
            <div className="flex space-x-6 text-sm">
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.05 }}
                className="text-gray-300 hover:text-drdo-orange transition-colors duration-200"
              >
                Privacy Policy
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.05 }}
                className="text-gray-300 hover:text-drdo-orange transition-colors duration-200"
              >
                Terms of Service
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.05 }}
                className="text-gray-300 hover:text-drdo-orange transition-colors duration-200"
              >
                Contact Us
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer