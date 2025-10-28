/**
 * BASIC JAVASCRIPT CALCULATOR LOGIC
 * Handles button clicks, updates the display, and performs arithmetic operations.
 */

// Global variables
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// Variable to store the current input string for calculation
let currentInput = '';
// Flag to check if the last action was equals (=), 
// useful for starting a new calculation immediately
let lastOperationWasEquals = false; 

/**
 * Updates the calculator display with the current input string.
 */
function updateDisplay() {
    // If the input is empty, show 0, otherwise show the input
    display.value = currentInput === '' ? '0' : currentInput;
}

/**
 * Clears the current input and resets the display.
 */
function clearDisplay() {
    currentInput = '';
    lastOperationWasEquals = false;
    updateDisplay();
}

/**
 * Handles the calculation when the '=' button is pressed.
 */
function calculateResult() {
    if (currentInput === '') return;

    try {
        // Replace user-friendly symbols (×, ÷) with JS-compatible symbols (*, /)
        let calculation = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        
        // Use the built-in eval() function to securely execute the arithmetic expression.
        // NOTE: In a professional production environment, eval() is often avoided
        // due to security concerns, and a custom expression parser would be used.
        let result = eval(calculation);

        // Handle division by zero
        if (result === Infinity || result === -Infinity) {
            currentInput = 'Error: Div by Zero';
        } else {
            // Round the result to handle floating point inaccuracies (e.g., 0.1 + 0.2)
            // Use toPrecision to avoid scientific notation for small/large numbers
            currentInput = result.toPrecision(12).replace(/\.?0+$/, "");
        }
        
        lastOperationWasEquals = true;

    } catch (e) {
        // Basic error handling for invalid expressions (e.g., "5 + * 6")
        currentInput = 'Error';
    }

    updateDisplay();
}

/**
 * Handles clicks on numbers, decimals, and operators.
 * @param {string} value - The data-value attribute of the clicked button.
 */
function handleInput(value) {
    if (lastOperationWasEquals) {
        // If the last action was '=', start a new calculation unless the new input is an operator
        if ('+-*/'.includes(value)) {
            // If it's an operator, continue the calculation with the previous result
            lastOperationWasEquals = false;
        } else {
            // If it's a number, clear and start fresh
            currentInput = '';
            lastOperationWasEquals = false;
        }
    }

    // Replace the 'DEL' symbol with logic to remove the last character
    if (value === '%') {
        currentInput = currentInput.slice(0, -1);
    } 
    // Prevent multiple decimals in a single number sequence (basic check)
    else if (value === '.' && currentInput.slice(-1) === '.') {
        return;
    }
    // Prevent multiple sequential operators
    else if ('+-*/'.includes(value) && '+-/*'.includes(currentInput.slice(-1))) {
        // Replace the last operator with the new one
        currentInput = currentInput.slice(0, -1) + value.replace('*', '×').replace('/', '÷');
    } 
    // Limit the length of the display to prevent overflow
    else if (currentInput.length < 20) {
        // Append the new value, replacing * and / with user-friendly symbols
        currentInput += value.replace('*', '×').replace('/', '÷');
    }

    updateDisplay();
}

/**
 * Main function to attach all event listeners to the buttons.
 */
function initializeCalculator() {
    // Loop through all buttons and add a click event listener
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;
            const type = button.dataset.type;

            if (type === 'clear') {
                clearDisplay();
            } else if (type === 'equals') {
                calculateResult();
            } else {
                handleInput(value);
            }
        });
    });
    
    // Initial display setup
    updateDisplay();
}

// Run the initialization function when the script loads
initializeCalculator();