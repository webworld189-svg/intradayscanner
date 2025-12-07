import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  loadIndices,
  loadRealGainers,
  loadRealLosers,
  loadPossibleGainers,
  loadPossibleLosers,
  loadHeatmap,
  loadFuturesOI,
  loadPrivateStrategyPrices,
  loadPrivateStrategyHistory,
  apiCallWithUser
} from './api';

// Helper Components
const StockCard = ({ stock, type }) => {
  const changeClass = parseFloat(stock.changePercent || 0) >= 0 ? 'positive' : 'negative';
  const changeSign = parseFloat(stock.changePercent || 0) >= 0 ? '+' : '';
  
  const formatNumber = (num) => {
    if (num >= 10000000) return (num / 10000000).toFixed(2) + 'Cr';
    if (num >= 100000) return (num / 100000).toFixed(2) + 'L';
    if (num >= 1000) return (num / 1000).toFixed(2) + 'K';
    return num.toString();
  };

  return (
    <div className="stock-card">
      <div className="stock-header">
        <div>
          <div className="stock-name">{stock.name || stock.symbol}</div>
          <div className="stock-category">{stock.category || 'UNKNOWN'}</div>
        </div>
      </div>
      <div className="stock-price">₹{parseFloat(stock.currentPrice || 0).toFixed(2)}</div>
      <div className={`stock-change ${changeClass}`}>
        {changeSign}{stock.changePercent || '0.00'}%
      </div>
      <div className="stock-details">
        <div className="stock-detail">
          <div className="stock-detail-label">Volume</div>
          <div className="stock-detail-value">{formatNumber(stock.volume || 0)}</div>
        </div>
        {stock.score && (
          <div className="stock-detail">
            <div className="stock-detail-label">Score</div>
            <div className="stock-detail-value">{stock.score}/100</div>
          </div>
        )}
        {stock.volumeSpike && (
          <div className="stock-detail">
            <div className="stock-detail-label">Vol. Spike</div>
            <div className="stock-detail-value">{stock.volumeSpike}x</div>
          </div>
        )}
        {stock.oiChange && (
          <div className="stock-detail">
            <div className="stock-detail-label">OI Change</div>
            <div className="stock-detail-value">{stock.oiChange}%</div>
          </div>
        )}
      </div>
      {stock.score && <div className="stock-score">Strategy Score: {stock.score}/100</div>}
    </div>
  );
};

// Strategy-based scanner section (FNO + CASH)
const StrategyScannerSection = ({ title, description, stocks, loading }) => {
  const [selectedStock, setSelectedStock] = useState(null);

  const formatNumber = (num) => {
    if (num >= 10000000) return (num / 10000000).toFixed(2) + 'Cr';
    if (num >= 100000) return (num / 100000).toFixed(2) + 'L';
    if (num >= 1000) return (num / 1000).toFixed(2) + 'K';
    return num.toString();
  };

  const StockRow = ({ stock, rank, badge }) => {
    const changeClass = parseFloat(stock.changePercent || 0) >= 0 ? 'positive' : 'negative';
    const changeSign = parseFloat(stock.changePercent || 0) >= 0 ? '+' : '';

    return (
      <tr className="stock-row" onClick={() => setSelectedStock(stock)}>
        <td>{rank}</td>
        <td>
          <div className="stock-symbol">{stock.symbol}</div>
          <div className="stock-name-small">{stock.name}</div>
        </td>
        <td>₹{parseFloat(stock.lastPrice || 0).toFixed(2)}</td>
        <td className={changeClass}>
          {changeSign}{stock.changePercent || '0.00'}%
        </td>
        <td>{parseFloat(stock.volumeSpike || 0).toFixed(1)}x</td>
        <td>{parseFloat(stock.oiChange || 0).toFixed(2)}%</td>
        <td>
          <span className="score-badge">{stock.score || '0/0'}</span>
        </td>
        <td>
          <span className={`badge ${badge === 'F&O' ? 'badge-fno' : 'badge-cash'}`}>
            {badge}
          </span>
        </td>
      </tr>
    );
  };

  return (
    <section className="scanner-section strategy-scanner">
      <div className="container">
        <div className="section-header">
          <h2>{title}</h2>
          <p className="section-description">{description}</p>
        </div>

        {loading ? (
          <div className="loading">Loading strategy-based candidates...</div>
        ) : (
          <div className="strategy-tables">
            {/* F&O Table */}
            <div className="strategy-table-container">
              <h3>F&O (Top 5 – Strategy)</h3>
              <table className="strategy-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Symbol</th>
                    <th>LTP</th>
                    <th>% Change</th>
                    <th>Vol. Spike</th>
                    <th>OI Change %</th>
                    <th>Score</th>
                    <th>Badge</th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.fno && stocks.fno.length > 0 ? (
                    stocks.fno.map((stock, idx) => (
                      <StockRow key={stock.symbol} stock={stock} rank={idx + 1} badge="F&O" />
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="no-data">No F&O candidates found (need 11/12 conditions)</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* CASH Table */}
            <div className="strategy-table-container">
              <h3>CASH (Top 5 – Strategy, non-FNO only)</h3>
              <table className="strategy-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Symbol</th>
                    <th>LTP</th>
                    <th>% Change</th>
                    <th>Vol. Spike</th>
                    <th>OI Change %</th>
                    <th>Score</th>
                    <th>Badge</th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.cash && stocks.cash.length > 0 ? (
                    stocks.cash.map((stock, idx) => (
                      <StockRow key={stock.symbol} stock={stock} rank={idx + 1} badge="Cash Only" />
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="no-data">No CASH candidates found (need 11/12 conditions)</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Condition Details Modal */}
        {selectedStock && (
          <div className="modal-overlay" onClick={() => setSelectedStock(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{selectedStock.symbol} - Condition Details</h3>
                <button className="modal-close" onClick={() => setSelectedStock(null)}>×</button>
              </div>
              <div className="modal-body">
                <div className="condition-summary">
                  <strong>Score: {selectedStock.score}</strong>
                  <p>{selectedStock.outcome || selectedStock.outcomeLabel || 'Strategy evaluation'}</p>
                </div>
                <div className="conditions-list">
                  <h4>Conditions Status:</h4>
                  {selectedStock.conditions && Object.entries(selectedStock.conditions).map(([key, value]) => {
                    // Handle new structure: {passed: boolean, applicable: boolean}
                    const isApplicable = typeof value === 'object' && value !== null ? value.applicable : true;
                    const isPassed = typeof value === 'object' && value !== null ? value.passed : value;
                    const status = !isApplicable ? 'N/A' : (isPassed ? '✅ Pass' : '❌ Fail');
                    const statusClass = !isApplicable ? 'na' : (isPassed ? 'pass' : 'fail');
                    return (
                      <div key={key} className={`condition-item ${statusClass}`}>
                        <span className="condition-icon">{!isApplicable ? '➖' : (isPassed ? '✅' : '❌')}</span>
                        <span className="condition-name">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="condition-status">{status}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// Private Strategy Stocks Component
const PrivateStrategySection = () => {
  const [prices, setPrices] = useState([]);
  const [history, setHistory] = useState([]);
  const [loadingPrices, setLoadingPrices] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(true);

  const loadPrices = useCallback(async () => {
    try {
      setLoadingPrices(true);
      const response = await loadPrivateStrategyPrices();
      if (response.success && response.prices) {
        setPrices(response.prices);
      }
    } catch (error) {
      console.error('Error loading private strategy prices:', error);
    } finally {
      setLoadingPrices(false);
    }
  }, []);

  const loadHistory = useCallback(async () => {
    try {
      setLoadingHistory(true);
      const response = await loadPrivateStrategyHistory();
      if (response.success && response.history) {
        setHistory(response.history);
      }
    } catch (error) {
      console.error('Error loading private strategy history:', error);
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    loadPrices();
    loadHistory();

    // Auto-refresh prices every 5 seconds during market hours
    const interval = setInterval(() => {
      loadPrices();
    }, 5000);

    return () => clearInterval(interval);
  }, [loadPrices, loadHistory]);

  return (
    <section className="private-strategy-section">
      <div className="container">
        <div className="section-header">
          <h2>🔒 Private Strategy Stocks (Live Price Only)</h2>
          <p>Fixed list of private strategy stocks with live price updates</p>
        </div>

        {loadingPrices ? (
          <div className="loading">Loading private strategy stocks...</div>
        ) : prices.length === 0 ? (
          <div className="no-data">No private strategy stocks configured</div>
        ) : (
          <div className="private-strategy-grid">
            {prices.map((stock) => (
              <div key={stock.symbol} className="private-strategy-card">
                <div className="private-strategy-header">
                  <div className="private-strategy-name">{stock.name || stock.symbol}</div>
                  <div className="private-strategy-symbol">{stock.symbol}</div>
                </div>
                {stock.error ? (
                  <div className="private-strategy-error">Error: {stock.error}</div>
                ) : (
                  <>
                    <div className="private-strategy-price">₹{stock.lastPrice?.toFixed(2) || '0.00'}</div>
                    <div className={`private-strategy-change ${stock.changePercent >= 0 ? 'positive' : 'negative'}`}>
                      {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2) || '0.00'}%
                    </div>
                    <div className="private-strategy-details">
                      <div className="private-strategy-detail">
                        <span>Prev Close:</span>
                        <span>₹{stock.previousClose?.toFixed(2) || '0.00'}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {/* History Section */}
        <div className="private-strategy-history">
          <div className="section-header">
            <h3>📅 Previous Strategy Data (Daily Auto-Saved)</h3>
            <p>Automatically saved at market close (3:30 PM IST)</p>
          </div>

          {loadingHistory ? (
            <div className="loading">Loading history...</div>
          ) : history.length === 0 ? (
            <div className="no-data">No history available yet</div>
          ) : (
            <div className="history-list">
              {history.map((entry, idx) => (
                <div key={idx} className="history-entry">
                  <div className="history-date">
                    <strong>DATE: {entry.date}</strong>
                  </div>
                  <div className="history-stocks">
                    {entry.stocks.map((stock, stockIdx) => (
                      <div key={stockIdx} className="history-stock">
                        {stockIdx + 1}. {stock.name || stock.symbol} – Open ₹{stock.open?.toFixed(2) || '0.00'} – Close ₹{stock.close?.toFixed(2) || '0.00'} – {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2) || '0.00'}%
                      </div>
                    ))}
                  </div>
                  {idx < history.length - 1 && <hr className="history-divider" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const ScannerSection = ({ title, description, stocks, loading, category, onCategoryChange, searchPlaceholder, sortOptions = [], onSearch, onSort }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('change');
  const [filteredStocks, setFilteredStocks] = useState(stocks);

  useEffect(() => {
    let filtered = stocks;
    
    // Filter by category
    if (category !== 'all') {
      const categoryMap = { cash: 'CASH', future: 'FUTURE' };
      filtered = filtered.filter(s => s.category === categoryMap[category]);
    }
    
    // Filter by search
    if (searchTerm) {
      filtered = filtered.filter(s => 
        (s.name || s.symbol || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'change') {
        return (parseFloat(b.changePercent || 0) - parseFloat(a.changePercent || 0));
      } else if (sortBy === 'volume') {
        return (parseFloat(b.volume || 0) - parseFloat(a.volume || 0));
      } else {
        return (parseFloat(b.score || 0) - parseFloat(a.score || 0));
      }
    });
    
    setFilteredStocks(sorted);
  }, [stocks, category, searchTerm, sortBy]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  const handleSort = (e) => {
    setSortBy(e.target.value);
    if (onSort) onSort(e.target.value);
  };

  return (
    <section className="scanner-section">
      <div className="container">
        <div className="section-header">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="tabs">
          <button 
            className={`tab-btn ${category === 'all' ? 'active' : ''}`}
            onClick={() => onCategoryChange('all')}
          >
            All
          </button>
          <button 
            className={`tab-btn ${category === 'cash' ? 'active' : ''}`}
            onClick={() => onCategoryChange('cash')}
          >
            Cash
          </button>
          <button 
            className={`tab-btn ${category === 'future' ? 'active' : ''}`}
            onClick={() => onCategoryChange('future')}
          >
            Future
          </button>
        </div>
        <div className="scanner-controls">
          <input 
            type="text" 
            className="search-input" 
            placeholder={searchPlaceholder || "Search stocks..."}
            value={searchTerm}
            onChange={handleSearch}
          />
          {sortOptions && sortOptions.length > 0 ? (
            <select className="sort-select" value={sortBy} onChange={handleSort}>
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : (
            <select className="sort-select" value={sortBy} onChange={handleSort}>
              <option value="change">Sort by Change %</option>
              <option value="volume">Sort by Volume</option>
            </select>
          )}
        </div>
        <div className="scanner-grid">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : filteredStocks.length === 0 ? (
            <div className="loading">No stocks found</div>
          ) : (
            filteredStocks.map((stock, idx) => (
              <StockCard key={stock.symbol || idx} stock={stock} type={title.includes('Gainer') ? 'gainer' : 'loser'} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [userId] = useState(() => {
    const id = localStorage.getItem('userId') || `user_${Date.now()}`;
    localStorage.setItem('userId', id);
    return id;
  });
  const [categories, setCategories] = useState({
    possibleGainers: 'all',
    possibleLosers: 'all',
    realGainers: 'all',
    realLosers: 'all'
  });
  const [niftyData, setNiftyData] = useState(null);
  const [bankniftyData, setBankniftyData] = useState(null);
  const [apiStatus, setApiStatus] = useState('Checking...');
  const [marketStatus, setMarketStatus] = useState(null);
  const [demoStatus, setDemoStatus] = useState(null);
  const [showDemoBanner, setShowDemoBanner] = useState(false);
  const [stocks, setStocks] = useState({
    possibleGainers: { fno: [], cash: [] },
    possibleLosers: { fno: [], cash: [] },
    realGainers: [],
    realLosers: []
  });
  const [loading, setLoading] = useState({
    possibleGainers: true,
    possibleLosers: true,
    realGainers: true,
    realLosers: true,
    heatmap: true,
    futuresOI: true
  });
  const [heatmapData, setHeatmapData] = useState([]);
  const [futuresOI, setFuturesOI] = useState(null);
  const [paymentModal, setPaymentModal] = useState({ show: false, amount: 0, plan: '' });
  const wsRef = useRef(null);

  // Initialize theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // WebSocket connection
  useEffect(() => {
    const WS_URL = `ws://${window.location.hostname}:5000`;
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      console.log('WebSocket connected');
      ws.send(JSON.stringify({
        type: 'subscribe',
        symbols: ['NIFTY', 'BANKNIFTY']
      }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'market_update' && data.data) {
          if (data.data.symbol === 'NIFTY') {
            setNiftyData(prev => ({ ...prev, ...data.data }));
          } else if (data.data.symbol === 'BANKNIFTY') {
            setBankniftyData(prev => ({ ...prev, ...data.data }));
          }
        }
      } catch (e) {
        console.error('WebSocket message error:', e);
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected, reconnecting...');
      setTimeout(() => {
        // Reconnection handled by useEffect
      }, 5000);
    };

    wsRef.current = ws;

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  // Load hero stats
  const loadHeroStats = useCallback(async () => {
    try {
      const response = await loadIndices();
      if (response && response.success && response.data) {
        if (response.data.nifty) {
          setNiftyData(response.data.nifty.data || response.data.nifty);
        }
        if (response.data.banknifty) {
          setBankniftyData(response.data.banknifty.data || response.data.banknifty);
        }
        if (response.data.marketStatus) {
          setMarketStatus(response.data.marketStatus);
        }
      }
    } catch (error) {
      console.error('Error loading hero stats:', error);
    }

    // Check API status
    try {
      const health = await apiCallWithUser('/health');
      setApiStatus(health.dhanStatus?.connected ? 'Connected' : 'Disconnected');
    } catch (error) {
      setApiStatus('Error');
    }
  }, []);

  // Load stocks
  const loadStocks = useCallback(async (type, category) => {
    setLoading(prev => ({ ...prev, [type]: true }));
    try {
      let response;
      if (type === 'possibleGainers') {
        response = await loadPossibleGainers({ category, limit: 20 });
      } else if (type === 'possibleLosers') {
        response = await loadPossibleLosers({ category, limit: 20 });
      } else if (type === 'realGainers') {
        response = await loadRealGainers({ category, limit: 20 });
      } else if (type === 'realLosers') {
        response = await loadRealLosers({ category, limit: 20 });
      }

      if (response && response.success) {
        // Handle new format for possible gainers/losers (fno/cash)
        if (type === 'possibleGainers' || type === 'possibleLosers') {
          setStocks(prev => ({ 
            ...prev, 
            [type]: {
              fno: response.data.fno || [],
              cash: response.data.cash || []
            }
          }));
        } else {
          // Real gainers/losers use old format
          setStocks(prev => ({ ...prev, [type]: response.data.all || [] }));
        }
      }
    } catch (error) {
      console.error(`Error loading ${type}:`, error);
    } finally {
      setLoading(prev => ({ ...prev, [type]: false }));
    }
  }, []);

  // Load heatmap
  const loadHeatmapData = useCallback(async () => {
    setLoading(prev => ({ ...prev, heatmap: true }));
    try {
      const response = await loadHeatmap({ category: 'all', limit: 50 });
      if (response && response.success) {
        setHeatmapData(response.data.all || []);
      } else if (Array.isArray(response)) {
        setHeatmapData(response);
      }
    } catch (error) {
      console.error('Error loading heatmap:', error);
    } finally {
      setLoading(prev => ({ ...prev, heatmap: false }));
    }
  }, []);

  // Load futures OI
  const loadFuturesOIData = useCallback(async () => {
    setLoading(prev => ({ ...prev, futuresOI: true }));
    try {
      const response = await loadFuturesOI();
      if (response && response.success) {
        setFuturesOI(response.data);
      }
    } catch (error) {
      console.error('Error loading futures OI:', error);
    } finally {
      setLoading(prev => ({ ...prev, futuresOI: false }));
    }
  }, []);

  // Check demo status
  const checkDemoStatus = useCallback(async () => {
    try {
      const response = await apiCallWithUser('/user/demo-status');
      setDemoStatus(response.data);
      if (!response.data.isActive) {
        setShowDemoBanner(true);
      }
    } catch (error) {
      console.error('Error checking demo status:', error);
    }
  }, []);

  // Initial load
  useEffect(() => {
    checkDemoStatus();
    loadHeroStats();
    loadStocks('possibleGainers', categories.possibleGainers);
    loadStocks('possibleLosers', categories.possibleLosers);
    loadStocks('realGainers', categories.realGainers);
    loadStocks('realLosers', categories.realLosers);
    loadHeatmapData();
    loadFuturesOIData();

    // Auto-refresh
    const interval1 = setInterval(() => {
      loadHeroStats();
    }, 5000);

    const interval2 = setInterval(() => {
      loadStocks('realGainers', categories.realGainers);
      loadStocks('realLosers', categories.realLosers);
      loadHeatmapData();
    }, 10000);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
    };
  }, []);

  // Reload when category changes
  useEffect(() => {
    loadStocks('possibleGainers', categories.possibleGainers);
  }, [categories.possibleGainers, loadStocks]);

  useEffect(() => {
    loadStocks('possibleLosers', categories.possibleLosers);
  }, [categories.possibleLosers, loadStocks]);

  useEffect(() => {
    loadStocks('realGainers', categories.realGainers);
  }, [categories.realGainers, loadStocks]);

  useEffect(() => {
    loadStocks('realLosers', categories.realLosers);
  }, [categories.realLosers, loadStocks]);

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  const activateDemo = async () => {
    try {
      const response = await apiCallWithUser('/user/activate-demo', {
        method: 'POST',
        body: JSON.stringify({ userId })
      });
      
      if (response.success) {
        alert('Demo activated! You have 1 day of full access.');
        await checkDemoStatus();
        window.location.reload();
      }
    } catch (error) {
      alert('Error activating demo. Please try again.');
      console.error(error);
    }
  };

  const showPaymentModalHandler = (amount, plan) => {
    setPaymentModal({ show: true, amount, plan });
  };

  const closePaymentModal = () => {
    setPaymentModal({ show: false, amount: 0, plan: '' });
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const transactionId = formData.get('transactionId');
    const upiId = formData.get('upiId');
    
    try {
      const response = await apiCallWithUser('/user/payment', {
        method: 'POST',
        body: JSON.stringify({
          userId,
          amount: paymentModal.amount,
          transactionId,
          upiId
        })
      });
      
      if (response && response.success) {
        alert('Payment recorded! Access will be activated within 15 minutes after verification.');
        closePaymentModal();
      }
    } catch (error) {
      alert('Error recording payment. Please try again.');
      console.error(error);
    }
  };

  const formatNumber = (num) => {
    if (num >= 10000000) return (num / 10000000).toFixed(2) + 'Cr';
    if (num >= 100000) return (num / 100000).toFixed(2) + 'L';
    if (num >= 1000) return (num / 1000).toFixed(2) + 'K';
    return num.toString();
  };

  const formatPrice = (data) => {
    if (!data) return { price: '--', change: '--', changeClass: '' };
    const prevClose = data.previous_close || data.close || data.last_price || 0;
    const lastPrice = data.last_price || data.close || 0;
    const change = prevClose > 0 ? ((lastPrice - prevClose) / prevClose * 100) : 0;
    return {
      price: lastPrice > 0 ? lastPrice.toFixed(2) : '--',
      change: isNaN(change) ? '--' : `${change > 0 ? '+' : ''}${change.toFixed(2)}%`,
      changeClass: change >= 0 ? 'positive' : 'negative'
    };
  };

  const nifty = formatPrice(niftyData);
  const banknifty = formatPrice(bankniftyData);

  return (
    <div className="App">
      {/* Demo Banner */}
      {showDemoBanner && (
        <div className="demo-banner">
          <div className="container">
            <p>
              Your demo has expired.{' '}
              <button className="btn-primary" onClick={activateDemo}>Activate Demo</button>
              {' '}or{' '}
              <button className="btn-primary" onClick={() => showPaymentModalHandler(1999, 'monthly')}>Subscribe</button>
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>📈 Intraday Scanner</h1>
          </div>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#scanner">Scanner</a>
            <a href="#indices">Indices</a>
            <a href="#pricing">Pricing</a>
            <button className="btn-demo" onClick={activateDemo}>Get Free Demo</button>
            <button className="btn-theme" onClick={toggleTheme}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <h2>Real-Time Trading Scanner</h2>
            <p>Advanced intraday scanner with AI-powered strategy analysis</p>
            <div className="hero-stats">
              <div className="stat-card">
                <div className="stat-label">Nifty</div>
                <div className="stat-value">{nifty.price}</div>
                <div className={`stat-change ${nifty.changeClass}`}>{nifty.change}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">BankNifty</div>
                <div className="stat-value">{banknifty.price}</div>
                <div className={`stat-change ${banknifty.changeClass}`}>{banknifty.change}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">API Status</div>
                <div className="stat-value">{apiStatus}</div>
                {marketStatus && !marketStatus.isOpen && (
                  <div className="stat-change" style={{ fontSize: '12px', marginTop: '4px', color: '#f59e0b' }}>
                    Market Closed ({marketStatus.reason})
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Strategy Stocks Section */}
      <PrivateStrategySection />

      {/* Scanner Sections */}
      <div id="scanner">
        <StrategyScannerSection
          title="🔥 Possible Top Gainer – Strategy Based"
          description="High-probability bullish candidates based on 13-condition strategy (minimum 11/12 required)"
          stocks={stocks.possibleGainers}
          loading={loading.possibleGainers}
        />
        <StrategyScannerSection
          title="📉 Possible Top Loser – Strategy Based"
          description="High-probability bearish candidates based on 13-condition strategy (minimum 11/12 required)"
          stocks={stocks.possibleLosers}
          loading={loading.possibleLosers}
        />
        <ScannerSection
          title="📊 Real Top Gainer (Live)"
          description="Real-time top gainers from market data"
          stocks={stocks.realGainers}
          loading={loading.realGainers}
          category={categories.realGainers}
          onCategoryChange={(cat) => setCategories(prev => ({ ...prev, realGainers: cat }))}
        />
        <ScannerSection
          title="📊 Real Top Loser (Live)"
          description="Real-time top losers from market data"
          stocks={stocks.realLosers}
          loading={loading.realLosers}
          category={categories.realLosers}
          onCategoryChange={(cat) => setCategories(prev => ({ ...prev, realLosers: cat }))}
        />
      </div>

      {/* Indices Section */}
      <section className="indices-section" id="indices">
        <div className="container">
          <div className="section-header">
            <h2>📈 Live Indices Data</h2>
            {marketStatus && !marketStatus.isOpen && (
              <p style={{ color: '#f59e0b', fontWeight: 600 }}>
                ⚠️ Market is Closed ({marketStatus.reason}) - Showing last closing prices
              </p>
            )}
          </div>
          <div className="indices-grid">
            <div className="index-card">
              <h3>NIFTY 50</h3>
              <div className="index-value">{nifty.price}</div>
              <div className="index-details">
                <div>Change: <span className={nifty.changeClass}>{nifty.change}</span></div>
                <div>Volume: <span>{niftyData ? formatNumber(niftyData.volume || 0) : '--'}</span></div>
              </div>
            </div>
            <div className="index-card">
              <h3>BANK NIFTY</h3>
              <div className="index-value">{banknifty.price}</div>
              <div className="index-details">
                <div>Change: <span className={banknifty.changeClass}>{banknifty.change}</span></div>
                <div>Volume: <span>{bankniftyData ? formatNumber(bankniftyData.volume || 0) : '--'}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Futures OI */}
      <section className="oi-section">
        <div className="container">
          <div className="section-header">
            <h2>📊 Futures Open Interest</h2>
          </div>
          <div className="oi-grid">
            {loading.futuresOI ? (
              <div className="loading">Loading OI data...</div>
            ) : (
              <>
                <div className="index-card">
                  <h3>NIFTY OI</h3>
                  <div className="index-value">{futuresOI?.nifty?.oi || '--'}</div>
                  <div className="index-details">
                    <div>Change: <span>{futuresOI?.nifty?.oi_change || '--'}</span></div>
                  </div>
                </div>
                <div className="index-card">
                  <h3>BANKNIFTY OI</h3>
                  <div className="index-value">{futuresOI?.banknifty?.oi || '--'}</div>
                  <div className="index-details">
                    <div>Change: <span>{futuresOI?.banknifty?.oi_change || '--'}</span></div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Heatmap */}
      <section className="heatmap-section">
        <div className="container">
          <div className="section-header">
            <h2>🔥 Market Heatmap</h2>
          </div>
          <div className="heatmap-container">
            {loading.heatmap ? (
              <div className="loading">Loading heatmap...</div>
            ) : heatmapData.length === 0 ? (
              <div className="loading">No heatmap data available</div>
            ) : (
              <div className="heatmap-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '12px' }}>
                {heatmapData.slice(0, 50).map((stock, idx) => {
                  const opacity = stock.intensity || 0.5;
                  const bgColor = stock.color === 'green' 
                    ? `rgba(16, 185, 129, ${opacity})` 
                    : `rgba(239, 68, 68, ${opacity})`;
                  return (
                    <div
                      key={stock.symbol || idx}
                      className="heatmap-cell"
                      style={{
                        background: bgColor,
                        padding: '12px',
                        borderRadius: '8px',
                        textAlign: 'center',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '12px'
                      }}
                    >
                      <div style={{ fontWeight: 700, marginBottom: '4px' }}>{stock.symbol}</div>
                      <div style={{ fontSize: '11px' }}>{stock.changePercent}%</div>
                      <div style={{ fontSize: '10px', opacity: 0.9 }}>₹{parseFloat(stock.price || 0).toFixed(2)}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Strategy Section */}
      <section className="strategy-section">
        <div className="container">
          <div className="section-header">
            <h2>🎯 Trading Strategy</h2>
          </div>
          <div className="strategy-content">
            <div className="strategy-card">
              <h3>Possible Top Gainer (Bullish)</h3>
              <ul>
                <li>✅ Positive news / upgrades / strong sentiment</li>
                <li>✅ Sector strong & outperforming</li>
                <li>✅ OI ↑ ≥ +3% (Long Buildup)</li>
                <li>✅ Above EMA200</li>
                <li>✅ Above VWAP</li>
                <li>✅ Opens above R4 + gap-up ≥ +2%</li>
                <li>✅ First 2 green 5-min candles</li>
                <li>✅ Volume spike ≥ 3× average</li>
                <li>✅ Delivery % increasing (accumulation)</li>
                <li>✅ Last 1 Week sideways → breakout</li>
              </ul>
            </div>
            <div className="strategy-card">
              <h3>Possible Top Loser (Bearish)</h3>
              <ul>
                <li>✅ Negative news / downgrade / weak sentiment</li>
                <li>✅ Sector weak & underperforming</li>
                <li>✅ OI ↑ ≥ +3% (Short Buildup)</li>
                <li>✅ Below EMA200</li>
                <li>✅ Below VWAP</li>
                <li>✅ Opens below S4 + gap-down ≥ –2%</li>
                <li>✅ First 2 red 5-min candles</li>
                <li>✅ Volume spike ≥ 3× average selling</li>
                <li>✅ Delivery % decreasing</li>
                <li>✅ Last 1 Week sideways → breakdown</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" id="pricing">
        <div className="container">
          <div className="section-header">
            <h2>💰 Pricing Plans</h2>
            <p>Choose the plan that works for you</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Free Demo</h3>
              <div className="price">₹0</div>
              <p>1 Day Full Access</p>
              <ul>
                <li>✅ All scanner features</li>
                <li>✅ Real-time data</li>
                <li>✅ Strategy analysis</li>
                <li>⏱️ Valid for 24 hours</li>
              </ul>
              <button className="btn-primary" onClick={activateDemo}>Get 1-Day Free Demo</button>
            </div>
            <div className="pricing-card featured">
              <div className="badge">Popular</div>
              <h3>Monthly Plan</h3>
              <div className="price">₹1,999<span>/month</span></div>
              <p>Full Real-Time Access</p>
              <ul>
                <li>✅ Unlimited real-time data</li>
                <li>✅ All scanner features</li>
                <li>✅ Priority support</li>
                <li>✅ WebSocket updates</li>
              </ul>
              <button className="btn-primary" onClick={() => showPaymentModalHandler(1999, 'monthly')}>Subscribe Now</button>
            </div>
            <div className="pricing-card">
              <h3>5 Months Plan</h3>
              <div className="price">₹7,999<span>/5 months</span></div>
              <p>Best Value</p>
              <ul>
                <li>✅ Save ₹996 (20% off)</li>
                <li>✅ All monthly features</li>
                <li>✅ Extended support</li>
                <li>✅ Priority updates</li>
              </ul>
              <button className="btn-primary" onClick={() => showPaymentModalHandler(7999, '5months')}>Subscribe Now</button>
            </div>
          </div>
          <div className="payment-info">
            <p><strong>Payment Method:</strong> UPI Only</p>
            <p><strong>UPI ID:</strong> 9424830991-3@ybl</p>
            <p><strong>Name:</strong> Unique Valuer and Engineers</p>
            <p><small>Access activated within 15 minutes after payment verification</small></p>
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {paymentModal.show && (
        <div className="modal" onClick={(e) => e.target.className === 'modal' && closePaymentModal()}>
          <div className="modal-content">
            <span className="close" onClick={closePaymentModal}>&times;</span>
            <h2>Complete Payment</h2>
            <div className="payment-details">
              <p>Amount: <strong>₹{paymentModal.amount}</strong></p>
              <p>Plan: <strong>{paymentModal.plan === 'monthly' ? 'Monthly Plan' : '5 Months Plan'}</strong></p>
              <div className="payment-instructions">
                <h3>Payment Instructions:</h3>
                <ol>
                  <li>Send payment to UPI ID: <strong>9424830991-3@ybl</strong></li>
                  <li>Name: <strong>Unique Valuer and Engineers</strong></li>
                  <li>Enter your transaction ID below</li>
                  <li>Access will be activated within 15 minutes</li>
                </ol>
              </div>
              <form onSubmit={handlePaymentSubmit}>
                <input type="text" name="transactionId" placeholder="Enter Transaction ID" required />
                <input type="text" name="upiId" placeholder="Your UPI ID (optional)" />
                <button type="submit" className="btn-primary">Submit Payment</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* API Status Bar */}
      <div className="api-status">
        <div className="container">
          <span>API Status: <span>{apiStatus}</span></span>
        </div>
      </div>
    </div>
  );
}

export default App;
