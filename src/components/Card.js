import React from 'react';
import './Card.css';

const Card = ({ card, isSelected, onClick, disabled }) => {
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

  const handleClick = () => {
    if (!disabled) {
      onClick();
    }
  };

  return (
    <div
      className={`card ${isSelected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
    >
      <div className="card-content">
        <div className="card-value" style={{ color: getSuitColor(card.suit) }}>
          {getCardValue(card.number)}
        </div>
        <div className="card-suit" style={{ color: getSuitColor(card.suit) }}>
          {getSuitSymbol(card.suit)}
        </div>
      </div>
    </div>
  );
};

export default Card; 