import React from 'react';
import { FaChartLine, FaMapMarkerAlt, FaExchangeAlt, FaLeaf, FaBolt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: <FaChartLine className="text-4xl" />,
      title: 'Demand Forecasting',
      description: 'Predict electricity demand using ML models (LSTM, XGBoost, ARIMA)',
      link: '/prediction'
    },
    {
      icon: <FaMapMarkerAlt className="text-4xl" />,
      title: 'Geospatial Analysis',
      description: 'Identify suitable locations for renewable energy infrastructure',
      link: '/geospatial'
    },
    {
      icon: <FaExchangeAlt className="text-4xl" />,
      title: 'Smart Distribution',
      description: 'Optimize electricity allocation based on demand and priorities',
      link: '/distribution'
    },
    {
      icon: <FaLeaf className="text-4xl" />,
      title: 'Renewable Planning',
      description: 'Plan solar, wind, and hydro power plant expansion',
      link: '/geospatial'
    },
    {
      icon: <FaBolt className="text-4xl" />,
      title: 'Grid Analysis',
      description: 'Monitor grid health and capacity utilization',
      link: '/distribution'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">AI-Based Power Planning System</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Intelligent electricity demand prediction and renewable energy infrastructure planning for balanced power distribution across India
          </p>
          <Link to="/prediction" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block">
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Key Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((feature, idx) => (
              <Link
                key={idx}
                to={feature.link}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
              >
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* System Modules */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">System Modules</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Data Collection & Preprocessing',
                items: ['Historical consumption data', 'Weather data', 'Land-use data', 'Industrial statistics']
              },
              {
                title: 'ML Prediction Module',
                items: ['LSTM models', 'XGBoost', 'ARIMA', 'Ensemble methods']
              },
              {
                title: 'Geospatial Analysis',
                items: ['Location identification', 'Renewable suitability', 'Land availability', 'Grid optimization']
              },
              {
                title: 'Distribution Planning',
                items: ['Demand allocation', 'Grid health monitoring', 'Loss minimization', 'Reliability analysis']
              },
            ].map((module, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{module.title}</h3>
                <ul className="space-y-2">
                  {module.items.map((item, i) => (
                    <li key={i} className="text-gray-600 flex items-center">
                      <span className="text-blue-600 mr-2">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Expected Outcomes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              'Accurate future electricity demand forecasting',
              'Increased electricity generation capacity',
              'Balanced power distribution across regions',
              'Reduced rural electricity shortages',
              'Optimized renewable energy utilization',
              'Reduced grid overload and electricity lag'
            ].map((outcome, idx) => (
              <div key={idx} className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <p className="text-gray-800 font-semibold">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Technology Stack</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Backend</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Python</li>
                <li>Flask</li>
                <li>TensorFlow/Keras</li>
                <li>SQLAlchemy</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Frontend</h3>
              <ul className="space-y-2 text-gray-300">
                <li>React</li>
                <li>Tailwind CSS</li>
                <li>Recharts</li>
                <li>React Leaflet</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-400">ML Libraries</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Scikit-learn</li>
                <li>XGBoost</li>
                <li>GeoPandas</li>
                <li>Statsmodels</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">AI-Based Power Planning System for India</p>
          <p className="text-gray-400">Intelligent energy management using machine learning and geospatial analytics</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
