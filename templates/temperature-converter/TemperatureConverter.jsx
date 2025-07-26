import { useState } from 'react';
import './TemperatureConverter.css';

const TemperatureConverter = () => {
  // TODO: Add state for temperature, input scale, results, and error

  // TODO: Implement temperature conversion functions
  // Celsius ↔ Fahrenheit: °F = (°C × 9/5) + 32
  // Celsius ↔ Kelvin: K = °C + 273.15
  // Fahrenheit ↔ Kelvin: K = (°F − 32) × 5/9 + 273.15

  // TODO: Add input validation for non-numerical values

  return (
    <div className="temperature-converter">
      {/* TODO: Add temperature input */}
      {/* TODO: Add scale selector (Celsius, Fahrenheit, Kelvin) */}
      {/* TODO: Add convert button */}
      {/* TODO: Display error messages */}
      {/* TODO: Display converted temperatures (rounded to 2 decimal places) */}
    </div>
  );
};

export default TemperatureConverter;