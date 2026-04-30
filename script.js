let display = document.getElementById('display');
let expression = '';

function appendNumber(num) {
    if (num === '.' && expression.includes('.')) {
        return;
    }
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '' || /[+\-*/]$/.test(expression)) {
        return;
    }
    expression += op;
    updateDisplay();
}

function calculate() {
    if (expression === '') {
        return;
    }
    
    try {
        let result = Function('"use strict"; return (' + expression + ')')();
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function updateDisplay() {
    display.value = expression || '0';
}

// Initialize display
updateDisplay();