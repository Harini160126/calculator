const display = document.getElementById("display");
const historyList = document.getElementById("history");
const historyContainer = document.getElementById("historyContainer");

function appendValue(value) {
    const operators = ['+', '-', '*', '/'];
    const current = display.value;
    const lastChar = current.slice(-1);

    // Prevent starting with * or /
    if (current === '' && (value === '*' || value === '/')) {
        return;
    }

    // Allow negative number at start
    if (current === '' && value === '-') {
        display.value += value;
        return;
    }

    // Prevent consecutive operators
    if (
        operators.includes(lastChar) &&
        operators.includes(value)
    ) {
        return;
    }

    display.value += value;
}

function openHistory() {
    window.location.href = "history.html";
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate() {
    try {
        const expression = display.value;
        const result = eval(expression);

        // Get existing history
        let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

        // Add new calculation at the top
        history.unshift(`${expression} = ${result}`);

        // Save updated history
        localStorage.setItem(
            "calcHistory",
            JSON.stringify(history)
        );

        display.value = result;

    } catch {
        display.value = "Error";
    }
}

function toggleHistory(){
    if(historyContainer.style.display === "block"){
        historyContainer.style.display = "none";
    }
    else{
        historyContainer.style.display = "block";
    }
}

/* Keyboard Support */

document.addEventListener("keydown",(event)=>{

    const key = event.key;

    if(
        !isNaN(key) ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ){
        display.value += key;
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        deleteLast();
    }

    if(key === "Escape"){
        clearDisplay();
    }
});