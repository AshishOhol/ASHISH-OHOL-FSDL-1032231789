let display = document.getElementById('display');
let currentValue = '0';

function updateDisplay() {
    display.textContent = currentValue;
}

function clearScreen() {
    currentValue = '0';
    updateDisplay();
}

function appendValue(value) {
    if (currentValue === '0' || currentValue === 'Error') {
        currentValue = value;
    } else {
        currentValue += value;
    }
    updateDisplay();
}

function toggleSign() {
    if (currentValue !== '0' && currentValue !== 'Error') {
        if (currentValue.startsWith('-')) {
            currentValue = currentValue.substring(1);
        } else {
            currentValue = '-' + currentValue;
        }
        updateDisplay();
    }
}

function percentage() {
    try {
        currentValue = (eval(currentValue) / 100).toString();
        updateDisplay();
    } catch {
        currentValue = 'Error';
        updateDisplay();
    }
}

function calculate() {
    try {
        currentValue = eval(currentValue.replace('×', '*').replace('÷', '/')).toString();
        updateDisplay();
    } catch {
        currentValue = 'Error';
        updateDisplay();
    }
}
