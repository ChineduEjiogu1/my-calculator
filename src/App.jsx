import './App.css';
import { useState } from 'react';

  const operations = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
  '%': (a, b) => a % b,
};

const calculate = (a, b, op) => operations[op](a, b);

const App = () => {

  const [display, setDisplay] = useState('0');
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [shouldReplace, setShouldReplace] = useState(true);

 const handleDigit = (digit) => {
  if (shouldReplace) {
    setDisplay(digit);
    setShouldReplace(false);
  } else {
    setDisplay(display + digit);
  }
};

  const handleClear = () => {
    setDisplay('0');
    setStoredValue(null);
    setOperator(null);
    setShouldReplace(true);
  };

  const handleOperator = (op) => {
  setStoredValue(display);
  setOperator(op);
  setShouldReplace(true);
};

const handleEquals = () => {
  if (operator === null) return;
  const result = calculate(parseFloat(storedValue), parseFloat(display), operator);
  setDisplay(String(result));
  setStoredValue(null);
  setOperator(null);
  setShouldReplace(true);
};

  return (
    <div className="calculator">
      <div className="display">{display}</div>

        <button className="clear" onClick={handleClear}>C</button>
        <button className="operator" onClick={() => handleOperator('%')}>%</button>
        <button className="operator" onClick={() => handleOperator('/')}>/</button>
        <button className="operator" onClick={() => handleOperator('*')}>*</button>

        <button onClick={() => handleDigit('7')}>7</button>
        <button onClick={() => handleDigit('8')}>8</button>
        <button onClick={() => handleDigit('9')}>9</button>
        <button className="operator" onClick={() => handleOperator('-')}>-</button>

        <button onClick={() => handleDigit('4')}>4</button>
        <button onClick={() => handleDigit('5')}>5</button>
        <button onClick={() => handleDigit('6')}>6</button>
        <button className="operator" onClick={() => handleOperator('+')}>+</button>

        <button onClick={() => handleDigit('1')}>1</button>
        <button onClick={() => handleDigit('2')}>2</button>
        <button onClick={() => handleDigit('3')}>3</button>
        <button className="equals" onClick={handleEquals}>=</button>

        <button onClick={() => handleDigit('0')}>0</button> 
</div>
  );
};

export default App;