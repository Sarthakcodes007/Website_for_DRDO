const mockTechnologies = {
  "Ultra-Wideband Radar": {
    name: "Ultra-Wideband Radar",
    description: "Advanced radar technology for high-resolution imaging and detection capabilities with enhanced penetration through various materials.",
    indigenousFeasibility: 78,
    technologyReadiness: 6,
    marketTrend: [65, 72, 68, 75, 82, 78, 85, 89, 92, 88, 94, 97],
    researchPapers: [
      {
        title: "Ultra-Wideband Radar Systems for Defense Applications",
        authors: "Dr. Rajesh Kumar, Dr. Priya Sharma",
        journal: "IEEE Transactions on Aerospace and Electronic Systems",
        year: 2023,
        citations: 45,
        relevance: 95
      },
      {
        title: "Signal Processing Techniques for UWB Radar",
        authors: "Prof. Amit Singh, Dr. Neha Gupta",
        journal: "Journal of Defense Technology",
        year: 2023,
        citations: 32,
        relevance: 88
      },
      {
        title: "Ground Penetrating UWB Radar for Military Applications",
        authors: "Dr. Suresh Patel, Dr. Kavita Jain",
        journal: "Defense Science Journal",
        year: 2022,
        citations: 67,
        relevance: 92
      }
    ],
    patents: [
      {
        title: "Ultra-Wideband Antenna Array for Radar Applications",
        inventors: "Rajesh Kumar, Amit Verma",
        patentNumber: "IN202341025678",
        filingDate: "2023-03-15",
        status: "Granted",
        assignee: "DRDO"
      },
      {
        title: "Signal Processing Method for UWB Radar Systems",
        inventors: "Priya Sharma, Neha Gupta",
        patentNumber: "IN202341034567",
        filingDate: "2023-05-20",
        status: "Published",
        assignee: "IIT Delhi"
      }
    ],
    marketData: {
      globalMarketSize: "2.8B USD",
      indianMarketSize: "180M USD",
      growthRate: "12.5%",
      keyPlayers: ["Lockheed Martin", "Raytheon", "BEL", "Tata Advanced Systems"],
      applications: ["Border Surveillance", "Anti-Drone Systems", "Ground Penetrating Radar"]
    },
    indianCapabilities: [
      {
        organization: "Defence Research and Development Organisation (DRDO)",
        capability: "Advanced radar signal processing and antenna design",
        readiness: "High",
        location: "Bangalore, Hyderabad"
      },
      {
        organization: "Bharat Electronics Limited (BEL)",
        capability: "Manufacturing and system integration",
        readiness: "Medium",
        location: "Bangalore, Pune"
      },
      {
        organization: "Indian Institute of Science (IISc)",
        capability: "Research and development in UWB technologies",
        readiness: "High",
        location: "Bangalore"
      }
    ]
  }
}

const chartData = {
  sCurve: {
    labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    data: [15, 25, 45, 65, 78, 85, 90]
  },
  hypeCurve: {
    phases: [
      { name: 'Innovation Trigger', value: 10, year: 2020 },
      { name: 'Peak of Inflated Expectations', value: 85, year: 2021 },
      { name: 'Trough of Disillusionment', value: 35, year: 2022 },
      { name: 'Slope of Enlightenment', value: 60, year: 2023 },
      { name: 'Plateau of Productivity', value: 80, year: 2024 }
    ]
  },
  marketSize: {
    years: ['2020', '2021', '2022', '2023', '2024', '2025E'],
    global: [1.8, 2.1, 2.4, 2.8, 3.2, 3.7],
    india: [95, 120, 145, 180, 220, 270]
  },
  signalAnalysis: {
    patents: { trend: 'increasing', strength: 85 },
    publications: { trend: 'stable', strength: 72 },
    funding: { trend: 'increasing', strength: 68 },
    startups: { trend: 'increasing', strength: 45 }
  }
}

const knowledgeGraphData = {
  nodes: [
    { id: 'uwb-radar', label: 'Ultra-Wideband Radar', type: 'technology', size: 30 },
    { id: 'drdo', label: 'DRDO', type: 'organization', size: 25 },
    { id: 'bel', label: 'BEL', type: 'organization', size: 20 },
    { id: 'iisc', label: 'IISc', type: 'organization', size: 18 },
    { id: 'signal-processing', label: 'Signal Processing', type: 'capability', size: 15 },
    { id: 'antenna-design', label: 'Antenna Design', type: 'capability', size: 15 },
    { id: 'manufacturing', label: 'Manufacturing', type: 'capability', size: 12 },
    { id: 'border-surveillance', label: 'Border Surveillance', type: 'application', size: 14 },
    { id: 'anti-drone', label: 'Anti-Drone Systems', type: 'application', size: 12 }
  ],
  links: [
    { source: 'uwb-radar', target: 'drdo', strength: 0.9 },
    { source: 'uwb-radar', target: 'bel', strength: 0.7 },
    { source: 'uwb-radar', target: 'iisc', strength: 0.8 },
    { source: 'drdo', target: 'signal-processing', strength: 0.9 },
    { source: 'drdo', target: 'antenna-design', strength: 0.8 },
    { source: 'bel', target: 'manufacturing', strength: 0.9 },
    { source: 'uwb-radar', target: 'border-surveillance', strength: 0.8 },
    { source: 'uwb-radar', target: 'anti-drone', strength: 0.7 }
  ]
}

const dashboardStats = {
  totalTechnologies: 1247,
  activeProjects: 89,
  researchPapers: 3456,
  patents: 892,
  collaborations: 156
}

// Create the main mockData object with technologies array
export const mockData = {
  technologies: [
    {
      name: "Ultra-Wideband Radar",
      description: "Advanced radar technology for high-resolution imaging and detection capabilities with enhanced penetration through various materials.",
      category: "Defense Systems",
      priority: "High",
      indigenousFeasibility: 78,
      trl: 6,
      marketTrend: { direction: "Upward", percentage: "+15%" },
      researchPapers: [
        {
          title: "Ultra-Wideband Radar Systems for Defense Applications",
          abstract: "Comprehensive study on UWB radar implementation for military surveillance and reconnaissance applications.",
          authors: "Dr. Rajesh Kumar, Dr. Priya Sharma",
          journal: "IEEE Transactions on Aerospace and Electronic Systems",
          year: 2023,
          impact: "High"
        },
        {
          title: "Signal Processing Techniques for UWB Radar",
          abstract: "Advanced algorithms for processing ultra-wideband radar signals in complex environments.",
          authors: "Prof. Amit Singh, Dr. Neha Gupta",
          journal: "Journal of Defense Technology",
          year: 2023,
          impact: "Medium"
        },
        {
          title: "Ground Penetrating UWB Radar for Military Applications",
          abstract: "Development of ground-penetrating radar systems using ultra-wideband technology for defense purposes.",
          authors: "Dr. Suresh Patel, Dr. Kavita Jain",
          journal: "Defense Science Journal",
          year: 2022,
          impact: "High"
        }
      ],
      patents: [
        {
          title: "Ultra-Wideband Antenna Array for Radar Applications",
          description: "Novel antenna array design optimized for ultra-wideband radar systems with enhanced directivity.",
          inventors: "Rajesh Kumar, Amit Verma",
          number: "IN202341025678",
          filedDate: "2023-03-15",
          status: "Granted"
        },
        {
          title: "Signal Processing Method for UWB Radar Systems",
          description: "Advanced signal processing algorithms for improving detection accuracy in UWB radar systems.",
          inventors: "Priya Sharma, Neha Gupta",
          number: "IN202341034567",
          filedDate: "2023-05-20",
          status: "Pending"
        }
      ],
      marketData: [
        {
          metric: "Global Market Size",
          currentValue: "$2.8B USD",
          growth: "+12.5%",
          forecast: "$4.2B USD",
          source: "Defense Market Research 2024"
        },
        {
          metric: "Indian Market Size",
          currentValue: "₹1,500 Cr",
          growth: "+18.2%",
          forecast: "₹2,800 Cr",
          source: "DRDO Market Analysis 2024"
        },
        {
          metric: "Patent Filings",
          currentValue: "245",
          growth: "+22%",
          forecast: "380",
          source: "IP Intelligence Report 2024"
        },
        {
          metric: "R&D Investment",
          currentValue: "₹850 Cr",
          growth: "+15%",
          forecast: "₹1,200 Cr",
          source: "Technology Investment Tracker 2024"
        }
      ],
      indianCapabilities: [
        {
          organization: "Defence Research and Development Organisation (DRDO)",
          location: "Bangalore, Hyderabad",
          description: "Leading research in advanced radar technologies with focus on indigenous development of UWB systems.",
          readiness: "High",
          strengths: ["Signal Processing", "Antenna Design", "System Integration"],
          projects: ["Project AURA", "Advanced Radar Systems", "UWB Development Program"],
          collaborations: ["IIT Network", "Private Industry", "International Partners"]
        },
        {
          organization: "Bharat Electronics Limited (BEL)",
          location: "Bangalore, Pune, Chennai",
          description: "Manufacturing and system integration capabilities for radar systems with established production lines.",
          readiness: "Medium",
          strengths: ["Manufacturing", "Quality Control", "System Testing"],
          projects: ["Radar Production Line", "Export Programs", "Technology Transfer"],
          collaborations: ["DRDO", "HAL", "International OEMs"]
        },
        {
          organization: "Indian Institute of Science (IISc)",
          location: "Bangalore",
          description: "Advanced research in UWB technologies, signal processing, and antenna design with strong academic foundation.",
          readiness: "High",
          strengths: ["Research", "Innovation", "Talent Development"],
          projects: ["UWB Research Program", "Industry Collaboration", "PhD Programs"],
          collaborations: ["DRDO", "Industry Partners", "Global Universities"]
        }
      ]
    }
  ],
  chartData,
  knowledgeGraphData,
  dashboardStats
}

// Export individual components for backward compatibility
export { mockTechnologies, chartData, knowledgeGraphData, dashboardStats }