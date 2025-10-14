import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Mic, X } from 'lucide-react'
import { cn } from '../lib/utils'

const SearchBar = ({ onSearch, placeholder = "Enter technology name (e.g., Ultra-Wideband Radar)", className }) => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const handleClear = () => {
    setQuery('')
    setIsFocused(false)
  }

  const suggestions = [
    'Ultra-Wideband Radar',
    'Quantum Computing',
    'Artificial Intelligence',
    'Hypersonic Technology',
    'Cyber Security',
    'Satellite Communication'
  ]

  return (
    <div className={cn("relative w-full max-w-2xl mx-auto", className)}>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative"
      >
        <div className={cn(
          "relative flex items-center bg-white rounded-xl shadow-drdo transition-all duration-300",
          isFocused && "shadow-drdo-lg ring-2 ring-drdo-navy/20"
        )}>
          <Search className="absolute left-4 h-5 w-5 text-gray-400" />
          
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder={placeholder}
            className="w-full pl-12 pr-20 py-4 text-gray-900 placeholder-gray-500 bg-transparent rounded-xl focus:outline-none text-lg"
          />
          
          <div className="absolute right-2 flex items-center space-x-2">
            {query && (
              <motion.button
                type="button"
                onClick={handleClear}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="h-4 w-4" />
              </motion.button>
            )}
            
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-gray-400 hover:text-drdo-orange transition-colors duration-200"
            >
              <Mic className="h-4 w-4" />
            </motion.button>
            
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!query.trim()}
              className={cn(
                "px-6 py-2 rounded-lg font-medium transition-all duration-300",
                query.trim() 
                  ? "bg-drdo-navy text-white hover:bg-opacity-90" 
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              )}
            >
              Search
            </motion.button>
          </div>
        </div>

        {/* Search Suggestions */}
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-drdo-lg border border-gray-100 z-50"
          >
            <div className="p-4">
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                Popular Technologies
              </h4>
              <div className="space-y-1">
                {suggestions.map((suggestion, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => {
                      setQuery(suggestion)
                      onSearch(suggestion)
                      setIsFocused(false)
                    }}
                    whileHover={{ backgroundColor: '#f8fafc' }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-drdo-navy rounded-md transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Search className="h-4 w-4 text-gray-400" />
                    <span>{suggestion}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </motion.form>

      {/* Search Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-4 text-center"
      >
        <p className="text-sm text-gray-600">
          Search for technologies, research areas, or defense applications
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {['AI/ML', 'Quantum Tech', 'Radar Systems', 'Cyber Security'].map((tag, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setQuery(tag)
                onSearch(tag)
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-3 py-1 text-xs bg-drdo-ash text-drdo-navy rounded-full hover:bg-drdo-orange hover:text-white transition-all duration-200"
            >
              {tag}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default SearchBar