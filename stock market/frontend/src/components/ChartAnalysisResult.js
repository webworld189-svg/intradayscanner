import React from 'react';

function ChartAnalysisResult({ data }) {
  if (!data || !data.chart_analysis) {
    return null;
  }

  const analysis = data.chart_analysis;
  const probabilities = analysis.probabilities || {};
  const patterns = analysis.patterns || [];

  const getProbabilityColor = (prob) => {
    if (prob >= 60) return '#10b981'; // green
    if (prob >= 40) return '#f59e0b'; // yellow
    return '#6b7280'; // gray
  };

  return (
    <div className="chart-analysis-result">
      <h3>📈 Chart Analysis Result</h3>

      {data.symbol && (
        <div className="symbol-badge">
          Analyzing: <strong>{data.symbol}</strong>
        </div>
      )}

      {probabilities && Object.keys(probabilities).length > 0 && (
        <div className="probability-section">
          <h4>Probability Predictions</h4>
          <div className="probability-bars">
            <div className="prob-bar-item">
              <div className="prob-label">Uptrend ↗️</div>
              <div className="prob-bar-container">
                <div
                  className="prob-bar"
                  style={{
                    width: `${probabilities.uptrend || 0}%`,
                    backgroundColor: getProbabilityColor(probabilities.uptrend || 0)
                  }}
                >
                  <span className="prob-value">{probabilities.uptrend || 0}%</span>
                </div>
              </div>
            </div>

            <div className="prob-bar-item">
              <div className="prob-label">Downtrend ↘️</div>
              <div className="prob-bar-container">
                <div
                  className="prob-bar"
                  style={{
                    width: `${probabilities.downtrend || 0}%`,
                    backgroundColor: getProbabilityColor(probabilities.downtrend || 0)
                  }}
                >
                  <span className="prob-value">{probabilities.downtrend || 0}%</span>
                </div>
              </div>
            </div>

            <div className="prob-bar-item">
              <div className="prob-label">Sideways ➡️</div>
              <div className="prob-bar-container">
                <div
                  className="prob-bar"
                  style={{
                    width: `${probabilities.sideways || 0}%`,
                    backgroundColor: '#6b7280'
                  }}
                >
                  <span className="prob-value">{probabilities.sideways || 0}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {patterns && patterns.length > 0 && (
        <div className="patterns-section">
          <h4>Chart Patterns Detected</h4>
          <div className="patterns-list">
            {patterns.map((pattern, idx) => (
              <span key={idx} className="pattern-tag">{pattern}</span>
            ))}
          </div>
        </div>
      )}

      {analysis.recommendation && (
        <div className="recommendation-box">
          <strong>💡 AI Recommendation:</strong>
          <p>{analysis.recommendation}</p>
        </div>
      )}

      {analysis.analysis && (
        <div className="analysis-text">
          <h4>Detailed Analysis</h4>
          <div className="analysis-content">
            {analysis.analysis.split('\n').map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ChartAnalysisResult;

