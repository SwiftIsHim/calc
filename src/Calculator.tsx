import { useState } from "react";
import "./Calculator.css";

const Calculator = () => {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [result, setResult] = useState<number>(0);

  const add = () => setResult(num1 + num2);
  const subtract = () => setResult(num1 - num2);
  const multiply = () => setResult(num1 * num2);
  const divide = () => setResult(num1 / num2);

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        <h2>Calculator</h2>

        <div className="input-group">
          <input
            className="calculator-input"
            type="number"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value))}
            placeholder="First number"
          />

          <input
            className="calculator-input"
            type="number"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value))}
            placeholder="Second number"
          />
        </div>

        <div className="button-group">
          <button className="calc-button" onClick={add}>
            +
          </button>
          <button className="calc-button" onClick={subtract}>
            −
          </button>
          <button className="calc-button" onClick={multiply}>
            ×
          </button>
          <button className="calc-button" onClick={divide}>
            ÷
          </button>
        </div>

        <div className="result-container">
          <h3>Result</h3>
          <div className="result-value">{result}</div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
