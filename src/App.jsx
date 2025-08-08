import "./App.css";
import DiceRoller from "/templates/dice-roller/DiceRoller.jsx";
import MortgageCalculator from "/templates/mortgage-calculator/MortgageCalculator.jsx";
import TemperatureConverter from "../templates/temperature-converter/TemperatureConverter";
import TrafficLight from "../templates/traffic-light/TrafficLight";

export default function App() {
  return (
    <main>
      <DiceRoller />
      <MortgageCalculator />
      <TrafficLight />
      <TemperatureConverter />
    </main>
  );
}
