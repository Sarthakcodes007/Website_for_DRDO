import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Share2, Bookmark, ExternalLink, Users, Building, Calendar, TrendingUp } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AnalyticsCard from '../components/AnalyticsCard'
import ChartPlaceholder, { SCurveChart, HypeCurveChart, MarketSizeChart, SignalAnalysisChart } from '../components/ChartPlaceholder'
import Tabs, { ResearchPapersContent, PatentsContent, MarketDataContent, IndianCapabilitiesContent } from '../components/Tabs'
import { mockData } from '../lib/mockData'
import { cn, getScoreColor, getTRLColor } from '../lib/utils'

const Dashboard = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [technology, setTechnology] = useState(null)
  const [loading, setLoading] = useState(true)

  const techQuery = searchParams.get('tech') || 'Ultra-Wideband Radar'

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const tech = mockData.technologies.find(t => 
        t.name.toLowerCase().includes(techQuery.toLowerCase())
      ) || mockData.technologies[0]
      
      setTechnology(tech)
      setLoading(false)
    }, 1000)
  }, [techQuery])

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-drdo-orange border-t-transparent rounded-full"
          />
        </div>
      </div>
    )
  }

  const tabsData = [
    {
      label: 'Research Papers',
      count: technology.researchPapers.length,
      content: <ResearchPapersContent papers={technology.researchPapers} />
    },
    {
      label: 'Patents',
      count: technology.patents.length,
      content: <PatentsContent patents={technology.patents} />
    },
    {
      label: 'Market Data',
      count: technology.marketData.length,
      content: <MarketDataContent marketData={technology.marketData} />
    },
    {
      label: 'Indian Capabilities',
      count: technology.indianCapabilities.length,
      content: <IndianCapabilitiesContent capabilities={technology.indianCapabilities} />
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: -5 }}
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-gray-600 hover:text-drdo-navy transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Home</span>
            </motion.button>
            
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-gray-600 hover:text-drdo-navy transition-colors"
              >
                <Bookmark className="h-5 w-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-gray-600 hover:text-drdo-navy transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-drdo-navy text-white px-4 py-2 rounded-lg hover:bg-drdo-navy/90 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Export Report</span>
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {technology.name}
                </h1>
                <p className="text-lg text-gray-600 mb-6 max-w-4xl">
                  {technology.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Last Updated: {new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>Contributors: 24</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Building className="h-4 w-4" />
                    <span>Organizations: 12</span>
                  </div>
                </div>
              </div>
              
              <div className="ml-8 flex-shrink-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-gray-600">Category:</span>
                  <span className="px-3 py-1 bg-drdo-orange/10 text-drdo-orange rounded-full text-sm font-medium">
                    {technology.category}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-600">Priority:</span>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-sm font-medium",
                    technology.priority === 'High' ? "bg-red-100 text-red-800" :
                    technology.priority === 'Medium' ? "bg-yellow-100 text-yellow-800" :
                    "bg-green-100 text-green-800"
                  )}>
                    {technology.priority}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Metrics Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <AnalyticsCard
                type="circular"
                title="Indigenous Feasibility Score"
                value={technology.indigenousFeasibility}
                maxValue={100}
                color={getScoreColor(technology.indigenousFeasibility)}
                subtitle="Based on current capabilities"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <AnalyticsCard
                type="progress"
                title="Technology Readiness Level"
                value={technology.trl}
                maxValue={9}
                color={getTRLColor(technology.trl)}
                subtitle={`TRL ${technology.trl}/9 - ${technology.trl >= 7 ? 'System Ready' : technology.trl >= 4 ? 'Development Phase' : 'Research Phase'}`}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <AnalyticsCard
                type="trend"
                title="Market Trend"
                value={technology.marketTrend.direction}
                trend={technology.marketTrend.percentage}
                subtitle="12-month projection"
                icon={TrendingUp}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Tabs Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Tabs tabs={tabsData} />
          </motion.div>
        </div>
      </section>

      {/* Forecasting Analytics Section */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Forecasting <span className="text-drdo-orange">Analytics</span>
            </h2>
            <p className="text-gray-600">
              Advanced predictive models and trend analysis for strategic planning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <SCurveChart height="h-80" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <HypeCurveChart height="h-80" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <MarketSizeChart height="h-80" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <SignalAnalysisChart height="h-80" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Knowledge Graph Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Knowledge <span className="text-drdo-orange">Graph</span>
            </h2>
            <p className="text-gray-600">
              Technology relationships, organizational connections, and collaboration networks
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="drdo-card h-96 flex items-center justify-center relative overflow-hidden"
          >
            {/* Knowledge Graph Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 800 400">
                {/* Central Node */}
                <motion.circle
                  cx="400"
                  cy="200"
                  r="40"
                  fill="#002147"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                />
                <text x="400" y="205" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                  {technology.name.split(' ')[0]}
                </text>

                {/* Connected Nodes */}
                {[
                  { x: 200, y: 100, label: 'DRDO', color: '#FF9933' },
                  { x: 600, y: 100, label: 'ISRO', color: '#FF9933' },
                  { x: 150, y: 300, label: 'IIT', color: '#002147' },
                  { x: 650, y: 300, label: 'HAL', color: '#002147' },
                  { x: 300, y: 50, label: 'Research', color: '#ECECEC' },
                  { x: 500, y: 50, label: 'Industry', color: '#ECECEC' },
                  { x: 300, y: 350, label: 'Academia', color: '#ECECEC' },
                  { x: 500, y: 350, label: 'Defense', color: '#ECECEC' }
                ].map((node, index) => (
                  <g key={index}>
                    <motion.line
                      x1="400"
                      y1="200"
                      x2={node.x}
                      y2={node.y}
                      stroke="#e5e7eb"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 1.3 + index * 0.1 }}
                    />
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="25"
                      fill={node.color}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={node.color === '#ECECEC' ? '#374151' : 'white'}
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Interactive Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg text-center"
              >
                <p className="font-medium text-gray-700 mb-1">Interactive Knowledge Graph</p>
                <p className="text-sm text-gray-500">Explore technology relationships</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-2 flex items-center space-x-1 text-drdo-navy hover:text-drdo-orange transition-colors text-sm"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>View Full Graph</span>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Dashboard