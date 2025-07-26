import { useState } from 'react';
import './MortgageCalculator.css';

const MortgageCalculator = () => {
  const [loanAmount, setLoanAmount] = useState('');
  const [annualRate, setAnnualRate] = useState('');
  const [loanTerm, setLoanTerm] = useState('');
  const [results, setResults] = useState(null);

  const calculateMortgage = () => {
    const P = parseFloat(loanAmount);
    const annualInterestRate = parseFloat(annualRate) / 100;
    const years = parseFloat(loanTerm);
    
    const i = annualInterestRate / 12;
    const n = years * 12;
    
    const monthlyPayment = P * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
    const totalPayment = monthlyPayment * n;
    const totalInterest = totalPayment - P;
    
    setResults({
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2)
    });
  };

  return (
    <div className="mortgage-calculator">
      <h2>Mortgage Calculator</h2>
      <div className="input-section">
        <div className="input-group">
          <label>Loan Amount ($):</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            placeholder="250000"
          />
        </div>
        
        <div className="input-group">
          <label>Annual Interest Rate (%):</label>
          <input
            type="number"
            step="0.01"
            value={annualRate}
            onChange={(e) => setAnnualRate(e.target.value)}
            placeholder="6.0"
          />
        </div>
        
        <div className="input-group">
          <label>Loan Term (years):</label>
          <input
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value)}
            placeholder="30"
          />
        </div>
        
        <button onClick={calculateMortgage}>Calculate</button>
      </div>
      
      {results && (
        <div className="results">
          <h3>Results:</h3>
          <div className="result-item">
            <span>Monthly Payment:</span>
            <span>${results.monthlyPayment}</span>
          </div>
          <div className="result-item">
            <span>Total Payment:</span>
            <span>${results.totalPayment}</span>
          </div>
          <div className="result-item">
            <span>Total Interest:</span>
            <span>${results.totalInterest}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MortgageCalculator;