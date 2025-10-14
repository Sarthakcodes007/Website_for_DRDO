// pages/News.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

const mockUpdates = [
  {
    type: "Research Paper",
    title: "Ultra-Wideband Radar for Drone Detection",
    date: "2025-10-12",
    description:
      "Breakthrough in high-resolution radar imaging for detecting small drones in complex environments.",
  },
  {
    type: "Research Paper",
    title: "AI-Powered Hypersonic Propulsion Simulation",
    date: "2025-10-11",
    description:
      "A new simulation framework to accelerate hypersonic propulsion research.",
  },
  {
    type: "Patent",
    title: "Quantum Encryption Method",
    date: "2025-10-10",
    description:
      "Patent granted for a new quantum-based secure communication protocol.",
  },
  {
    type: "Patent",
    title: "Adaptive Drone Tracking Algorithm",
    date: "2025-10-09",
    description:
      "A method for dynamic drone path prediction using AI and sensor fusion.",
  },
  {
    type: "Media",
    title: "AI Surveillance in Smart Cities",
    date: "2025-10-08",
    description:
      "Media report highlights AI-based surveillance deployments worldwide.",
  },
  {
    type: "Media",
    title: "Defense Startups on the Rise",
    date: "2025-10-06",
    description:
      "Feature article covering innovative defense startups and their tech advancements.",
  },
  {
    type: "Investment",
    title: "Hypersonic Propulsion Startup Funding",
    date: "2025-10-07",
    description:
      "A startup focusing on hypersonic propulsion raised $50M in Series B funding.",
  },
  {
    type: "Investment",
    title: "Quantum Computing Venture Capital",
    date: "2025-10-05",
    description:
      "New funding rounds supporting quantum computing startups in India.",
  },
];

const categories = ["Research Paper", "Patent", "Media", "Investment"];

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredUpdates =
    selectedCategory === "All"
      ? mockUpdates
      : mockUpdates.filter((u) => u.type === selectedCategory);

  return (
    <div className="flex-1 px-8 py-8 min-h-[calc(100vh-64px)] bg-gray-50">
      <h2 className="text-3xl font-bold text-drdo-navy mb-6">
        Recent Updates
      </h2>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <button
          onClick={() => setSelectedCategory("All")}
          className={`px-4 py-2 rounded-full font-medium transition ${
            selectedCategory === "All"
              ? "bg-drdo-orange text-white shadow-lg"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-drdo-orange hover:text-white"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium transition ${
              selectedCategory === cat
                ? "bg-drdo-orange text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-drdo-orange hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Updates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUpdates.map((update, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white shadow-lg rounded-xl p-6 border-l-4 border-drdo-orange hover:shadow-2xl transition-all"
          >
            <span className="text-sm font-semibold text-gray-500">
              {update.type}
            </span>
            <h3 className="text-xl font-bold text-gray-900 mt-2 mb-1">
              {update.title}
            </h3>
            <p className="text-gray-600 text-sm mb-2">{update.date}</p>
            <p className="text-gray-700 text-sm">{update.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default News;
