import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function PriceChart({ data }) {
  if (!data || !data.dates || !data.prices) {
    return null;
  }

  // Prepare chart data (limit to last 30 days for performance)
  const chartData = data.dates
    .slice(-30)
    .map((date, idx) => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: data.prices[data.prices.length - 30 + idx] || 0
    }));

  return (
    <div className="score-card">
      <h3>📈 Price Chart (Last 30 Days)</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 10 }}
            interval="preserveStartEnd"
          />
          <YAxis 
            tick={{ fontSize: 10 }}
            domain={['auto', 'auto']}
          />
          <Tooltip 
            formatter={(value) => [`$${value.toFixed(2)}`, 'Price']}
            labelStyle={{ color: '#333' }}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#667eea" 
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PriceChart;

