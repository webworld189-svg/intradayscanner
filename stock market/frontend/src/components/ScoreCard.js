import React from 'react';

function ScoreCard({ score }) {
  const getScoreColor = (value, max) => {
    const percentage = (value / max) * 100;
    if (percentage >= 70) return '#10b981'; // green
    if (percentage >= 50) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  return (
    <div className="score-card">
      <h3>📊 Scoring (0-15)</h3>
      <div className="score-breakdown">
        <div className="score-item">
          <span className="score-label">Technical Analysis</span>
          <span 
            className="score-value"
            style={{ color: getScoreColor(score.technical_score, 5) }}
          >
            {score.technical_score}/5
          </span>
        </div>
        <div className="score-item">
          <span className="score-label">Fundamental Analysis</span>
          <span 
            className="score-value"
            style={{ color: getScoreColor(score.fundamental_score, 5) }}
          >
            {score.fundamental_score}/5
          </span>
        </div>
        <div className="score-item">
          <span className="score-label">News Sentiment</span>
          <span 
            className="score-value"
            style={{ color: getScoreColor(score.news_score, 5) }}
          >
            {score.news_score}/5
          </span>
        </div>
        <div className="total-score">
          <div>Total Score</div>
          <div 
            className="total-score-value"
            style={{ color: getScoreColor(score.total_score, 15) }}
          >
            {score.total_score}/15
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScoreCard;

