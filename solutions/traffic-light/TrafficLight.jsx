import { useState, useEffect } from 'react';
import './TrafficLight.css';

const TrafficLight = () => {
  const [currentLight, setCurrentLight] = useState('red');
  
  useEffect(() => {
    const intervals = {
      red: 4000,
      yellow: 500,
      green: 3000
    };
    
    const timer = setTimeout(() => {
      switch (currentLight) {
        case 'red':
          setCurrentLight('green');
          break;
        case 'green':
          setCurrentLight('yellow');
          break;
        case 'yellow':
          setCurrentLight('red');
          break;
      }
    }, intervals[currentLight]);
    
    return () => clearTimeout(timer);
  }, [currentLight]);

  return (
    <div className="traffic-light-container">
      <h2>Traffic Light</h2>
      <div className="traffic-light">
        <div className={`light red ${currentLight === 'red' ? 'active' : ''}`}></div>
        <div className={`light yellow ${currentLight === 'yellow' ? 'active' : ''}`}></div>
        <div className={`light green ${currentLight === 'green' ? 'active' : ''}`}></div>
      </div>
      <div className="status">
        Current: <span className={`status-text ${currentLight}`}>{currentLight.toUpperCase()}</span>
      </div>
    </div>
  );
};

export default TrafficLight;