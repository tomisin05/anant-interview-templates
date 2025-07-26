import { useState } from 'react';
import './DiceRoller.css';

const DiceRoller = () => {
  const [numDice, setNumDice] = useState(1);
  const [results, setResults] = useState([]);

  const rollDice = () => {
    const newResults = [];
    for (let i = 0; i < numDice; i++) {
      newResults.push(Math.floor(Math.random() * 6) + 1);
    }
    setResults(newResults);
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= 12) {
      setNumDice(value);
    }
  };

  return (
    <div className="dice-roller">
      <h2>Dice Roller</h2>
      <div className="input-section">
        <label>
          Number of dice (1-12):
          <input
            type="number"
            min="1"
            max="12"
            value={numDice}
            onChange={handleInputChange}
          />
        </label>
        <button onClick={rollDice}>Roll</button>
      </div>
      
      {results.length > 0 && (
        <div className="results">
          <h3>Results:</h3>
          <div className="dice-grid">
            {results.map((result, index) => (
              <div key={index} className="die">
                {result}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DiceRoller;