import { useState } from 'react';
import './TemperatureConverter.css';

const TemperatureConverter = () => {
  const [temperature, setTemperature] = useState('');
  const [inputScale, setInputScale] = useState('celsius');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const convertTemperature = () => {
    const temp = parseFloat(temperature);
    
    if (isNaN(temp)) {
      setError('Please enter a valid number.');
      setResults(null);
      return;
    }
    
    setError('');
    let celsius, fahrenheit, kelvin;
    
    switch (inputScale) {
      case 'celsius':
        celsius = temp;
        fahrenheit = (temp * 9/5) + 32;
        kelvin = temp + 273.15;
        break;
      case 'fahrenheit':
        celsius = (temp - 32) * 5/9;
        fahrenheit = temp;
        kelvin = (temp - 32) * 5/9 + 273.15;
        break;
      case 'kelvin':
        celsius = temp - 273.15;
        fahrenheit = (temp - 273.15) * 9/5 + 32;
        kelvin = temp;
        break;
    }
    
    setResults({
      celsius: celsius.toFixed(2),
      fahrenheit: fahrenheit.toFixed(2),
      kelvin: kelvin.toFixed(2)
    });
  };

  return (
    <div className="temperature-converter">
      <h2>Temperature Converter</h2>
      <div className="input-section">
        <div className="input-group">
          <label>Temperature:</label>
          <input
            type="number"
            value={temperature}
            onChange={(e) => setTemperature(e.target.value)}
            placeholder="Enter temperature"
          />
        </div>
        
        <div className="input-group">
          <label>Input Scale:</label>
          <select value={inputScale} onChange={(e) => setInputScale(e.target.value)}>
            <option value="celsius">Celsius (°C)</option>
            <option value="fahrenheit">Fahrenheit (°F)</option>
            <option value="kelvin">Kelvin (K)</option>
          </select>
        </div>
        
        <button onClick={convertTemperature}>Convert</button>
      </div>
      
      {error && <div className="error">{error}</div>}
      
      {results && (
        <div className="results">
          <h3>Converted Temperatures:</h3>
          <div className="result-item">
            <span>Celsius:</span>
            <span>{results.celsius} °C</span>
          </div>
          <div className="result-item">
            <span>Fahrenheit:</span>
            <span>{results.fahrenheit} °F</span>
          </div>
          <div className="result-item">
            <span>Kelvin:</span>
            <span>{results.kelvin} K</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemperatureConverter;