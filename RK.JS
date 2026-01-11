let expression = "";
let lastAnswer = 0;

function press(value) {
    if (value === "±") {
        expression = expression.startsWith("-")
            ? expression.substring(1)
            : "-" + expression;
    } else if (value === "√") {
        expression += "Math.sqrt(";
    } else {
        expression += value;
    }
    updateDisplay();
}

function calculate() {
    try {
        let result = eval(expression);
        lastAnswer = result;
        document.getElementById("result").innerText = result;
    } catch {
        document.getElementById("result").innerText = "Error";
    }
}

function clearAll() {
    expression = "";
    document.getElementById("result").innerText = "0";
    updateDisplay();
}

function del() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function useAns() {
    expression += lastAnswer;
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("expression").innerText = expression;
}
