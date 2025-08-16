import React from 'react';
import './PlayerHand.css';
import Card from './Card';

const PlayerHand = ({ player, cards, onRemoveCard }) => {
  const getSuitSymbol = (suit) => {
    switch (suit) {
      case 'heart': return '♥';
      case 'diamond': return '♦';
      case 'club': return '♣';
      case 'spade': return '♠';
      default: return '';
    }
  };

  const getSuitColor = (suit) => {
    return suit === 'heart' || suit === 'diamond' ? '#dc3545' : '#000';
  };

  const getCardValue = (number) => {
    switch (number) {
      case 11: return 'J';
      case 12: return 'Q';
      case 13: return 'K';
      case 14: return 'A';
      default: return number.toString();
    }
  };

  return (
    <div className="player-hand">
      <h3 className="player-title">{player}</h3>
      <div className="hand-cards">
        {cards.length === 0 ? (
          <div className="empty-hand">
            <div className="empty-card">
              <span>?</span>
            </div>
            <div className="empty-card">
              <span>?</span>
            </div>
          </div>
        ) : (
          cards.map((card, index) => (
            <div key={index} className="hand-card-container">
              <div className="hand-card">
                <div className="card-value" style={{ color: getSuitColor(card.suit) }}>
                  {getCardValue(card.number)}
                </div>
                <div className="card-suit" style={{ color: getSuitColor(card.suit) }}>
                  {getSuitSymbol(card.suit)}
                </div>
              </div>
              <button
                className="remove-card-btn"
                onClick={() => onRemoveCard(index)}
                title="Remove card"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
      <div className="hand-status">
        {cards.length === 0 && <span className="status-text">No cards selected</span>}
        {cards.length === 1 && <span className="status-text">1 card selected</span>}
        {cards.length === 2 && <span className="status-text status-complete">Hand complete!</span>}
        {cards.length > 2 && <span className="status-text status-error">Too many cards!</span>}
      </div>
    </div>
  );
};

export default PlayerHand; 