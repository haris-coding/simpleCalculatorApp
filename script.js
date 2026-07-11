// ===== CALCULATOR LOGIC =====

let expression = "";
let justCalculated = false;

// Display update karo
function updateDisplay(value) {
  document.getElementById("result").textContent = value;
}

function updateExpression(value) {
  document.getElementById("expression").textContent = value;
}

// Number ya operator append karo
function appendValue(value) {
  // Agar calculate ho gaya tha aur number press kiya
  if (justCalculated && !isOperator(value)) {
    expression = "";
    justCalculated = false;
  }

  // Agar calculate ho gaya tha aur operator press kiya
  if (justCalculated && isOperator(value)) {
    justCalculated = false;
  }

  // Double dot nahi hona chahiye
  if (value === ".") {
    let parts = expression.split(/[\+\-\*\/]/);
    let lastPart = parts[parts.length - 1];
    if (lastPart.includes(".")) return;
  }

  // Double operator nahi hona chahiye
  if (isOperator(value) && expression === "") return;
  if (isOperator(value) && isOperator(expression.slice(-1))) {
    expression = expression.slice(0, -1);
  }

  expression += value;

  // Display mein show karo
  let displayExp = expression.replace(/\*/g, "×").replace(/\//g, "÷");

  updateExpression(displayExp);
  updateDisplay(displayExp);
}

// Operator check karo
function isOperator(val) {
  return ["+", "-", "*", "/", "%"].includes(val);
}

// Calculate karo
function calculate() {
  if (expression === "") return;

  try {
    updateExpression(expression.replace(/\*/g, "×").replace(/\//g, "÷") + " =");

    let answer = eval(expression);

    // Decimal fix karo
    if (!Number.isInteger(answer)) {
      answer = parseFloat(answer.toFixed(10));
    }

    updateDisplay(answer);
    expression = String(answer);
    justCalculated = true;
  } catch (e) {
    updateDisplay("Error");
    expression = "";
  }
}

// Sab clear karo
function clearAll() {
  expression = "";
  justCalculated = false;
  updateDisplay("0");
  updateExpression("");
}

// Last character delete karo
function deleteLast() {
  expression = expression.slice(0, -1);

  if (expression === "") {
    updateDisplay("0");
    updateExpression("");
  } else {
    let displayExp = expression.replace(/\*/g, "×").replace(/\//g, "÷");
    updateDisplay(displayExp);
    updateExpression(displayExp);
  }
}

// ===== KEYBOARD SUPPORT =====
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") appendValue(e.key);
  else if (e.key === "+") appendValue("+");
  else if (e.key === "-") appendValue("-");
  else if (e.key === "*") appendValue("*");
  else if (e.key === "/") {
    e.preventDefault();
    appendValue("/");
  } else if (e.key === ".") appendValue(".");
  else if (e.key === "%") appendValue("%");
  else if (e.key === "Enter" || e.key === "=") calculate();
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearAll();
});
