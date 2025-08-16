import React from 'react';
import './Results.css';

const Results = ({ results }) => {
  if (!results || !results.success) {
    return null;
  }

  const formatPercentage = (decimal) => {
    return (decimal * 100).toFixed(1) + '%';
  };

  const getPlayerLabel = (playerKey) => {
    const parts = playerKey.split('_');
    const suit1 = parts[0];
    const num1 = parts[1];
    const suit2 = parts[2];
    const num2 = parts[3];
    
    const getCardDisplay = (suit, num) => {
      const suitSymbols = {
        'heart': '♥',
        'diamond': '♦',
        'club': '♣',
        'spade': '♠'
      };
      
      const numDisplay = {
        '11': 'J',
        '12': 'Q',
        '13': 'K',
        '14': 'A'
      };
      
      const displayNum = numDisplay[num] || num;
      const suitSymbol = suitSymbols[suit];
      const color = suit === 'heart' || suit === 'diamond' ? '#dc3545' : '#000';
      
      return (
        <span style={{ color }}>
          {displayNum}{suitSymbol}
        </span>
      );
    };
    
    return (
      <div className="player-cards-display">
        {getCardDisplay(suit1, num1)} {getCardDisplay(suit2, num2)}
      </div>
    );
  };

  const sortedResults = Object.entries(results.win_rates)
    .sort(([,a], [,b]) => b - a);

  return (
    <div className="results-container">
      <h3 className="results-title">Simulation Results</h3>
      
      <div className="results-summary">
        <div className="summary-item">
          <span className="summary-label">Total Simulations:</span>
          <span className="summary-value">{results.iterations.toLocaleString()}</span>
        </div>
      </div>
      
      <div className="win-rates">
        <h4>Win Probabilities</h4>
        <div className="rates-list">
          {sortedResults.map(([playerKey, winRate], index) => (
            <div key={playerKey} className={`rate-item ${index === 0 ? 'winner' : ''}`}>
              <div className="player-info">
                <span className="player-number">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'} Player {index + 1}
                </span>
                <div className="player-cards">
                  {getPlayerLabel(playerKey)}
                </div>
              </div>
              <div className="win-rate">
                <span className="percentage">{formatPercentage(winRate)}</span>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${winRate * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="results-footer">
        <p className="disclaimer">
          * Results are based on Monte Carlo simulation. Higher iteration counts provide more accurate results.
        </p>
      </div>
    </div>
  );
};

export default Results; 