import React, { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function ChartUpload({ onAnalysisComplete }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [symbol, setSymbol] = useState('');
  const [marketType, setMarketType] = useState('stock');
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        alert('Please select an image file (PNG, JPG, JPEG)');
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please select a chart image');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      if (symbol) {
        formData.append('symbol', symbol);
      }
      formData.append('market_type', marketType);

      const response = await axios.post(
        `${API_BASE_URL}/analyze-chart`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (onAnalysisComplete) {
        onAnalysisComplete(response.data);
      }

      // Reset form
      setSelectedFile(null);
      setPreview(null);
      setSymbol('');
    } catch (error) {
      console.error('Error uploading chart:', error);
      alert('Error analyzing chart. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="chart-upload-card">
      <h3>📊 Chart Analysis</h3>
      <p className="upload-description">
        Upload a chart screenshot to get AI-powered probability predictions
      </p>

      <div className="upload-section">
        <div className="file-input-wrapper">
          <input
            type="file"
            id="chart-upload"
            accept="image/*"
            onChange={handleFileChange}
            className="file-input"
            disabled={uploading}
          />
          <label htmlFor="chart-upload" className="file-label">
            {selectedFile ? selectedFile.name : 'Choose Chart Image'}
          </label>
        </div>

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Chart preview" />
          </div>
        )}

        <div className="symbol-input-group">
          <input
            type="text"
            placeholder="Symbol (optional, e.g., AAPL, BTC)"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="symbol-input"
            disabled={uploading}
          />
          <select
            value={marketType}
            onChange={(e) => setMarketType(e.target.value)}
            className="market-select"
            disabled={uploading}
          >
            <option value="stock">Stock</option>
            <option value="crypto">Crypto</option>
          </select>
        </div>

        <button
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
          className="analyze-button"
        >
          {uploading ? 'Analyzing...' : 'Analyze Chart'}
        </button>
      </div>
    </div>
  );
}

export default ChartUpload;

