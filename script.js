// Get elements
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyList = document.getElementById("historyList");

let currentInput = "";

/* -----------------------------
   Function: Update Display
------------------------------ */
function updateDisplay() {
    display.value = currentInput;
}

/* -----------------------------
   Function: Clear Display
------------------------------ */
function clearDisplay() {
    currentInput = "";
    updateDisplay();
}

/* -----------------------------
   Function: Delete Last Character
------------------------------ */
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

/* -----------------------------
   Function: Calculate Result
------------------------------ */
function calculate() {
    try {
        // Prevent invalid ending operators
        if (/[\+\-\*\/.]$/.test(currentInput)) {
            throw new Error("Invalid Expression");
        }

        // Safer alternative to eval
        let result = Function("return " + currentInput)();

        if (!isFinite(result)) {
            throw new Error("Math Error");
        }

        // Add to history
        const historyItem = document.createElement("li");
        historyItem.textContent = `${currentInput} = ${result}`;
        historyList.prepend(historyItem);

        currentInput = result.toString();
        updateDisplay();

    } catch {
        currentInput = "Error";
        updateDisplay();
        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}

/* -----------------------------
   Button Click Handling
------------------------------ */
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");

        if (value === "C") {
            clearDisplay();
        } 
        else if (value === "DEL") {
            deleteLast();
        } 
        else if (value === "=") {
            calculate();
        } 
        else {
            currentInput += value;
            updateDisplay();
        }
    });
});

/* -----------------------------
   Keyboard Support
------------------------------ */
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        currentInput += key;
        updateDisplay();
    }
    else if (key === "Enter") {
        calculate();
    }
    else if (key === "Backspace") {
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});
