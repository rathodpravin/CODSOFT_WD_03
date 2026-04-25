const output = document.getElementById("output");
const buttons = document.querySelectorAll("button");

let current = "";

/* Handle Button Clicks */
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-val");
    handleInput(value);
  });
});

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || "+-*/.".includes(e.key)) {
    handleInput(e.key);
  } else if (e.key === "Enter") {
    handleInput("=");
  } else if (e.key === "Backspace") {
    handleInput("DEL");
  } else if (e.key === "Escape") {
    handleInput("C");
  }
});

/* Main Input Handler */
function handleInput(value) {
  if (value === "C") {
    current = "";
  } 
  else if (value === "DEL") {
    current = current.slice(0, -1);
  } 
  else if (value === "=") {
    current = calculate(current);
  } 
  else {
    if (isOperator(value) && isOperator(current.slice(-1))) {
      return; // prevent multiple operators
    }
    current += value;
  }

  output.value = current;
}

/* Check Operator */
function isOperator(ch) {
  return ["+", "-", "*", "/"].includes(ch);
}

/* Calculation Logic (No eval) */
function calculate(exp) {
  try {
    let tokens = exp.match(/(\d+\.?\d*|[+\-*/])/g);
    if (!tokens) return "";

    let stack = [];
    let num = parseFloat(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {
      let op = tokens[i];
      let nextNum = parseFloat(tokens[i + 1]);

      if (op === "*") num *= nextNum;
      else if (op === "/") num /= nextNum;
      else {
        stack.push(num);
        stack.push(op);
        num = nextNum;
      }
    }

    stack.push(num);

    let result = stack[0];
    for (let i = 1; i < stack.length; i += 2) {
      let op = stack[i];
      let nextNum = stack[i + 1];

      if (op === "+") result += nextNum;
      else result -= nextNum;
    }

    return formatResult(result);
  } catch {
    return "Error";
  }
}

/* Format Result */
function formatResult(num) {
  if (!isFinite(num)) return "Error";
  return parseFloat(num.toFixed(6)).toString();
}