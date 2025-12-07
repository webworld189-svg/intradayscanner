// WebSocket Configuration
const WS_PROTOCOL = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const WS_URL = `${WS_PROTOCOL}//${window.location.hostname}:5000`;

// Global state
let userId = localStorage.getItem('userId') || `user_${Date.now()}`;
let ws = null;
let currentCategory = 'all';
let demoStatus = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing app...');
    console.log('window.loadIndices available:', typeof window.loadIndices);
    initializeApp();
});

// Test function to verify DOM elements exist
window.testIndicesDisplay = function() {
    console.log('=== Testing DOM Elements ===');
    const niftyValue = document.getElementById('niftyValue');
    const bankniftyValue = document.getElementById('bankniftyValue');
    console.log('niftyValue element:', niftyValue ? 'FOUND' : 'NOT FOUND');
    console.log('bankniftyValue element:', bankniftyValue ? 'FOUND' : 'NOT FOUND');
    
    if (niftyValue) {
        niftyValue.textContent = 'TEST123';
        console.log('Set niftyValue to TEST123');
    }
    if (bankniftyValue) {
        bankniftyValue.textContent = 'TEST456';
        console.log('Set bankniftyValue to TEST456');
    }
    
    console.log('=== Test Complete ===');
    console.log('If you see TEST123 and TEST456 above, DOM access works!');
};

async function initializeApp() {
    // Set user ID
    if (!localStorage.getItem('userId')) {
        localStorage.setItem('userId', userId);
    }
    
    // Check demo status
    await checkDemoStatus();
    
    // Initialize theme
    initTheme();
    
    // Connect WebSocket
    connectWebSocket();
    
    // Load initial data
    loadHeroStats();
    loadPossibleGainers();
    loadPossibleLosers();
    loadRealGainers();
    loadRealLosers();
    loadIndices();
    loadFuturesOI();
    loadHeatmap();
    
    // Set up auto-refresh
    setInterval(() => {
        loadHeroStats();
        loadIndices();
    }, 5000); // Every 5 seconds
    
    setInterval(() => {
        loadRealGainers();
        loadRealLosers();
        loadHeatmap();
    }, 10000); // Every 10 seconds
    
    // Set up event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Demo button
    document.getElementById('demoBtn').addEventListener('click', activateDemo);
    document.getElementById('activateDemoBtn').addEventListener('click', activateDemo);
    
    // Tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            currentCategory = category;
            
            // Update active state
            e.target.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Reload data
            const section = e.target.closest('.scanner-section');
            if (section) {
                const gridId = section.querySelector('.scanner-grid').id;
                if (gridId === 'possibleGainers') loadPossibleGainers();
                if (gridId === 'possibleLosers') loadPossibleLosers();
                if (gridId === 'realGainers') loadRealGainers();
                if (gridId === 'realLosers') loadRealLosers();
            }
        });
    });
    
    // Search inputs
    document.getElementById('gainerSearch')?.addEventListener('input', (e) => {
        filterStocks('possibleGainers', e.target.value);
    });
    
    document.getElementById('loserSearch')?.addEventListener('input', (e) => {
        filterStocks('possibleLosers', e.target.value);
    });
    
    // Sort selects
    document.getElementById('gainerSort')?.addEventListener('change', (e) => {
        sortStocks('possibleGainers', e.target.value);
    });
    
    document.getElementById('loserSort')?.addEventListener('change', (e) => {
        sortStocks('possibleLosers', e.target.value);
    });
    
    // Payment form
    document.getElementById('paymentForm')?.addEventListener('submit', handlePaymentSubmit);
}

// Theme Management
function initTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    document.getElementById('themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
}

// WebSocket Connection
function connectWebSocket() {
    try {
        ws = new WebSocket(WS_URL);
        
        ws.onopen = () => {
            console.log('WebSocket connected');
            updateAPIStatus('Connected', 'success');
            
            // Subscribe to market data
            ws.send(JSON.stringify({
                type: 'subscribe',
                symbols: ['NIFTY', 'BANKNIFTY']
            }));
        };
        
        ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                handleWebSocketMessage(data);
            } catch (e) {
                console.error('WebSocket message error:', e);
            }
        };
        
        ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            updateAPIStatus('Connection Error', 'error');
        };
        
        ws.onclose = () => {
            console.log('WebSocket disconnected, reconnecting...');
            updateAPIStatus('Reconnecting...', 'warning');
            setTimeout(connectWebSocket, 5000);
        };
    } catch (error) {
        console.error('WebSocket connection error:', error);
        updateAPIStatus('Not Connected', 'error');
    }
}

function handleWebSocketMessage(data) {
    if (data.type === 'market_update') {
        // Update real-time data
        if (data.data.symbol === 'NIFTY' || data.data.symbol === 'BANKNIFTY') {
            updateIndexData(data.data);
        }
    }
}

// Helper function for API calls that need user-id header
async function apiCallWithUser(endpoint, options = {}) {
    try {
        const response = await fetch(`http://localhost:5000/api${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                'user-id': userId,
                ...options.headers
            }
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error(`API call error (${endpoint}):`, error);
        throw error;
    }
}

// Demo Management
async function checkDemoStatus() {
    try {
        const response = await apiCallWithUser('/user/demo-status');
        demoStatus = response.data;
        
        if (!demoStatus.isActive) {
            showDemoExpired();
        }
    } catch (error) {
        console.error('Error checking demo status:', error);
    }
}

async function activateDemo() {
    try {
        const response = await apiCallWithUser('/user/activate-demo', {
            method: 'POST',
            body: JSON.stringify({ userId })
        });
        
        if (response.success) {
            alert('Demo activated! You have 1 day of full access.');
            await checkDemoStatus();
            location.reload();
        }
    } catch (error) {
        alert('Error activating demo. Please try again.');
        console.error(error);
    }
}

function showDemoExpired() {
    // Show banner or modal for demo expired
    const banner = document.createElement('div');
    banner.className = 'demo-banner';
    banner.innerHTML = `
        <div class="container">
            <p>Your demo has expired. <button class="btn-primary" onclick="activateDemo()">Activate Demo</button> or <button class="btn-primary" onclick="showPaymentModal(1999, 'monthly')">Subscribe</button></p>
        </div>
    `;
    document.body.insertBefore(banner, document.body.firstChild);
}

// Hero Stats
async function loadHeroStats() {
    try {
        console.log('loadHeroStats: Starting...');
        const response = await window.loadIndices();
        console.log('loadHeroStats: Response received:', response);
        console.log('loadHeroStats: Response type:', typeof response);
        console.log('loadHeroStats: Response keys:', response ? Object.keys(response) : 'null');
        
        // Handle response format - API returns { success: true, data: { nifty: {...}, banknifty: {...} } }
        if (response && response.success && response.data) {
            console.log('loadHeroStats: Using response.data (success=true)');
            updateHeroStats(response.data);
        } else if (response && response.data) {
            console.log('loadHeroStats: Using response.data (no success flag)');
            updateHeroStats(response.data);
        } else if (response && (response.nifty || response.banknifty)) {
            console.log('loadHeroStats: Using direct response format');
            updateHeroStats(response);
        } else {
            console.error('loadHeroStats: Unexpected response format!');
            console.error('Response:', JSON.stringify(response, null, 2));
            // Try to update anyway if response has data structure
            if (response && typeof response === 'object') {
                updateHeroStats(response);
            }
        }
    } catch (error) {
        console.error('loadHeroStats: Error:', error);
        console.error('loadHeroStats: Error stack:', error.stack);
    }
    
    // Check API status
    try {
        const health = await apiCallWithUser('/health');
        updateAPIStatus(health.dhanStatus?.connected ? 'Connected' : 'Disconnected', 
                       health.dhanStatus?.connected ? 'success' : 'error');
    } catch (error) {
        updateAPIStatus('Error', 'error');
    }
}

function updateHeroStats(data) {
    console.log('updateHeroStats called with:', data);
    console.log('Data type:', typeof data);
    console.log('Data keys:', data ? Object.keys(data) : 'null');
    
    if (!data) {
        console.error('No data provided to updateHeroStats');
        return;
    }
    
    // Handle nifty
    if (data.nifty) {
        const nifty = data.nifty.data || data.nifty;
        console.log('Nifty object:', nifty);
        console.log('Nifty last_price:', nifty?.last_price);
        
        if (nifty && (nifty.last_price || nifty.close)) {
            const prevClose = nifty.previous_close || nifty.close || nifty.last_price || 0;
            const lastPrice = nifty.last_price || nifty.close || 0;
            const change = prevClose > 0 ? ((lastPrice - prevClose) / prevClose * 100) : 0;
            
            const niftyValueEl = document.getElementById('niftyValue');
            const niftyChangeEl = document.getElementById('niftyChange');
            
            console.log('Updating Nifty - Price:', lastPrice, 'Change:', change);
            
            if (niftyValueEl) {
                niftyValueEl.textContent = lastPrice > 0 ? lastPrice.toFixed(2) : '--';
                console.log('Nifty value updated to:', niftyValueEl.textContent);
            } else {
                console.error('niftyValue element not found!');
            }
            
            if (niftyChangeEl) {
                niftyChangeEl.textContent = isNaN(change) ? '--' : `${change > 0 ? '+' : ''}${change.toFixed(2)}%`;
                niftyChangeEl.className = `stat-change ${change >= 0 ? 'positive' : 'negative'}`;
                console.log('Nifty change updated to:', niftyChangeEl.textContent);
            } else {
                console.error('niftyChange element not found!');
            }
        } else {
            console.warn('Nifty data missing last_price/close');
        }
    } else {
        console.warn('No nifty property in data');
    }
    
    // Handle banknifty
    if (data.banknifty) {
        const banknifty = data.banknifty.data || data.banknifty;
        console.log('BankNifty object:', banknifty);
        console.log('BankNifty last_price:', banknifty?.last_price);
        
        if (banknifty && (banknifty.last_price || banknifty.close)) {
            const prevClose = banknifty.previous_close || banknifty.close || banknifty.last_price || 0;
            const lastPrice = banknifty.last_price || banknifty.close || 0;
            const change = prevClose > 0 ? ((lastPrice - prevClose) / prevClose * 100) : 0;
            
            const bankniftyValueEl = document.getElementById('bankniftyValue');
            const bankniftyChangeEl = document.getElementById('bankniftyChange');
            
            console.log('Updating BankNifty - Price:', lastPrice, 'Change:', change);
            
            if (bankniftyValueEl) {
                bankniftyValueEl.textContent = lastPrice > 0 ? lastPrice.toFixed(2) : '--';
                console.log('BankNifty value updated to:', bankniftyValueEl.textContent);
            } else {
                console.error('bankniftyValue element not found!');
            }
            
            if (bankniftyChangeEl) {
                bankniftyChangeEl.textContent = isNaN(change) ? '--' : `${change > 0 ? '+' : ''}${change.toFixed(2)}%`;
                bankniftyChangeEl.className = `stat-change ${change >= 0 ? 'positive' : 'negative'}`;
                console.log('BankNifty change updated to:', bankniftyChangeEl.textContent);
            } else {
                console.error('bankniftyChange element not found!');
            }
        } else {
            console.warn('BankNifty data missing last_price/close');
        }
    } else {
        console.warn('No banknifty property in data');
    }
}

function updateAPIStatus(status, type) {
    const statusEl = document.getElementById('apiStatus');
    const statusText = document.getElementById('apiStatusText');
    
    if (statusEl) statusEl.textContent = status;
    if (statusText) {
        statusText.textContent = status;
        statusText.className = type;
    }
}

// Possible Gainers
async function loadPossibleGainers() {
    try {
        const response = await apiCallWithUser(`/scanner/possible-gainers?category=${currentCategory}&limit=20`);
        if (response && response.success) {
            displayStocks('possibleGainers', response.data.all || [], 'gainer');
        }
    } catch (error) {
        document.getElementById('possibleGainers').innerHTML = 
            '<div class="loading">Error loading data. Please try again.</div>';
    }
}

// Possible Losers
async function loadPossibleLosers() {
    try {
        const response = await window.loadPossibleLosers({ category: currentCategory, limit: 20 });
        if (response && response.success) {
            displayStocks('possibleLosers', response.data.all || [], 'loser');
        } else if (Array.isArray(response)) {
            displayStocks('possibleLosers', response, 'loser');
        }
    } catch (error) {
        document.getElementById('possibleLosers').innerHTML = 
            '<div class="loading">Error loading data. Please try again.</div>';
    }
}

// Real Gainers
async function loadRealGainers() {
    try {
        const response = await window.loadRealGainers({ category: currentCategory, limit: 20 });
        if (response && response.success && response.data) {
            displayStocks('realGainers', response.data.all || [], 'gainer');
        } else if (response && response.data) {
            displayStocks('realGainers', response.data.all || [], 'gainer');
        } else if (Array.isArray(response)) {
            displayStocks('realGainers', response, 'gainer');
        } else {
            displayStocks('realGainers', [], 'gainer');
        }
    } catch (error) {
        document.getElementById('realGainers').innerHTML = 
            '<div class="loading">Error loading data. Please try again.</div>';
    }
}

// Real Losers
async function loadRealLosers() {
    try {
        const response = await window.loadRealLosers({ category: currentCategory, limit: 20 });
        if (response && response.success && response.data) {
            displayStocks('realLosers', response.data.all || [], 'loser');
        } else if (response && response.data) {
            displayStocks('realLosers', response.data.all || [], 'loser');
        } else if (Array.isArray(response)) {
            displayStocks('realLosers', response, 'loser');
        } else {
            displayStocks('realLosers', [], 'loser');
        }
    } catch (error) {
        document.getElementById('realLosers').innerHTML = 
            '<div class="loading">Error loading data. Please try again.</div>';
    }
}

// Display Stocks
function displayStocks(containerId, stocks, type) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (!stocks || stocks.length === 0) {
        container.innerHTML = '<div class="loading">No stocks found</div>';
        return;
    }
    
    // Filter by category if needed
    let filteredStocks = stocks;
    if (currentCategory !== 'all') {
        const categoryMap = { cash: 'CASH', future: 'FUTURE' };
        filteredStocks = stocks.filter(s => s.category === categoryMap[currentCategory]);
    }
    
    container.innerHTML = filteredStocks.map(stock => createStockCard(stock, type)).join('');
}

function createStockCard(stock, type) {
    const changeClass = parseFloat(stock.changePercent || 0) >= 0 ? 'positive' : 'negative';
    const changeSign = parseFloat(stock.changePercent || 0) >= 0 ? '+' : '';
    
    return `
        <div class="stock-card">
            <div class="stock-header">
                <div>
                    <div class="stock-name">${stock.name || stock.symbol}</div>
                    <div class="stock-category">${stock.category || 'UNKNOWN'}</div>
                </div>
            </div>
            <div class="stock-price">₹${parseFloat(stock.currentPrice || 0).toFixed(2)}</div>
            <div class="stock-change ${changeClass}">
                ${changeSign}${stock.changePercent || '0.00'}%
            </div>
            <div class="stock-details">
                <div class="stock-detail">
                    <div class="stock-detail-label">Volume</div>
                    <div class="stock-detail-value">${formatNumber(stock.volume || 0)}</div>
                </div>
                ${stock.score ? `
                <div class="stock-detail">
                    <div class="stock-detail-label">Score</div>
                    <div class="stock-detail-value">${stock.score}/100</div>
                </div>
                ` : ''}
                ${stock.volumeSpike ? `
                <div class="stock-detail">
                    <div class="stock-detail-label">Vol. Spike</div>
                    <div class="stock-detail-value">${stock.volumeSpike}x</div>
                </div>
                ` : ''}
                ${stock.oiChange ? `
                <div class="stock-detail">
                    <div class="stock-detail-label">OI Change</div>
                    <div class="stock-detail-value">${stock.oiChange}%</div>
                </div>
                ` : ''}
            </div>
            ${stock.score ? `<div class="stock-score">Strategy Score: ${stock.score}/100</div>` : ''}
        </div>
    `;
}

function formatNumber(num) {
    if (num >= 10000000) return (num / 10000000).toFixed(2) + 'Cr';
    if (num >= 100000) return (num / 100000).toFixed(2) + 'L';
    if (num >= 1000) return (num / 1000).toFixed(2) + 'K';
    return num.toString();
}

// Indices
async function loadIndices() {
    try {
        const response = await window.loadIndices();
        // Handle both response formats
        if (response && response.success && response.data) {
            updateIndices(response.data);
        } else if (response && response.data) {
            updateIndices(response.data);
        } else if (response && (response.nifty || response.banknifty)) {
            // Direct data format
            updateIndices(response);
        }
    } catch (error) {
        console.error('Error loading indices:', error);
    }
}

function updateIndices(data) {
    if (data.nifty) {
        const nifty = data.nifty.data || data.nifty;
        const prevClose = nifty.previous_close || nifty.close || nifty.last_price || 0;
        const lastPrice = nifty.last_price || nifty.close || 0;
        const change = prevClose > 0 ? ((lastPrice - prevClose) / prevClose * 100) : 0;
        document.getElementById('niftyLive').textContent = lastPrice > 0 ? lastPrice.toFixed(2) : '--';
        document.getElementById('niftyChangeLive').textContent = isNaN(change) ? '--' : `${change > 0 ? '+' : ''}${change.toFixed(2)}%`;
        document.getElementById('niftyVolume').textContent = formatNumber(nifty.volume || 0);
    }
    
    if (data.banknifty) {
        const banknifty = data.banknifty.data || data.banknifty;
        const prevClose = banknifty.previous_close || banknifty.close || banknifty.last_price || 0;
        const lastPrice = banknifty.last_price || banknifty.close || 0;
        const change = prevClose > 0 ? ((lastPrice - prevClose) / prevClose * 100) : 0;
        document.getElementById('bankniftyLive').textContent = lastPrice > 0 ? lastPrice.toFixed(2) : '--';
        document.getElementById('bankniftyChangeLive').textContent = isNaN(change) ? '--' : `${change > 0 ? '+' : ''}${change.toFixed(2)}%`;
        document.getElementById('bankniftyVolume').textContent = formatNumber(banknifty.volume || 0);
    }
}

function updateIndexData(data) {
    // Update indices in real-time from WebSocket
    if (data.symbol === 'NIFTY') {
        document.getElementById('niftyLive').textContent = data.last_price?.toFixed(2) || '--';
    } else if (data.symbol === 'BANKNIFTY') {
        document.getElementById('bankniftyLive').textContent = data.last_price?.toFixed(2) || '--';
    }
}

// Futures OI
async function loadFuturesOI() {
    try {
        const response = await apiCallWithUser('/indices/futures-oi');
        if (response && response.success) {
            displayFuturesOI(response.data);
        }
    } catch (error) {
        document.getElementById('futuresOI').innerHTML = 
            '<div class="loading">Error loading OI data</div>';
    }
}

function displayFuturesOI(data) {
    const container = document.getElementById('futuresOI');
    if (!container) return;
    
    // Display OI data
    container.innerHTML = `
        <div class="index-card">
            <h3>NIFTY OI</h3>
            <div class="index-value">${data.nifty?.oi || '--'}</div>
            <div class="index-details">
                <div>Change: <span>${data.nifty?.oi_change || '--'}</span></div>
            </div>
        </div>
        <div class="index-card">
            <h3>BANKNIFTY OI</h3>
            <div class="index-value">${data.banknifty?.oi || '--'}</div>
            <div class="index-details">
                <div>Change: <span>${data.banknifty?.oi_change || '--'}</span></div>
            </div>
        </div>
    `;
}

// Filter and Sort
function filterStocks(containerId, searchTerm) {
    const container = document.getElementById(containerId);
    const cards = container.querySelectorAll('.stock-card');
    
    cards.forEach(card => {
        const name = card.querySelector('.stock-name').textContent.toLowerCase();
        if (name.includes(searchTerm.toLowerCase())) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function sortStocks(containerId, sortBy) {
    const container = document.getElementById(containerId);
    const cards = Array.from(container.querySelectorAll('.stock-card'));
    
    cards.sort((a, b) => {
        let aVal, bVal;
        
        if (sortBy === 'change') {
            aVal = parseFloat(a.querySelector('.stock-change').textContent) || 0;
            bVal = parseFloat(b.querySelector('.stock-change').textContent) || 0;
        } else if (sortBy === 'volume') {
            aVal = parseFloat(a.querySelector('.stock-detail-value').textContent) || 0;
            bVal = parseFloat(b.querySelector('.stock-detail-value').textContent) || 0;
        } else {
            // Score
            const aScore = a.querySelector('.stock-score');
            const bScore = b.querySelector('.stock-score');
            aVal = aScore ? parseFloat(aScore.textContent.match(/\d+/)?.[0]) || 0 : 0;
            bVal = bScore ? parseFloat(bScore.textContent.match(/\d+/)?.[0]) || 0 : 0;
        }
        
        return sortBy === 'change' || sortBy === 'score' ? bVal - aVal : bVal - aVal;
    });
    
    cards.forEach(card => container.appendChild(card));
}

// Payment Modal
function showPaymentModal(amount, plan) {
    document.getElementById('paymentAmount').textContent = `₹${amount}`;
    document.getElementById('paymentPlan').textContent = plan === 'monthly' ? 'Monthly Plan' : '5 Months Plan';
    document.getElementById('paymentModal').style.display = 'block';
    window.currentPayment = { amount, plan };
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
    document.getElementById('paymentForm').reset();
}

async function handlePaymentSubmit(e) {
    e.preventDefault();
    
    const transactionId = document.getElementById('transactionId').value;
    const upiId = document.getElementById('upiId').value;
    const { amount, plan } = window.currentPayment;
    
    try {
        const response = await apiCallWithUser('/user/payment', {
            method: 'POST',
            body: JSON.stringify({
                userId,
                amount,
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
}

// Heatmap
async function loadHeatmap() {
    try {
        const response = await window.loadHeatmap({ category: currentCategory, limit: 50 });
        if (response && response.success && response.data) {
            displayHeatmap(response.data);
        } else if (response && response.data) {
            displayHeatmap(response.data);
        } else if (response && response.all) {
            displayHeatmap(response);
        } else if (Array.isArray(response)) {
            displayHeatmap({ all: response });
        } else {
            displayHeatmap({ all: [] });
        }
    } catch (error) {
        console.error('Error loading heatmap:', error);
        displayHeatmap({ all: [] });
    }
}

function displayHeatmap(data) {
    const container = document.getElementById('heatmap');
    if (!container) return;
    
    if (!data.all || data.all.length === 0) {
        container.innerHTML = '<div class="loading">No heatmap data available</div>';
        return;
    }
    
    // Create heatmap grid
    const grid = document.createElement('div');
    grid.className = 'heatmap-grid';
    grid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px;';
    
    data.all.slice(0, 50).forEach(stock => {
        const cell = document.createElement('div');
        cell.className = 'heatmap-cell';
        const opacity = stock.intensity || 0.5;
        const bgColor = stock.color === 'green' 
            ? `rgba(16, 185, 129, ${opacity})` 
            : `rgba(239, 68, 68, ${opacity})`;
        
        cell.style.cssText = `
            background: ${bgColor};
            padding: 12px;
            border-radius: 8px;
            text-align: center;
            color: white;
            font-weight: 600;
            font-size: 12px;
        `;
        
        cell.innerHTML = `
            <div style="font-weight: 700; margin-bottom: 4px;">${stock.symbol}</div>
            <div style="font-size: 11px;">${stock.changePercent}%</div>
            <div style="font-size: 10px; opacity: 0.9;">₹${parseFloat(stock.price).toFixed(2)}</div>
        `;
        
        grid.appendChild(cell);
    });
    
    container.innerHTML = '';
    container.appendChild(grid);
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('paymentModal');
    if (event.target === modal) {
        closePaymentModal();
    }
}

