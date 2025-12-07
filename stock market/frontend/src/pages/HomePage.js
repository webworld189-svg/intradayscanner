import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate();
  const [trendingStocks, setTrendingStocks] = useState([]);
  const [trendingCrypto, setTrendingCrypto] = useState([]);
  const [marketIndices, setMarketIndices] = useState({});

  useEffect(() => {
    // Load trending data (you can customize this)
    loadTrendingData();
  }, []);

  const loadTrendingData = async () => {
    // Placeholder - customize based on your needs
    setTrendingStocks([
      { symbol: 'AAPL', name: 'Apple Inc.', price: 175.50, change: 2.5 },
      { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.30, change: -1.2 },
      { symbol: 'MSFT', name: 'Microsoft', price: 380.20, change: 1.8 }
    ]);
    
    setTrendingCrypto([
      { symbol: 'BTC', name: 'Bitcoin', price: 43250.00, change: 3.2 },
      { symbol: 'ETH', name: 'Ethereum', price: 2650.00, change: 2.1 }
    ]);
  };

  const handleGetStarted = () => {
    navigate('/chat');
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            📈 Stock Market AI Chatbot
          </h1>
          <p className="hero-subtitle">
            Your Personal Financial Assistant
          </p>
          <p className="hero-description">
            Get real-time market analysis, predictions, and insights for stocks, crypto, and global markets
          </p>
          <button className="cta-button" onClick={handleGetStarted}>
            Get Started
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered Analysis</h3>
            <p>Get intelligent insights and predictions powered by advanced AI</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-Time Data</h3>
            <p>Access real-time stock prices, crypto rates, and market data</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Support & Resistance</h3>
            <p>Automatic calculation of key price levels and breakout probabilities</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Chart Analysis</h3>
            <p>Upload chart screenshots for AI-powered pattern recognition</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Global Markets</h3>
            <p>US stocks, Indian markets (NSE/BSE), and cryptocurrencies</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📰</div>
            <h3>News Sentiment</h3>
            <p>Real-time news analysis with sentiment scoring</p>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="trending-section">
        <h2 className="section-title">Trending Now</h2>
        <div className="trending-grid">
          <div className="trending-card">
            <h3>📈 Top Stocks</h3>
            <div className="trending-list">
              {trendingStocks.map((stock, idx) => (
                <div key={idx} className="trending-item">
                  <span className="symbol">{stock.symbol}</span>
                  <span className="price">${stock.price}</span>
                  <span className={`change ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                    {stock.change >= 0 ? '+' : ''}{stock.change}%
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="trending-card">
            <h3>💰 Top Crypto</h3>
            <div className="trending-list">
              {trendingCrypto.map((crypto, idx) => (
                <div key={idx} className="trending-item">
                  <span className="symbol">{crypto.symbol}</span>
                  <span className="price">${crypto.price.toLocaleString()}</span>
                  <span className={`change ${crypto.change >= 0 ? 'positive' : 'negative'}`}>
                    {crypto.change >= 0 ? '+' : ''}{crypto.change}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Start Trading Smarter?</h2>
        <p>Ask me anything about stocks, crypto, or markets</p>
        <button className="cta-button" onClick={handleGetStarted}>
          Start Chatting
        </button>
      </section>
    </div>
  );
}

export default HomePage;

