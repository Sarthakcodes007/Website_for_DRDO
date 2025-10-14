# DRDO Technology Intelligence & Forecasting Platform

A modern web application built for the Defence Research and Development Organisation (DRDO) to provide comprehensive technology intelligence, forecasting, and analysis capabilities.

## 🚀 Features

### 🏠 Homepage
- **Professional DRDO-themed design** with Indian government emblem
- **Interactive hero section** with animated radar grid background
- **Advanced search functionality** with voice input and suggestions
- **Key metrics dashboard** displaying platform statistics
- **Featured technologies** with interactive cards
- **Responsive navigation** and footer

### 📊 Technology Dashboard
- **Deep-dive technology analysis** with comprehensive data visualization
- **Indigenous Feasibility Score** and Technology Readiness Level (TRL) tracking
- **Market trend analysis** and forecasting
- **Multi-tab content organization**:
  - Research Papers
  - Patents
  - Market Data
  - Indian Capabilities
- **Advanced analytics charts**:
  - S-Curve Analysis
  - Hype Cycle Tracking
  - Market Size Projections
  - Signal Analysis
- **Knowledge graph visualization**
- **Share and download functionality**

## 🛠 Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS with custom DRDO theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd drdo-tech-intelligence-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnalyticsCard.jsx
│   ├── ChartPlaceholder.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   └── Tabs.jsx
├── pages/              # Main application pages
│   ├── Home.jsx
│   └── Dashboard.jsx
├── lib/                # Utilities and data
│   ├── mockData.js
│   └── utils.js
├── assets/             # Static assets
│   ├── emblem.svg
│   └── radar-grid.svg
├── styles/             # Global styles
│   └── globals.css
├── App.jsx             # Main application component
└── main.jsx           # Application entry point
```

## 🎨 Design System

### Colors
- **DRDO Navy**: `#002147` - Primary brand color
- **DRDO Orange**: `#FF9933` - Secondary accent color
- **DRDO Ash**: `#ECECEC` - Light background
- **DRDO White**: `#FFFFFF` - Pure white

### Typography
- **Primary Font**: Poppins (300, 400, 500, 600, 700)
- **Secondary Font**: Lato (300, 400, 700)

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience with all components
- **Tablet**: Adapted layouts with touch-friendly interactions
- **Mobile**: Streamlined interface with collapsible navigation

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is developed for DRDO under the Smart India Hackathon initiative.

## 🙏 Acknowledgments

- **DRDO** - For the opportunity and requirements
- **Smart India Hackathon** - For the platform and support
- **Indian Government** - For the emblem and design guidelines

---

**Built with ❤️ for DRDO Technology Intelligence**