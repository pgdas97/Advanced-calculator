const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const clear = document.getElementById('clear');
const equals = document.getElementById('equals');

let expression = "";

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        if(value) {
            expression += value;
            display.value = expression;
        }
    });
});

clear.addEventListener('click', () => {
    expression = "";
    display.value = "";
});

equals.addEventListener('click', () => {
    try {
        let result = evaluateExpression(expression);
        display.value = result;
        expression = result.toString();
    } catch (err) {
        display.value = "Error";
        expression = "";
    }
});

// Function to handle ^ operator and normal precedence
function evaluateExpression(exp) {
    // Replace ^ with ** for exponentiation
    exp = exp.replace(/\^/g, "**");
    return Function('"use strict"; return (' + exp + ')')();
}
