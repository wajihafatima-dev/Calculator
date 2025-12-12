let currentValue = '0';
let previousValue = null;
let operation = null;
let waitingForOperand = false;

const currentDisplay = document.getElementById('currentDisplay');
const previousDisplay = document.getElementById('previousDisplay');

function updateDisplay() {
  currentDisplay.textContent = currentValue;
  previousDisplay.textContent = previousValue !== null && operation ? `${previousValue} ${operation}` : '';
}

function handleNumber(num) {
  if (waitingForOperand) {
    currentValue = num;
    waitingForOperand = false;
  } else {
    currentValue = currentValue === '0' ? num : currentValue + num;
  }
  updateDisplay();
}

function handleDecimal() {
  if (waitingForOperand) {
    currentValue = '0.';
    waitingForOperand = false;
  } else if (!currentValue.includes('.')) {
    currentValue += '.';
  }
  updateDisplay();
}

function handleClear() {
  currentValue = '0';
  previousValue = null;
  operation = null;
  waitingForOperand = false;
  updateDisplay();
}

function handleDelete() {
  if (!waitingForOperand) {
    currentValue = currentValue.slice(0, -1) || '0';
    updateDisplay();
  }
}

function performOperation(nextOperation) {
  const inputValue = parseFloat(currentValue);
  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operation) {
    switch(operation) {
      case '+': previousValue += inputValue; break;
      case '-': previousValue -= inputValue; break;
      case '×': previousValue *= inputValue; break;
      case '÷': previousValue = inputValue !== 0 ? previousValue / inputValue : 0; break;
    }
  }
  operation = nextOperation;
  waitingForOperand = true;
  updateDisplay();
}

function handleEquals() {
  if (operation && previousValue !== null) {
    performOperation(operation);
    currentValue = String(previousValue);
    previousValue = null;
    operation = null;
    waitingForOperand = true;
    updateDisplay();
  }
}

document.querySelectorAll('.number').forEach(button => {
  button.addEventListener('click', () => handleNumber(button.dataset.num));
});

document.getElementById('decimal').addEventListener('click', handleDecimal);
document.getElementById('clear').addEventListener('click', handleClear);
document.getElementById('delete').addEventListener('click', handleDelete);
document.getElementById('equals').addEventListener('click', handleEquals);

document.querySelectorAll('.operator').forEach(button => {
  button.addEventListener('click', () => performOperation(button.dataset.op));
});

window.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') handleNumber(e.key);
  if (e.key === '.') handleDecimal();
  if (e.key === '+' || e.key === '-') performOperation(e.key);
  if (e.key === '*') performOperation('×');
  if (e.key === '/') performOperation('÷');
  if (e.key === 'Enter' || e.key === '=') handleEquals();
  if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') handleClear();
  if (e.key === 'Backspace') handleDelete();
});
