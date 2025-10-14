import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react'
import { cn, getScoreColor } from '../lib/utils'

const AnalyticsCard = ({ 
  title, 
  value, 
  subtitle, 
  trend, 
  trendValue, 
  icon: Icon, 
  type = 'default',
  className,
  children 
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-green-500" />
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-red-500" />
    return <Minus className="h-4 w-4 text-gray-400" />
  }

  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-600'
    if (trend === 'down') return 'text-red-600'
    return 'text-gray-500'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={cn("drdo-card group cursor-pointer", className)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {Icon && (
            <div className="p-2 bg-drdo-navy/10 rounded-lg group-hover:bg-drdo-navy/20 transition-colors duration-300">
              <Icon className="h-5 w-5 text-drdo-navy" />
            </div>
          )}
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
            {subtitle && (
              <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
            )}
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-1 text-gray-400 hover:text-drdo-navy transition-colors duration-200"
        >
          <Info className="h-4 w-4" />
        </motion.button>
      </div>

      {/* Main Content */}
      <div className="space-y-4">
        {/* Value Display */}
        {value !== undefined && (
          <div className="flex items-end space-x-2">
            <span className={cn(
              "text-3xl font-bold",
              type === 'score' ? getScoreColor(value) : "text-gray-900"
            )}>
              {value}
              {type === 'percentage' && '%'}
              {type === 'score' && '/100'}
            </span>
            
            {trend && trendValue && (
              <div className={cn("flex items-center space-x-1 text-sm", getTrendColor())}>
                {getTrendIcon()}
                <span className="font-medium">
                  {trendValue}
                  {type === 'percentage' && '%'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Custom Content */}
        {children && (
          <div className="mt-4">
            {children}
          </div>
        )}
      </div>

      {/* Progress Bar for TRL */}
      {type === 'trl' && value && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>TRL 1</span>
            <span>TRL 9</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(value / 9) * 100}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-2 rounded-full"
            />
          </div>
          <div className="text-center mt-2">
            <span className="text-sm font-medium text-gray-700">
              Technology Readiness Level {value}
            </span>
          </div>
        </div>
      )}

      {/* Circular Progress for Scores */}
      {type === 'circular' && value && (
        <div className="flex justify-center mt-4">
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-gray-200"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeLinecap="round"
                className={getScoreColor(value)}
                initial={{ strokeDasharray: "0 251.2" }}
                animate={{ strokeDasharray: `${(value / 100) * 251.2} 251.2` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={cn("text-lg font-bold", getScoreColor(value))}>
                {value}%
              </span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

// Specialized card components
export const ScoreCard = ({ title, score, subtitle, ...props }) => (
  <AnalyticsCard
    title={title}
    value={score}
    subtitle={subtitle}
    type="circular"
    {...props}
  />
)

export const TRLCard = ({ title, level, subtitle, ...props }) => (
  <AnalyticsCard
    title={title}
    value={level}
    subtitle={subtitle}
    type="trl"
    {...props}
  />
)

export const TrendCard = ({ title, value, trend, trendValue, icon, ...props }) => (
  <AnalyticsCard
    title={title}
    value={value}
    trend={trend}
    trendValue={trendValue}
    icon={icon}
    type="percentage"
    {...props}
  />
)

export default AnalyticsCard