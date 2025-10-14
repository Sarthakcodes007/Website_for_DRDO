import React, { useState } from "react"
import { motion } from "framer-motion"
import { Search } from "lucide-react"

const SearchBar = ({ onSearch, placeholder = "Search...", className = "" }) => {
  const [query, setQuery] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) onSearch(query.trim())
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={`relative flex items-center max-w-2xl mx-auto bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full shadow-md overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Search Icon */}
      <div className="absolute left-4 text-gray-400">
        <Search className="h-5 w-5" />
      </div>

      {/* Input */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full py-3 pl-12 pr-20 bg-transparent outline-none text-gray-800 placeholder-gray-400"
      />

      {/* Search Button */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute right-2 px-4 py-2 bg-drdo-navy text-white rounded-full text-sm font-medium hover:bg-drdo-orange transition-all duration-300"
      >
        Search
      </motion.button>
    </motion.form>
  )
}

export default SearchBar
