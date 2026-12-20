
// 1. Select HTML Elements

const num1Input = document.querySelector("#num1");
// document parent of dom 
const num2Input = document.querySelector("#num2");

const numberButtons = document.querySelectorAll("button[data-number]");

const opButtons = document.querySelectorAll("button[data-operator]");

const clearbtn = document.querySelector("#clear-btn");

const resultDisplay = document.querySelector("#result-display");


// 2. Select Active Input

let activeInput = num1Input;

num1Input.addEventListener("focus", () => {
    activeInput = num1Input;
});

num2Input.addEventListener("focus", () => {
    activeInput = num2Input;
});


// 3. Number Buttons Functionality

numberButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const number = button.dataset.number;

        activeInput.value += number;

        resultDisplay.textContent = "—";

        resultDisplay.classList.remove("error-text");

    });

});


// 4. Calculation Function

const calculate = (a, b, operator) => {

    switch (operator) {

        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":

            if (b === 0) {
                throw new Error("Cannot divide by zero!");
            }

            return Number((a / b).toFixed(4));

        default:
            throw new Error("Invalid operator");

    }

};


// 5. Operator Buttons Functionality

opButtons.forEach((button) => {

    button.addEventListener("click", () => {
// to remove the white spaces
        const raw1 = num1Input.value.trim();

        const raw2 = num2Input.value.trim();

        const operator = button.dataset.operator;

        try {

            // Check empty input fields

            if (raw1 === "" || raw2 === "") {

                throw new Error("Enter both numbers");

            }

            // Convert string into number

            const value1 = Number(raw1);

            const value2 = Number(raw2);

            // Calculate answer

            const answer = calculate(value1, value2, operator);

            // Display result

            resultDisplay.classList.remove("error-text");

            resultDisplay.textContent = answer;

        }

        catch (err) {

            resultDisplay.classList.add("error-text");

            resultDisplay.textContent = err.message;

        }

    });

});


// 6. Clear Button Functionality

clearbtn.addEventListener("click", () => {

    num1Input.value = "";

    num2Input.value = "";

    activeInput = num1Input;

    resultDisplay.classList.remove("error-text");
  

    resultDisplay.textContent = "Result:-";


});
