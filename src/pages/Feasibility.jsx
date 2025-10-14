// pages/Feasibility.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Loader2,
  Download,
  Building2,
  Beaker,
  Globe,
  AlertCircle,
  Cpu,
  LineChart,
  Layers,
  Microscope,
} from "lucide-react";

const Feasibility = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);

    // Simulated model response
    setTimeout(() => {
      setResult({
        tech: query,
        overallFeasibility: 82,
        trl: 6,
        domesticCapability: 74,
        rdMaturity: 68,
        institutions: [
          "DRDO ADE, Bengaluru",
          "IIT Madras - Advanced Propulsion Lab",
          "ISRO Propulsion Complex",
        ],
        industryPartners: ["HAL", "L&T Defence", "Godrej Aerospace"],
        dependencies: ["Advanced composite materials", "Cryogenic components"],
        summary:
          "High potential for indigenous development with moderate R&D maturity. Requires investment in material sciences and scaling industrial capacity.",
      });
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="p-8 flex flex-col items-center bg-gray-50 min-h-screen">
      {/* Header + Search */}
      <div className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-3xl font-bold text-drdo-navy mb-4">
          Feasibility Check for{" "}
          <span className="text-drdo-orange">Emerging Technologies</span>
        </h1>
        <div className="flex">
          <input
            type="text"
            placeholder="Enter a technology (e.g., Quantum Computing)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-drdo-orange focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-drdo-orange text-white font-semibold rounded-r-lg hover:bg-drdo-orange/90 transition"
          >
            Check
          </button>
        </div>
      </div>

      {/* --- 📊 National Technology Snapshot --- */}
      {!result && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl mt-12 mb-12"
        >
          {/* Overview Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {[
              { icon: Cpu, label: "Active DRDO Projects", value: "412+" },
              { icon: LineChart, label: "Avg TRL (India)", value: "5.6 / 9" },
              { icon: Microscope, label: "Emerging Domains", value: "56" },
              {
                icon: Layers,
                label: "Top Focus Areas",
                value: "AI, Quantum, Hypersonics",
              },
            ].map((metric, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl shadow-md border-l-4 border-drdo-orange flex flex-col items-center"
              >
                <metric.icon className="h-6 w-6 text-drdo-navy mb-2" />
                <h3 className="text-sm text-gray-500">{metric.label}</h3>
                <p className="text-xl font-bold text-drdo-navy">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Feasibility Factors */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              {
                title: "R&D Infrastructure",
                desc: "Strength of labs, universities and innovation hubs.",
              },
              {
                title: "Industrial Readiness",
                desc: "Manufacturing, supply chain, and private sector adoption.",
              },
              {
                title: "Government Support",
                desc: "Funding, policies, and mission-level programs.",
              },
              {
                title: "Market Potential",
                desc: "Demand across defense, civil, and export sectors.",
              },
            ].map((factor, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-drdo-navy mb-1">
                  {factor.title}
                </h4>
                <p className="text-gray-600 text-sm">{factor.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center mt-20">
          <Loader2 className="h-10 w-10 text-drdo-orange animate-spin mb-4" />
          <p className="text-gray-600">Assessing feasibility...</p>
        </div>
      )}

      {/* --- 📋 Results --- */}
      {result && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl"
        >
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            {[
              { title: "Feasibility Score", value: `${result.overallFeasibility}%` },
              { title: "TRL (India)", value: `Level ${result.trl}/9` },
              { title: "Domestic Capability", value: `${result.domesticCapability}%` },
              { title: "R&D Maturity", value: `${result.rdMaturity}%` },
            ].map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03 }}
                className="bg-white p-6 rounded-xl shadow border-l-4 border-drdo-orange text-center"
              >
                <h3 className="text-sm text-gray-500">{card.title}</h3>
                <p className="text-2xl font-bold text-drdo-navy mt-1">{card.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Detailed Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-drdo-navy mb-3">
                <Building2 className="h-5 w-5" /> Key Institutions
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {result.institutions.map((i, idx) => (
                  <li key={idx}>{i}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-drdo-navy mb-3">
                <Beaker className="h-5 w-5" /> Industry Involvement
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {result.industryPartners.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-drdo-navy mb-3">
                <AlertCircle className="h-5 w-5" /> Critical Dependencies
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {result.dependencies.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-drdo-navy mb-3">
                <Globe className="h-5 w-5" /> Summary
              </h3>
              <p className="text-gray-700">{result.summary}</p>
            </div>
          </div>

          {/* Export */}
          <div className="flex justify-center mt-10">
            <button className="flex items-center gap-2 bg-drdo-navy text-white px-5 py-3 rounded-lg hover:bg-drdo-navy/90">
              <Download className="h-4 w-4" /> Export Report
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Feasibility;
