# Online Poker Calculator

A comprehensive Texas Hold'em poker hand evaluator and win rate calculator built with React and TypeScript, running entirely in the browser.

## Features

### Core Poker Logic
- **Complete Hand Evaluation**: Implements all standard poker hand rankings
  - Straight Flush (highest)
  - Four of a Kind
  - Full House
  - Flush
  - Straight
  - Three of a Kind
  - Two Pair
  - One Pair
  - High Card (lowest)

### Game Simulation
- **Heads-up Poker**: Supports 2-player games
- **Monte Carlo Simulation**: Calculates win probabilities through thousands of iterations
- **Community Board**: Handles 5-card community board scenarios
- **Tie Breaking**: Properly resolves ties using kicker cards

### Web Interface
- **Interactive Card Selection**: Visual deck interface for choosing hole cards
- **Real-time Results**: Instant calculation and display of hand rankings
- **Win Rate Analysis**: Shows probability of winning for each player
- **Responsive Design**: Works on desktop and mobile devices
- **No Backend Required**: Runs entirely in the browser using TypeScript

## Technical Details

### Frontend (React)
- **Modern UI**: Clean, intuitive interface for card selection
- **State Management**: Tracks selected cards and prevents duplicates
- **Real-time Updates**: Immediate feedback on hand selection and results

### TypeScript Implementation
- **Native JavaScript**: All poker logic runs in native TypeScript/JavaScript
- **Card Representation**: Tuples of (suit, number) where number 2-14 (Ace = 14)
- **Hand Detection**: Efficient algorithms for each poker hand type
- **Simulation Engine**: Configurable iteration count for accurate probability calculation

## Usage

### Web Application
1. Open the web interface
2. Select cards for both players (no waiting required)
3. Select 2 cards for Player 1 (click on cards from the deck)
4. Select 2 cards for Player 2 (remaining cards)
5. Click "Calculate Results" to run the simulation
6. View hand rankings, winners, and win probabilities

## Installation

### Prerequisites
- Node.js 14+
- npm or yarn

### Setup
1. Clone the repository
2. Install Node dependencies: `npm install`
3. Start the development server: `npm start`

## Project Structure
```
online_poker_calculator/
├── main.py              # Original poker logic (for reference)
├── README.md            # This file
├── package.json         # Node.js dependencies
├── start.sh             # Startup script for macOS/Linux
├── start.bat            # Startup script for Windows
├── public/              # Static assets
│   └── index.html       # Main HTML with Pyodide script
└── src/                 # React source code
    ├── components/      # React components
    ├── pokerLogic.ts    # TypeScript poker functions
    ├── App.js           # Main application
    └── index.js         # Entry point
```

## Algorithm Details

### Hand Evaluation
The system uses a hierarchical approach to evaluate hands:
1. Check for highest-ranking hand first (Straight Flush)
2. Work down through all hand types
3. For each hand type, extract the best 5 cards
4. Use kicker cards for tie-breaking

### Win Rate Calculation
- Runs configurable number of simulations (default: 1000)
- For each simulation, deals random community cards
- Tracks wins and calculates probability distribution
- Handles ties by splitting win probability

## How It Works

1. **Instant Loading**: The application loads immediately with no runtime dependencies
2. **TypeScript Execution**: All poker logic runs in native JavaScript/TypeScript
3. **No Server Required**: Everything happens client-side for instant results
4. **Cross-platform**: Works on any device with a modern web browser

## Browser Compatibility

- **Chrome**: 88+ (recommended)
- **Firefox**: 78+
- **Safari**: 14+
- **Edge**: 88+

## Performance Notes

- **Instant Loading**: No waiting time, loads immediately
- **Fast Execution**: Native JavaScript performance for all calculations
- **Simulation Speed**: Performance depends on device capabilities and iteration count
- **Memory Usage**: Minimal memory footprint, no additional runtime overhead

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve the poker calculator.

## License

This project is open source and available under the MIT License. 