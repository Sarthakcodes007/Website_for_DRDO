import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, LineChart, PieChart, TrendingUp, Activity, Zap } from 'lucide-react'
import { cn } from '../lib/utils'

const ChartPlaceholder = ({ 
  type = 'line', 
  title, 
  height = 'h-64', 
  className,
  data,
  showLegend = true 
}) => {
  const getChartIcon = () => {
    switch (type) {
      case 'bar': return BarChart3
      case 'pie': return PieChart
      case 'trend': return TrendingUp
      case 'activity': return Activity
      case 'signal': return Zap
      default: return LineChart
    }
  }

  const Icon = getChartIcon()

  const renderLineChart = () => (
    <svg className="w-full h-full" viewBox="0 0 400 200">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#002147', stopOpacity: 0.3 }} />
          <stop offset="100%" style={{ stopColor: '#002147', stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      
      {/* Grid lines */}
      <g stroke="#e5e7eb" strokeWidth="1" opacity="0.5">
        {[0, 1, 2, 3, 4].map(i => (
          <line key={i} x1="0" y1={i * 40} x2="400" y2={i * 40} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => (
          <line key={i} x1={i * 33.33} y1="0" x2={i * 33.33} y2="200" />
        ))}
      </g>
      
      {/* Data line */}
      <motion.path
        d="M 0 150 Q 50 120 100 130 T 200 100 T 300 80 T 400 60"
        fill="url(#lineGradient)"
        stroke="#002147"
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      
      {/* Data points */}
      {[0, 100, 200, 300, 400].map((x, i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={150 - i * 20}
          r="4"
          fill="#FF9933"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: i * 0.2 }}
        />
      ))}
    </svg>
  )

  const renderBarChart = () => (
    <svg className="w-full h-full" viewBox="0 0 400 200">
      {/* Grid lines */}
      <g stroke="#e5e7eb" strokeWidth="1" opacity="0.5">
        {[0, 1, 2, 3, 4].map(i => (
          <line key={i} x1="0" y1={i * 40} x2="400" y2={i * 40} />
        ))}
      </g>
      
      {/* Bars */}
      {[60, 80, 120, 90, 140, 100, 160].map((height, i) => (
        <motion.rect
          key={i}
          x={i * 50 + 20}
          y={200 - height}
          width="30"
          height={height}
          fill={i % 2 === 0 ? '#002147' : '#FF9933'}
          initial={{ height: 0, y: 200 }}
          animate={{ height, y: 200 - height }}
          transition={{ duration: 1, delay: i * 0.1 }}
        />
      ))}
    </svg>
  )

  const renderPieChart = () => (
    <svg className="w-full h-full" viewBox="0 0 200 200">
      <motion.circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#002147"
        strokeWidth="20"
        strokeDasharray="150 350"
        initial={{ strokeDasharray: "0 500" }}
        animate={{ strokeDasharray: "150 350" }}
        transition={{ duration: 1.5 }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#FF9933"
        strokeWidth="20"
        strokeDasharray="100 400"
        strokeDashoffset="-150"
        initial={{ strokeDasharray: "0 500" }}
        animate={{ strokeDasharray: "100 400" }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#ECECEC"
        strokeWidth="20"
        strokeDasharray="250 250"
        strokeDashoffset="-250"
        initial={{ strokeDasharray: "0 500" }}
        animate={{ strokeDasharray: "250 250" }}
        transition={{ duration: 1.5, delay: 0.6 }}
      />
    </svg>
  )

  const renderChart = () => {
    switch (type) {
      case 'bar': return renderBarChart()
      case 'pie': return renderPieChart()
      default: return renderLineChart()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn("drdo-card", className)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-drdo-navy/10 rounded-lg">
            <Icon className="h-5 w-5 text-drdo-navy" />
          </div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-500">Live</span>
        </div>
      </div>

      {/* Chart Area */}
      <div className={cn("relative", height)}>
        {renderChart()}
        
        {/* Overlay for interactivity */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg"
          >
            <p className="text-sm font-medium text-gray-700">Interactive Chart</p>
            <p className="text-xs text-gray-500">Click to explore data</p>
          </motion.div>
        </div>
      </div>

      {/* Legend */}
      {showLegend && (
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-drdo-navy rounded-full"></div>
            <span className="text-gray-600">Primary Data</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-drdo-orange rounded-full"></div>
            <span className="text-gray-600">Secondary Data</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-drdo-ash rounded-full"></div>
            <span className="text-gray-600">Projected</span>
          </div>
        </div>
      )}
    </motion.div>
  )
}

// Specialized chart components
export const SCurveChart = ({ title = "S-Curve Analysis", ...props }) => (
  <ChartPlaceholder
    type="line"
    title={title}
    {...props}
  />
)

export const HypeCurveChart = ({ title = "Hype Cycle", ...props }) => (
  <ChartPlaceholder
    type="trend"
    title={title}
    {...props}
  />
)

export const MarketSizeChart = ({ title = "Market Size Projection", ...props }) => (
  <ChartPlaceholder
    type="bar"
    title={title}
    {...props}
  />
)

export const SignalAnalysisChart = ({ title = "Signal Analysis", ...props }) => (
  <ChartPlaceholder
    type="signal"
    title={title}
    {...props}
  />
)

export default ChartPlaceholder