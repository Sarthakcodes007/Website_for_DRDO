import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Shield, TrendingUp, MapPin, ChevronRight, ExternalLink, Calendar, User, Building } from 'lucide-react'
import { cn } from '../lib/utils'

const Tabs = ({ tabs, defaultTab = 0, className }) => {
  const [activeTab, setActiveTab] = useState(defaultTab)

  const tabIcons = {
    'Research Papers': FileText,
    'Patents': Shield,
    'Market Data': TrendingUp,
    'Indian Capabilities': MapPin
  }

  return (
    <div className={cn("w-full", className)}>
      {/* Tab Headers */}
      <div className="flex flex-wrap border-b border-gray-200 mb-6">
        {tabs.map((tab, index) => {
          const Icon = tabIcons[tab.label] || FileText
          return (
            <motion.button
              key={index}
              onClick={() => setActiveTab(index)}
              className={cn(
                "flex items-center space-x-2 px-6 py-3 font-medium text-sm transition-all duration-200 relative",
                activeTab === index
                  ? "text-drdo-navy border-b-2 border-drdo-orange"
                  : "text-gray-600 hover:text-drdo-navy hover:bg-gray-50"
              )}
              whileHover={{ y: -1 }}
              whileTap={{ y: 0 }}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              {tab.count && (
                <span className="bg-drdo-orange/10 text-drdo-orange text-xs px-2 py-1 rounded-full">
                  {tab.count}
                </span>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {tabs[activeTab]?.content}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// Content components for different tab types
export const ResearchPapersContent = ({ papers }) => (
  <div className="space-y-4">
    {papers.map((paper, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="drdo-card hover:shadow-lg transition-shadow duration-300 group"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 group-hover:text-drdo-navy transition-colors">
              {paper.title}
            </h4>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {paper.abstract}
            </p>
            
            <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <User className="h-3 w-3" />
                <span>{paper.authors}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{paper.year}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Building className="h-3 w-3" />
                <span>{paper.journal}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <span className={cn(
              "px-2 py-1 rounded-full text-xs font-medium",
              paper.impact === 'High' ? "bg-green-100 text-green-800" :
              paper.impact === 'Medium' ? "bg-yellow-100 text-yellow-800" :
              "bg-gray-100 text-gray-800"
            )}>
              {paper.impact} Impact
            </span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-gray-400 hover:text-drdo-navy transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
)

export const PatentsContent = ({ patents }) => (
  <div className="space-y-4">
    {patents.map((patent, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="drdo-card hover:shadow-lg transition-shadow duration-300 group"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="h-4 w-4 text-drdo-orange" />
              <span className="text-xs font-medium text-drdo-orange">
                {patent.number}
              </span>
            </div>
            
            <h4 className="font-semibold text-gray-900 group-hover:text-drdo-navy transition-colors">
              {patent.title}
            </h4>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {patent.description}
            </p>
            
            <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <User className="h-3 w-3" />
                <span>{patent.inventors}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>Filed: {patent.filedDate}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <span className={cn(
              "px-2 py-1 rounded-full text-xs font-medium",
              patent.status === 'Granted' ? "bg-green-100 text-green-800" :
              patent.status === 'Pending' ? "bg-yellow-100 text-yellow-800" :
              "bg-gray-100 text-gray-800"
            )}>
              {patent.status}
            </span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-gray-400 hover:text-drdo-navy transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
)

export const MarketDataContent = ({ marketData }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {marketData.map((data, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="drdo-card"
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-900">{data.metric}</h4>
          <TrendingUp className="h-5 w-5 text-drdo-orange" />
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Current Value</span>
            <span className="font-bold text-lg text-drdo-navy">{data.currentValue}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Growth Rate</span>
            <span className={cn(
              "font-medium",
              data.growth.startsWith('+') ? "text-green-600" : "text-red-600"
            )}>
              {data.growth}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Forecast (2030)</span>
            <span className="font-medium text-gray-900">{data.forecast}</span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500">{data.source}</p>
        </div>
      </motion.div>
    ))}
  </div>
)

export const IndianCapabilitiesContent = ({ capabilities }) => (
  <div className="space-y-6">
    {capabilities.map((capability, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="drdo-card"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-drdo-orange/10 rounded-lg">
              <MapPin className="h-5 w-5 text-drdo-orange" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">{capability.organization}</h4>
              <p className="text-sm text-gray-600">{capability.location}</p>
            </div>
          </div>
          
          <span className={cn(
            "px-3 py-1 rounded-full text-xs font-medium",
            capability.readiness === 'High' ? "bg-green-100 text-green-800" :
            capability.readiness === 'Medium' ? "bg-yellow-100 text-yellow-800" :
            "bg-red-100 text-red-800"
          )}>
            {capability.readiness} Readiness
          </span>
        </div>
        
        <p className="text-sm text-gray-700 mb-4">{capability.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Key Strengths</h5>
            <ul className="space-y-1">
              {capability.strengths.map((strength, i) => (
                <li key={i} className="flex items-center space-x-2 text-sm text-gray-600">
                  <ChevronRight className="h-3 w-3 text-drdo-orange" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Current Projects</h5>
            <ul className="space-y-1">
              {capability.projects.map((project, i) => (
                <li key={i} className="flex items-center space-x-2 text-sm text-gray-600">
                  <ChevronRight className="h-3 w-3 text-drdo-orange" />
                  <span>{project}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Collaboration</h5>
            <ul className="space-y-1">
              {capability.collaborations.map((collab, i) => (
                <li key={i} className="flex items-center space-x-2 text-sm text-gray-600">
                  <ChevronRight className="h-3 w-3 text-drdo-orange" />
                  <span>{collab}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
)

export default Tabs