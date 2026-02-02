// Select the display element
const display = document.getElementById("display");

//  numbers to display on display
function appendNumber(num) {
	display.value += num;
}

//  operators to display on display
function appendOperator(op) {
	display.value += op;
}

// Clear the display
function clearDisplay() {
	display.value = "";
}

// calculation section
function calculate() {
	try {
		display.value = eval(display.value);
	} catch (e) {
		display.value = "Error";
	}
}

// this is for getting the square of given number
function square() {
	if (display.value !== "") {
		display.value *= display.value;
	}
}

// removes last character
function delete_Num() {
	display.value = display.value.slice(0, -1); 
}
