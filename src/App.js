import React, { useState } from 'react';
import './App.css';
import Card from './components/Card';
import PlayerHand from './components/PlayerHand';
import Results from './components/Results';
import { calculateWinRate } from './pokerLogic.js';

function App() {
  const [selectedCards, setSelectedCards] = useState({
    player1: [],
    player2: []
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [iterations, setIterations] = useState(1000);

  // Create deck of cards
  const createDeck = () => {
    const suits = ['club', 'diamond', 'heart', 'spade'];
    const numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
    const deck = [];
    
    for (const suit of suits) {
      for (const number of numbers) {
        deck.push({ suit, number });
      }
    }
    return deck;
  };

  const [deck] = useState(createDeck());

  // Check if a card is selected by any player
  const isCardSelected = (card) => {
    return selectedCards.player1.some(c => c.suit === card.suit && c.number === card.number) ||
           selectedCards.player2.some(c => c.suit === card.suit && c.number === card.number);
  };

  // Handle card selection
  const handleCardClick = (card) => {
    if (isCardSelected(card)) {
      // Remove card if already selected
      setSelectedCards(prev => ({
        player1: prev.player1.filter(c => !(c.suit === card.suit && c.number === card.number)),
        player2: prev.player2.filter(c => !(c.suit === card.suit && c.number === card.number))
      }));
    } else {
      // Add card to appropriate player
      if (selectedCards.player1.length < 2) {
        setSelectedCards(prev => ({
          ...prev,
          player1: [...prev.player1, card]
        }));
      } else if (selectedCards.player2.length < 2) {
        setSelectedCards(prev => ({
          ...prev,
          player2: [...prev.player2, card]
        }));
      }
    }
  };

  // Calculate results using TypeScript functions
  const calculateResults = () => {
    if (selectedCards.player1.length !== 2 || selectedCards.player2.length !== 2) {
      alert('Both players must have exactly 2 cards selected');
      return;
    }

    setLoading(true);
    
    // Use setTimeout to simulate async operation and show loading state
    setTimeout(() => {
      try {
        // Convert cards to the format expected by the TypeScript code
        const players = [
          [
            [selectedCards.player1[0].suit, selectedCards.player1[0].number],
            [selectedCards.player1[1].suit, selectedCards.player1[1].number]
          ],
          [
            [selectedCards.player2[0].suit, selectedCards.player2[0].number],
            [selectedCards.player2[1].suit, selectedCards.player2[1].number]
      ],
        ];

        // Run the calculation
        const data = calculateWinRate(players, [], iterations);
        setResults(data);
      } catch (error) {
        console.error('Error calculating results:', error);
        alert('Error calculating results: ' + error.message);
      } finally {
        setLoading(false);
      }
    }, 100); // Small delay to show loading state
  };

  // Reset the game
  const resetGame = () => {
    setSelectedCards({ player1: [], player2: [] });
    setResults(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Texas Hold'em Poker Calculator</h1>
        <p>Select cards for both players and calculate win probabilities</p>
      </header>

      <main className="App-main">
        <div className="game-container">
          <div className="players-section">
            <PlayerHand 
              player="Player 1" 
              cards={selectedCards.player1}
              onRemoveCard={(index) => {
                setSelectedCards(prev => ({
                  ...prev,
                  player1: prev.player1.filter((_, i) => i !== index)
                }));
              }}
            />
            
            <PlayerHand 
              player="Player 2" 
              cards={selectedCards.player2}
              onRemoveCard={(index) => {
                setSelectedCards(prev => ({
                  ...prev,
                  player2: prev.player2.filter((_, i) => i !== index)
                }));
              }}
            />
          </div>

          <div className="controls-section">
            <div className="iterations-control">
              <label htmlFor="iterations">Simulation Iterations:</label>
              <input
                id="iterations"
                type="number"
                min="100"
                max="10000"
                step="100"
                value={iterations}
                onChange={(e) => setIterations(parseInt(e.target.value))}
              />
            </div>
            
            <div className="action-buttons">
              <button 
                className="calculate-btn"
                onClick={calculateResults}
                disabled={loading || selectedCards.player1.length !== 2 || selectedCards.player2.length !== 2}
              >
                {loading ? 'Calculating...' : 'Calculate Results'}
              </button>
              
              <button 
                className="reset-btn"
                onClick={resetGame}
              >
                Reset Game
              </button>
            </div>
          </div>

          {results && (
            <Results results={results} />
          )}
        </div>

        <div className="deck-section">
          <h3>Select Cards from Deck</h3>
          <div className="deck">
            {deck.map((card, index) => (
              <Card
                key={`${card.suit}-${card.number}`}
                card={card}
                isSelected={isCardSelected(card)}
                onClick={() => handleCardClick(card)}
                disabled={isCardSelected(card)}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App; 