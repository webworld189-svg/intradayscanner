import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import ChatMessage from '../components/ChatMessage';
import ScoreCard from '../components/ScoreCard';
import PriceChart from '../components/PriceChart';
import SupportResistance from '../components/SupportResistance';
import BreakoutAnalysis from '../components/BreakoutAnalysis';
import ChartUpload from '../components/ChartUpload';
import ChartAnalysisResult from '../components/ChartAnalysisResult';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function ChatPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Namaste! Main aapka Stock Market AI Assistant hoon. Main aapki stocks, crypto, aur market se related har question ka answer de sakta hoon. Kya aapko kisi specific stock ya crypto ke baare mein jaanna hai?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [currentScore, setCurrentScore] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [chartAnalysisResult, setChartAnalysisResult] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = {
      type: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setCurrentAnalysis(null);
    setCurrentScore(null);
    setChartData(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        message: input,
        user_id: 'default'
      });

      const botMessage = {
        type: 'bot',
        text: response.data.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);

      // Update analysis, score, and chart data if available
      if (response.data.analysis) {
        setCurrentAnalysis(response.data.analysis);
      }
      if (response.data.score) {
        setCurrentScore(response.data.score);
      }
      if (response.data.charts_data) {
        setChartData(response.data.charts_data);
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        type: 'bot',
        text: 'Sorry, kuch error aa gaya. Kripya phir se try karein ya backend server check karein.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <button className="home-button" onClick={() => navigate('/')}>
            🏠 Home
          </button>
          <h1>📈 Stock Market AI Chatbot</h1>
          <p>Your Personal Financial Assistant</p>
        </header>

        <div className="main-content">
          <div className="chat-container">
            <div className="messages">
              {messages.map((msg, idx) => (
                <ChatMessage key={idx} message={msg} />
              ))}
              {loading && (
                <div className="message bot-message">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="input-form">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="AAPL ka analysis do, ya Bitcoin ka price batao..."
                className="chat-input"
                disabled={loading}
              />
              <button type="submit" className="send-button" disabled={loading}>
                Send
              </button>
            </form>
          </div>

          <div className="sidebar">
            {currentScore && (
              <ScoreCard score={currentScore} />
            )}
            {currentAnalysis?.technical?.support_resistance && (
              <SupportResistance data={currentAnalysis.technical.support_resistance} />
            )}
            {currentAnalysis?.technical?.breakout_analysis && (
              <BreakoutAnalysis data={currentAnalysis.technical.breakout_analysis} />
            )}
            {currentAnalysis && (
              <div className="analysis-card">
                <h3>📊 Technical Analysis</h3>
                <div className="analysis-details">
                  {currentAnalysis.technical && (
                    <div className="analysis-section">
                      <h4>Indicators</h4>
                      <p>RSI: {currentAnalysis.technical.rsi?.toFixed(2) || 'N/A'}</p>
                      <p>MACD: {currentAnalysis.technical.macd?.toFixed(2) || 'N/A'}</p>
                      <p>Trend: <strong>{currentAnalysis.technical.trend || 'N/A'}</strong></p>
                    </div>
                  )}
                  {currentAnalysis.news_sentiment && (
                    <div className="analysis-section">
                      <h4>News Sentiment</h4>
                      <p>Score: {currentAnalysis.news_sentiment.sentiment_score?.toFixed(2) || 'N/A'}</p>
                      <p>Label: {currentAnalysis.news_sentiment.sentiment_label || 'N/A'}</p>
                      <p>Articles: {currentAnalysis.news_sentiment.total_articles || 0}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
            {chartData && (
              <PriceChart data={chartData} />
            )}
            <ChartUpload onAnalysisComplete={(data) => {
              setChartAnalysisResult(data);
              // Add bot message about chart analysis
              const botMessage = {
                type: 'bot',
                text: `Chart analysis complete! ${data.chart_analysis?.recommendation || 'Check the analysis panel for details.'}`,
                timestamp: new Date()
              };
              setMessages(prev => [...prev, botMessage]);
            }} />
            {chartAnalysisResult && (
              <ChartAnalysisResult data={chartAnalysisResult} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;

