let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let expression = display.value;

        // Replace ^ with ** for power
        expression = expression.replace(/\^/g, "**");

        let result = eval(expression);
        display.val;
    }
}