import { useState } from "react";
import "./Calculator.css";
import AddButton from "./AddButton";
import SubtractButton from "./SubtractButton";
import MultiplyButton from "./MultiplyButton";
import DivideButton from "./DivideButton";

const Calculator = () => {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [result, setResult] = useState<number>(0);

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
          <AddButton num1={num1} num2={num2} onResult={setResult} />
          <SubtractButton num1={num1} num2={num2} onResult={setResult} />
          <MultiplyButton num1={num1} num2={num2} onResult={setResult} />
          <DivideButton num1={num1} num2={num2} onResult={setResult} />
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
