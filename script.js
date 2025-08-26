const display=document.querySelector('.display');
const buttons=document.querySelectorAll('.buttons button'); /* check ask */
const themeToggle=document.querySelector('.toggle-theme');
const body=document.querySelector('body');

// logic

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if(value === '=') {
      calculate();
    } else if (value === 'C') {
      clearDisplay();
    } else if (value === '⌫') {
      backspace();
    } else if (value === 'H') {
      showHistory(); // later
    } else {
      display.value += value;
    }
  });
});


function calculate() {
  try {
    display.value = eval(display.value);
  } catch (e) {
    display.value = "Error";
  }
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}


// theme

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light');
  
  if(body.classList.contains('light')) {
    themeToggle.textContent = '🌙';
  } else {
    themeToggle.textContent = '☀️';
  }
});

console.log("✅ JavaScript is connected!");


document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.' || e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/' || e.key === '%') {
    display.value += e.key;
  } else if (e.key === 'Enter') {
    calculate();
  } else if (e.key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (e.key === 'c' || e.key === 'C') {
    display.value = '';
  }
});


let history = [];

function calculate() {
  try {
    let result = eval(display.value);
    history.push(`${display.value} = ${result}`);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

document.querySelector('.history-btn').addEventListener('click', () => {
  alert("📜 Calculation History:\n" + history.join('\n'));
});
