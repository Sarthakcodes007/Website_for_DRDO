import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowRight, Shield, Target, Zap, Globe, ChevronDown } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SearchBar from '../components/SearchBar'
import AnalyticsCard from '../components/AnalyticsCard'

const Home = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (query) => {
    if (query.trim()) {
      navigate(`/dashboard?tech=${encodeURIComponent(query)}`)
    }
  }

  const featuredTechnologies = [
    { name: 'Ultra-Wideband Radar', category: 'Defense Systems', readiness: 85 },
    { name: 'Quantum Communication', category: 'Emerging Tech', readiness: 45 },
    { name: 'Hypersonic Missiles', category: 'Aerospace', readiness: 70 },
    { name: 'AI-Powered Surveillance', category: 'Intelligence', readiness: 90 }
  ]

  const keyMetrics = [
    { label: 'Technologies Tracked', value: '2,847', trend: '+12%' },
    { label: 'Research Papers', value: '15,432', trend: '+8%' },
    { label: 'Patents Analyzed', value: '8,921', trend: '+15%' },
    { label: 'Forecasting Models', value: '156', trend: '+23%' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="hero-pattern"></div>
        </div>
        
        {/* Radar Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <img 
            src="/src/assets/radar-grid.svg" 
            alt="Radar Grid" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-drdo-navy/5 via-transparent to-drdo-orange/5"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-18">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900">
              <span className="text-drdo-navy">Technology Intelligence</span>
              <br />
              <span className="text-drdo-orange">&</span>
              <span className="text-drdo-navy"> Forecasting Platform</span>
            </h1>
            
           <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8 mt-8"
              >
                Empowering India's Technological Sovereignty through Advanced Analytics, 
                Strategic Forecasting, and Indigenous Innovation Intelligence
              </motion.p>

              {/* 🔹 Added Buttons Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-wrap justify-center gap-4 mb-8"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-drdo-orange hover:bg-drdo-orange/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg"
                  onClick={() =>
                    document
                      .getElementById('capabilities-section')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Explore Capabilities
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-drdo-orange hover:bg-drdo-orange/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg"
                  onClick={() => {
                    const section = document.getElementById('featured-technologies')
                    if (section) {
                      const yOffset = -100 // adjust this depending on navbar height
                      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset
                      window.scrollTo({ top: y, behavior: 'smooth' })
                    }
                  }}
                >
                  Featured Technologies
                </motion.button>

              </motion.div>
              <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-drdo-navy hover:bg-drdo-navy/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg"
                  onClick={() => navigate("/Login")}
                >
                  
                  Access Portal
                </motion.button>

          </motion.div>

          {/* Search Section */}
          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12"
          >
            <div className="max-w-2xl mx-auto">
              <SearchBar
                onSearch={handleSearch}
                placeholder="Search for technologies (e.g., Ultra-Wideband Radar, Quantum Computing)"
                className="shadow-2xl"
              /> */}
              
              {/* Quick Search Suggestions */}
              {/* <div className="mt-6 flex flex-wrap justify-center gap-3">
                {featuredTechnologies.map((tech, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSearch(tech.name)}
                    className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-drdo-navy hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    {tech.name}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div> */}


          {/* Scroll Indicator */}
          <motion.div
            id="capabilities-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col items-center"
          >
            <p className="text-sm text-gray-500 mb-2">Explore Platform Capabilities</p>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-2 rounded-full border border-gray-300"
            >
              <ChevronDown className="h-5 w-5 text-gray-400" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Platform Overview Section */}
      <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Platform <span className="text-drdo-orange">Capabilities</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology intelligence platform designed for strategic decision-making 
              in defense and emerging technologies
            </p>
          </motion.div>
      {/* Key Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {[
              { icon: Shield, title: 'Strategic Analysis', desc: 'Comprehensive technology assessment' },
              { icon: Target, title: 'Forecasting Models', desc: 'Predictive analytics & trends' },
              { icon: Zap, title: 'Real-time Intelligence', desc: 'Live data & market insights' },
              { icon: Globe, title: 'Global Perspective', desc: 'International technology landscape' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                className="drdo-card text-center group hover:shadow-xl transition-all duration-300"
              >
                <div className="p-3 bg-drdo-navy/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:bg-drdo-orange/10 transition-colors">
                  <feature.icon className="h-8 w-8 text-drdo-navy group-hover:text-drdo-orange transition-colors" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Statistics Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Platform <span className="text-drdo-orange">Statistics</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Key performance indicators highlighting the scale of technological intelligence data
            </p>
          </motion.div>

          {/* Key Metrics */}
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {keyMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <AnalyticsCard
                  type="metric"
                  title={metric.label}
                  value={metric.value}
                  trend={metric.trend}
                  className="text-center"
                />
              </motion.div>
            ))}
          </div>

          {/* Featured Technologies */}
          <motion.div
            id="featured-technologies"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Featured <span className="text-drdo-orange">Technologies</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTechnologies.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="drdo-card group cursor-pointer"
                  onClick={() => handleSearch(tech.name)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-drdo-orange bg-drdo-orange/10 px-2 py-1 rounded-full">
                      {tech.category}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-drdo-orange transition-colors" />
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-drdo-navy transition-colors">
                    {tech.name}
                  </h4>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Readiness</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${tech.readiness}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          viewport={{ once: true }}
                          className="h-full bg-gradient-to-r from-drdo-orange to-drdo-navy rounded-full"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{tech.readiness}%</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="drdo-card max-w-4xl mx-auto bg-gradient-to-r from-drdo-navy to-drdo-navy/90">
              <div className="text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to Explore Technology Intelligence?
                </h3>
                <p className="text-drdo-ash mb-6">
                  Access comprehensive analytics, forecasting models, and strategic insights 
                  for informed decision-making in defense technologies.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSearch('Ultra-Wideband Radar')}
                  className="bg-drdo-orange hover:bg-drdo-orange/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2 mx-auto"
                >
                  <Search className="h-5 w-5" />
                  <span>Start Exploring</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home