import React from 'react';

function SupportResistance({ data }) {
  if (!data || !data.nearest_support || !data.nearest_resistance) {
    return null;
  }

  const currentPrice = data.current_price;
  const support = data.nearest_support;
  const resistance = data.nearest_resistance;

  // Calculate distances
  const distanceToResistance = ((resistance - currentPrice) / currentPrice) * 100;
  const distanceToSupport = ((currentPrice - support) / currentPrice) * 100;

  return (
    <div className="score-card">
      <h3>📊 Support & Resistance</h3>
      <div className="sr-levels">
        <div className="sr-item resistance">
          <div className="sr-label">Resistance</div>
          <div className="sr-value">${resistance.toFixed(2)}</div>
          <div className="sr-distance">+{distanceToResistance.toFixed(2)}%</div>
        </div>
        <div className="sr-item current">
          <div className="sr-label">Current Price</div>
          <div className="sr-value">${currentPrice.toFixed(2)}</div>
        </div>
        <div className="sr-item support">
          <div className="sr-label">Support</div>
          <div className="sr-value">${support.toFixed(2)}</div>
          <div className="sr-distance">-{distanceToSupport.toFixed(2)}%</div>
        </div>
      </div>
      
      {data.strong_support_levels && data.strong_support_levels.length > 0 && (
        <div className="strong-levels">
          <h4>Strong Support Levels:</h4>
          <div className="levels-list">
            {data.strong_support_levels.slice(0, 3).map((level, idx) => (
              <span key={idx} className="level-tag">${level.toFixed(2)}</span>
            ))}
          </div>
        </div>
      )}
      
      {data.strong_resistance_levels && data.strong_resistance_levels.length > 0 && (
        <div className="strong-levels">
          <h4>Strong Resistance Levels:</h4>
          <div className="levels-list">
            {data.strong_resistance_levels.slice(0, 3).map((level, idx) => (
              <span key={idx} className="level-tag">${level.toFixed(2)}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SupportResistance;

