import React from 'react';

function BreakoutAnalysis({ data }) {
  if (!data || !data.breakout_probability) {
    return null;
  }

  const breakoutProb = data.breakout_probability;
  const breakdownProb = data.breakdown_probability;
  const sidewaysProb = data.sideways_probability;

  const getProbabilityColor = (prob) => {
    if (prob >= 60) return '#10b981'; // green
    if (prob >= 40) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const getRecommendationColor = (rec) => {
    if (rec.includes('Breakout') || rec.includes('Long')) return '#10b981';
    if (rec.includes('Breakdown') || rec.includes('Short')) return '#ef4444';
    return '#6b7280';
  };

  return (
    <div className="score-card">
      <h3>🎯 Breakout/Breakdown Analysis</h3>
      
      <div className="probability-breakdown">
        <div className="prob-item">
          <div className="prob-label">Breakout Probability</div>
          <div className="prob-bar-container">
            <div 
              className="prob-bar"
              style={{
                width: `${breakoutProb}%`,
                backgroundColor: getProbabilityColor(breakoutProb)
              }}
            >
              <span className="prob-value">{breakoutProb}%</span>
            </div>
          </div>
        </div>
        
        <div className="prob-item">
          <div className="prob-label">Breakdown Probability</div>
          <div className="prob-bar-container">
            <div 
              className="prob-bar"
              style={{
                width: `${breakdownProb}%`,
                backgroundColor: getProbabilityColor(breakdownProb)
              }}
            >
              <span className="prob-value">{breakdownProb}%</span>
            </div>
          </div>
        </div>
        
        <div className="prob-item">
          <div className="prob-label">Sideways Movement</div>
          <div className="prob-bar-container">
            <div 
              className="prob-bar"
              style={{
                width: `${sidewaysProb}%`,
                backgroundColor: '#6b7280'
              }}
            >
              <span className="prob-value">{sidewaysProb}%</span>
            </div>
          </div>
        </div>
      </div>
      
      {data.recommendation && (
        <div 
          className="recommendation"
          style={{ borderLeftColor: getRecommendationColor(data.recommendation) }}
        >
          <strong>💡 Recommendation:</strong>
          <p>{data.recommendation}</p>
        </div>
      )}
      
      {data.distance_to_resistance_pct && (
        <div className="distance-info">
          <p>Distance to Resistance: <strong>+{data.distance_to_resistance_pct}%</strong></p>
        </div>
      )}
      
      {data.distance_to_support_pct && (
        <div className="distance-info">
          <p>Distance to Support: <strong>-{data.distance_to_support_pct}%</strong></p>
        </div>
      )}
    </div>
  );
}

export default BreakoutAnalysis;

