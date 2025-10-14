// pages/Dashboard.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import {
  Home,
  Settings,
  BarChart2,
  LogOut,
  ArrowLeft,
  Download,
  Share2,
  Bookmark,
  TrendingUp,
  Search,
  NewspaperIcon,
  Check,
} from "lucide-react";
import AnalyticsCard from "../components/AnalyticsCard";
import Footer from "../components/Footer";
import {
  SCurveChart,
  HypeCurveChart,
  MarketSizeChart,
  SignalAnalysisChart,
} from "../components/ChartPlaceholder";
import { mockData } from "../lib/mockData";
import { getScoreColor, getTRLColor } from "../lib/utils";
import News from "./News";
import Feasibility from "./Feasibility";

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedPage, setSelectedPage] = useState("search"); // search, analytics, news, feasibility

  const featuredTechnologies = [
    "Ultra-Wideband Radar",
    "Quantum Computing",
    "AI Surveillance",
    "Hypersonic Propulsion",
  ];

  const handleSearch = (query) => {
    if (!query.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const tech =
        mockData.technologies.find((t) =>
          t.name.toLowerCase().includes(query.toLowerCase())
        ) || mockData.technologies[0];
      setSelectedTech(tech);
      setSelectedPage("analytics");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-[#001540] text-white flex flex-col">
          <div className="p-6 text-2xl font-bold border-b border-white/20">Dashboard</div>
          <nav className="flex-1 px-4 py-6 space-y-2">
            <button
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-drdo-orange/90 transition"
              onClick={() => {
                setSelectedPage("search");
                setSelectedTech(null);
              }}
            >
              <Search className="h-5 w-5" />
              <span>Search</span>
            </button>
            <button
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-drdo-orange/90 transition"
              onClick={() => setSelectedPage("news")}
            >
              <NewspaperIcon className="h-5 w-5" />
              <span>News</span>
            </button>
            <button
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-drdo-orange/90 transition"
              onClick={() => setSelectedPage("feasibility")}
            >
              <Check className="h-5 w-5" />
              <span>Feasibility</span>
            </button>
          </nav>
          <div className="p-4 border-t border-white/20">
            <button className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white">
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-8 py-8">
          <div className="min-h-[calc(100vh-64px)] flex flex-col">
            {/* Search Section */}
            {selectedPage === "search" && !loading && !selectedTech && (
              <div className="flex flex-1 justify-center items-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="w-full max-w-2xl text-center"
                >
                  <h1 className="text-4xl font-bold text-drdo-navy mb-6">
                    Search for Emerging <span className="text-drdo-orange">Technologies</span>
                  </h1>
                  <div className="flex w-full">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search for technologies (e.g., Ultra-Wideband Radar)"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-drdo-orange"
                    />
                    <button
                      onClick={() => handleSearch(searchQuery)}
                      className="px-6 py-3 bg-drdo-orange text-white font-semibold rounded-r-lg hover:bg-drdo-orange/90 transition"
                    >
                      Search
                    </button>
                  </div>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    {featuredTechnologies.map((tech, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSearch(tech)}
                        className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-drdo-navy hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        {tech}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="flex items-center justify-center flex-1">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 border-4 border-drdo-orange border-t-transparent rounded-full"
                />
              </div>
            )}

            {/* Analytics Section */}
            {selectedPage === "analytics" && selectedTech && !loading && (
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between mb-6">
                  <motion.button
                    whileHover={{ x: -5 }}
                    onClick={() => setSelectedPage("search")}
                    className="flex items-center space-x-2 text-gray-600 hover:text-drdo-navy transition-colors"
                  >
                    <ArrowLeft className="h-5 w-5" />
                    <span>Back to Search</span>
                  </motion.button>
                  <div className="flex items-center space-x-3">
                    <button className="p-2 text-gray-600 hover:text-drdo-navy">
                      <Bookmark className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-drdo-navy">
                      <Share2 className="h-5 w-5" />
                    </button>
                    <button className="flex items-center space-x-2 bg-drdo-navy text-white px-4 py-2 rounded-lg hover:bg-drdo-navy/90">
                      <Download className="h-4 w-4" />
                      <span>Export</span>
                    </button>
                  </div>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedTech.name}</h1>
                <p className="text-gray-600 mb-6">{selectedTech.description}</p>

                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 ml-4">
                  <AnalyticsCard
                    type="circular"
                    title="Indigenous Feasibility Score"
                    value={selectedTech.indigenousFeasibility}
                    maxValue={100}
                    color={getScoreColor(selectedTech.indigenousFeasibility)}
                    subtitle="Based on current capabilities"
                  />
                  <AnalyticsCard
                    type="progress"
                    title="Technology Readiness Level"
                    value={selectedTech.trl}
                    maxValue={9}
                    color={getTRLColor(selectedTech.trl)}
                    subtitle={`TRL ${selectedTech.trl}/9`}
                  />
                  <AnalyticsCard
                    type="trend"
                    title="Market Trend"
                    value={selectedTech.marketTrend.direction}
                    trend={selectedTech.marketTrend.percentage}
                    subtitle="12-month projection"
                    icon={TrendingUp}
                  />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 ml-4">
                  <SCurveChart height="h-80" />
                  <HypeCurveChart height="h-80" />
                  <MarketSizeChart height="h-80" />
                  <SignalAnalysisChart height="h-80" />
                </div>
              </div>
            )}

            {/* News Section */}
            {selectedPage === "news" && <News />}

            {/* Feasibility Placeholder */}
            {selectedPage === "feasibility" && <Feasibility />}

          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Dashboard;
