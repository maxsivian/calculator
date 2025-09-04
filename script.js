let Screen = document.getElementById("Screen");
let buttons = document.getElementsByTagName("button")
let historyItemsContainer = document.getElementById("history-items")
let ScreenValue = ""
let buttonText;
let keyText;
let pre_process;
let process;
let lastNumberMatch;
let lastNumberMatch1;

 
for (let item of buttons) {
    item.addEventListener("click", (e) => {  
        Screen.style = "border-color: transparent" 
        // buttonText = e.target.value;   //element that triggers the event
        buttonText = e.currentTarget.value; //element the event listener attached to

        // console.log("Button Text: " + buttonText);


        // Prevent entering more than one decimal point in the current number segment
        if (buttonText === ".") {
            // Split the ScreenValue by operators to get the current number segment
            let lastSegment = ScreenValue.split(/[\+\-\*\/]/).pop();

            // console.log("lastSegment", lastSegment);

            // Check if the last segment already contains a decimal point
            if (lastSegment.includes(".")) {
                Screen.style = "border-color: rgb(206, 45, 93)";
                adjustFontSize();  
                return;  
            }
        } 

 
        switch (buttonText) {
            
            case "CE":
                process_CE()
                break;

            case "C":
                process_C()
                break;

            case "backspace":
                process_Backspace()
                break;

            case "floor":
                process_Floor()
                break;

            case "ceil":
                process_Ceil()
                break;

            case "round":
                process_Round()
                break;

            case "truncate":
                process_Truncate()
                break;

            case "1byX":
                process_1byX()
                break;

            case "Xsquare":
                process_Xsquare()
                break;
 
            case "rootX":
                process_rootX()
                break;

            case "-/+":
                process_TogglePlusMinus()
                break;

            case "=":
                process_Equals() 
                break;

            default:
                ScreenValue += buttonText 
                Screen.innerText = formatNumberWithCommas(ScreenValue)
        }

        // console.log("Button Screen Value: " + ScreenValue);      
        adjustFontSize();
    })
}
 


function process_CE() {
    // Clear the last entered number or operation 
    lastNumberMatch = ScreenValue.match(/(\d+\.?\d*|\.\d+)$/);
    // console.log(lastNumberMatch);
    if (lastNumberMatch) {
        ScreenValue = ScreenValue.slice(0, -lastNumberMatch[0].length);
    } else {
        // If no number is found, just remove the last character
        ScreenValue = ScreenValue.slice(0, -1);
    }
    Screen.innerText = ScreenValue;
}

function process_C() {
    ScreenValue = ""
    Screen.innerText = ScreenValue
}

function process_Backspace() {
    // ScreenValue= str.slice(0,str.length-1)
    ScreenValue = ScreenValue.slice(0, -1)
    Screen.innerText = formatNumberWithCommas(ScreenValue)
}

function process_Floor() {
    if (ScreenValue != "") {
        pre_process = ScreenValue
        process = "[Floored Result]: " + pre_process + " = "
        ScreenValue = calculate(ScreenValue).toString()

        if (ScreenValue != "NaN") {
            // ScreenValue = Math.floor(calculate(ScreenValue)).toString()
            ScreenValue = Math.floor(ScreenValue).toString()
            Screen.innerText = formatNumberWithCommas(ScreenValue)
            Screen.style = "border-color: rgb(16, 197, 122)"
            addHistory(process, ScreenValue)
        }
        else {
            process_Error(pre_process)
        }
    }
}

function process_Ceil() {
    if (ScreenValue != "") {
        ScreenValue = calculate(ScreenValue).toString()

        if (ScreenValue != "NaN") {
            pre_process = ScreenValue
            process = "[Ceiled Result]: " + pre_process + " = "
            ScreenValue = Math.ceil(calculate(ScreenValue)).toString()
            Screen.innerText = formatNumberWithCommas(ScreenValue)
            Screen.style = "border-color: rgb(16, 197, 122)"
            addHistory(process, ScreenValue)
        }
        else {
            process_Error(pre_process)
        }
    }
}

function process_Round() {
    if (ScreenValue != "") {
        pre_process = ScreenValue
        process = "[Rounded Result]: " + pre_process + " = "
        ScreenValue = calculate(ScreenValue).toString()

        if (ScreenValue != "NaN") {
            ScreenValue = Math.round(calculate(ScreenValue)).toString()
            Screen.innerText = formatNumberWithCommas(ScreenValue)
            Screen.style = "border-color: rgb(16, 197, 122)"
            addHistory(process, ScreenValue)
        }
        else {
            process_Error(pre_process)
        }
    }
}

function process_Truncate() {
    if (ScreenValue != "") {
        pre_process = ScreenValue
        process = "[Truncated Result]: " + pre_process + " = "
        ScreenValue = calculate(ScreenValue).toString()

        if (ScreenValue != "NaN") {
            ScreenValue = Math.trunc(calculate(ScreenValue)).toString()
            Screen.innerText = formatNumberWithCommas(ScreenValue)
            Screen.style = "border-color: rgb(16, 197, 122)"
            addHistory(process, ScreenValue)
        }
        else {
            process_Error(pre_process)
        }
    }
}

function process_1byX() {
    if (ScreenValue !== "") {

        pre_process = ScreenValue
        process =
            `
        <math xmlns="http://www.w3.org/1998/Math/MathML">
            <mn>1</mn>
            /
            <mi>(${pre_process})</mi>  
        </math>
        ` + " = "

        ScreenValue = calculate(ScreenValue)
        ScreenValue = (1 / Number(ScreenValue)).toString();

        if (ScreenValue == "Infinity" || ScreenValue == "-Infinity") {
            Screen.innerText = ScreenValue
            ScreenValue = "";
            setTimeout(() => Screen.innerText = ScreenValue, 1000)
        }
        else if (ScreenValue != "NaN") {

            Screen.innerText = formatNumberWithCommas(ScreenValue);
            Screen.style = "border-color: rgb(16, 197, 122)"
            addHistory(process, ScreenValue)
        }
        else {
            process_Error(pre_process)
        }
    }
}

function process_Xsquare() {
    if (ScreenValue !== "") {

        pre_process = ScreenValue
        process =
            ` 
        <math xmlns="http://www.w3.org/1998/Math/MathML">
        <msup> 
        <mi>(${pre_process})</mi>
        <mn>2</mn>
        </msup>
        </math>
        ` + " = "

        ScreenValue = calculate(ScreenValue).toString()
        if (ScreenValue == "Infinity" || ScreenValue == "-Infinity") {  
            Screen.innerText = ScreenValue
            ScreenValue = "";
            setTimeout(() => Screen.innerText = ScreenValue, 1000)
        }
 
        else if (ScreenValue != "NaN") {

            ScreenValue = (Number(ScreenValue) ** 2).toString();
            if (ScreenValue == "Infinity" || ScreenValue == "-Infinity") {
                Screen.innerText = ScreenValue
                ScreenValue = "";
                setTimeout(() => Screen.innerText = ScreenValue, 1000)
                return;  
            }
            Screen.innerText = formatNumberWithCommas(ScreenValue);
            Screen.style = "border-color: rgb(16, 197, 122)"
            addHistory(process, ScreenValue)
        }
        else {
            process_Error(pre_process)
        }
    }
}

function process_rootX() {
    if (ScreenValue != "") {

        pre_process = ScreenValue
        process =
            `  
        <math xmlns="http://www.w3.org/1998/Math/MathML">
        <msqrt> 
        <mi>(${pre_process})</mi>
        </msqrt>
        </math> 
        ` + " = "

        ScreenValue = calculate(ScreenValue).toString()

        if (ScreenValue < 0) {
            ScreenValue = "NaN"
            Screen.innerText = ScreenValue
            ScreenValue = "";
            setTimeout(() => Screen.innerText = ScreenValue, 1000)
        }
        else if (ScreenValue == "NaN") {
            process_Error(pre_process)
        }
        else {
            ScreenValue = Math.sqrt(Number(ScreenValue)).toString();
            Screen.innerText = formatNumberWithCommas(ScreenValue);
            Screen.style = "border-color: rgb(16, 197, 122)"
            addHistory(process, ScreenValue)
        }

    }
}

function process_TogglePlusMinus() {
    // console.log("-/+: " + ScreenValue);

    // Updated regex to also capture a negative sign if it exists
    lastNumberMatch1 = ScreenValue.match(/-?(\d+\.?\d*|\.\d+)$/);
    if (lastNumberMatch1) { 
        let lastNumber = lastNumberMatch1[0];
        if (lastNumber.startsWith("-")) {
            // Remove the negative sign if it starts with it
            ScreenValue = ScreenValue.slice(0, -lastNumber.length) + lastNumber.slice(1);
        } else {
            // Add the negative sign if it doesn't start with it
            ScreenValue = ScreenValue.slice(0, -lastNumber.length) + "-" + lastNumber;
        }
        Screen.innerText = formatNumberWithCommas(ScreenValue);
    }
}

function process_Equals() {
    try {
        if (ScreenValue != "") {
            pre_process = ScreenValue
            // console.log(pre_process); 
            process = pre_process + " = "

            ScreenValue = calculate(ScreenValue).toString()

            if (ScreenValue == "Infinity" || ScreenValue == "-Infinity") {
                Screen.innerText = ScreenValue
                ScreenValue = "";
                setTimeout(() => Screen.innerText = ScreenValue, 1000)
            }
            else if (ScreenValue != "NaN") {
                Screen.innerText = formatNumberWithCommas(ScreenValue)
                Screen.style = "border-color: rgb(16, 197, 122)"
                addHistory(process, ScreenValue)
            }
            else {
                process_Error(pre_process)
            }

        }
    }
    catch { 
        Screen.style = "border-color: yellow"
        Screen.innerText = "ERROR";    
        ScreenValue = pre_process; 
        setTimeout(() => {
            Screen.innerText = formatNumberWithCommas(pre_process)
            adjustFontSize() 
        }, 1500);
    }
}
  
 
  
function process_Error(pre_process) {
    Screen.style = "border-color: rgb(206, 45, 93)"
    Screen.innerText = "Error";
    ScreenValue = pre_process; 
    setTimeout(() => Screen.innerText = formatNumberWithCommas(ScreenValue), 2500);
}

 

function addHistory(process, ScreenValue) {
    historyItemsContainer.insertAdjacentHTML("afterbegin", `<div>${process}<span>${formatNumberWithCommas(ScreenValue)}</span></div>`)
    let historyItem = document.querySelector("#history-items div:first-child")

    historyItem.addEventListener("click", () => {
        // console.log("CLICKED"); 
        let val = historyItem.getElementsByTagName("span")[0].innerText;
        ScreenValue = unformatNumber(val);
        Screen.innerText = formatNumberWithCommas(ScreenValue);
        // console.log("addHistory: " + ScreenValue);
    })
    historyItem.addEventListener("mouseenter", (e) => {
        // console.log("MOUSE ENTER");
        e.currentTarget.getElementsByTagName("span")[0].style = "color: cyan"
    })
    historyItem.addEventListener("mouseleave", () => {
        // console.log("MOUSE LEAVE");
        historyItem.getElementsByTagName("span")[0].style = "color: revert"
    })
}

 
  

let clearBtn = document.getElementById("clearBtn")
clearBtn.addEventListener("click", () => {
    if (clearBtn.parentElement.nextElementSibling.innerHTML != "") {
        clearBtn.parentElement.nextElementSibling.innerHTML = ""
    }
})


  



function calculate(expression) {
    const operators = {
        "+": (a, b) => a + b,
        "-": (a, b) => a - b,
        "*": (a, b) => a * b,
        "/": (a, b) => a / b,
        "%": (a, b) => a % b,
    };

    const precedence = {
        "+": 1,
        "-": 1,
        "*": 2,
        "/": 2,
        "%": 2, 
    };      

    function parse(tokens) {
        let values = [];
        let ops = [];

        const applyOperator = () => {
            const b = values.pop();    
            const a = values.pop();
            const op = ops.pop();
            values.push(operators[op](a, b));
        };   

        while (tokens.length) {
            let token = tokens.shift();
 
            if (!isNaN(token)) {
                values.push(parseFloat(token));
            } else if (token === "(") {    
                values.push(parse(tokens));
            } else if (token === ")") {
                break;
            } else if (token in operators) {
                // Handle unary negative numbers
                if (token === "-" && (values.length === 0 || (ops.length && ops[ops.length - 1] in operators))) {
                    // Lookahead for the next token to treat as a negative number
                    if (tokens.length === 0) {
                        throw new Error("Invalid expression after negative sign");
                    }
                    const nextToken = tokens.shift();
                    if (!isNaN(nextToken)) {
                        values.push(-parseFloat(nextToken));
                    } else {
                        throw new Error("Invalid expression after negative sign");
                    }
                } else {
                    while (ops.length && precedence[ops[ops.length - 1]] >= precedence[token]) {
                        applyOperator();
                    }
                    ops.push(token);
                }
            }
        }

        while (ops.length) {
            applyOperator();
        }

        return values[0];
    }

    // Tokenization logic: separate out numbers, operators, and parentheses
    let tokens = expression.match(/(\d+\.?\d*(e[+\-]?\d+)?|\.\d+(e[+\-]?\d+)?|[+\-*/%()])/gi);
   
    // console.log(tokens); 

    if (tokens === null) {
        throw new Error("Invalid expression");
    }

    return parse(tokens);
}




  



// function adjustFontSize() {
    
//     let minFontSize = 200;  
//     let maxFontSize = 350; 
    
//     //getComputedStyle retrives the current styles   
//     let currentFontSize = parseFloat(window.getComputedStyle(Screen).fontSize) / parseFloat(window.getComputedStyle(document.body).fontSize) * 100;
     
//     // console.log(currentFontSize); 
//     // console.log(parseFloat(window.getComputedStyle(Screen).fontSize));
//     // console.log(parseFloat(window.getComputedStyle(document.body).fontSize));  
 
//     let ScreenWidth = Screen.offsetWidth; //width including padding and border 
//     let contentWidth = Screen.scrollWidth; //content width including its overflow
 
//     // console.log("Screen Width: " + ScreenWidth); 
//     // console.log("Content Width: " + contentWidth);
 
//     // Decrease the font size if content is wider than the Screen
//     while (contentWidth > ScreenWidth && currentFontSize > minFontSize) { 
//         // console.log("-$"); 
//         currentFontSize -= 10; // Decrease font size
//         Screen.style.fontSize = `${currentFontSize}%`;     
//         contentWidth = Screen.scrollWidth; // Recalculate content width
//     }
 
//     // Increase the font size if content fits within the Screen and is not at the max size
//     while (contentWidth <= ScreenWidth && currentFontSize < maxFontSize) {
//         // console.log("+$");   
//         currentFontSize += 10; // Increase font size  
//         Screen.style.fontSize = `${currentFontSize}%`;  
//         contentWidth = Screen.scrollWidth; // Recalculate content width   
//     }

//     // // currentFontSize = parseFloat(window.getComputedStyle(Screen).fontSize) / parseFloat(window.getComputedStyle(document.body).fontSize) * 100;     
//     // console.log(currentFontSize);
//     // console.log(parseFloat(window.getComputedStyle(Screen).fontSize));
//     // console.log(parseFloat(window.getComputedStyle(document.body).fontSize));
//     // console.log(" ");
 
//     // Allow scrolling if the font size reaches the minimum but content is still too wide
//     if (currentFontSize <= minFontSize && contentWidth > ScreenWidth) {
//         Screen.style.overflowX = 'scroll';
//     } else {
//         Screen.style.overflowX = 'hidden'; 
//     }
// }
 
 
// temp.addEventListener("click", ()=>{ 
//     console.log("FROM TEMP");
//     console.log(parseFloat(window.getComputedStyle(Screen).fontSize));
//     console.log(parseFloat(window.getComputedStyle(document.body).fontSize));
//     console.log(" ");
// })
    



function adjustFontSize() {   
    const minFontSize = 200;  // Minimum font size in percentage   
    const maxFontSize = 350;  // Maximum font size in percentage

    let currentFontSize = parseFloat(window.getComputedStyle(Screen).fontSize);
    const bodyFontSize = parseFloat(window.getComputedStyle(document.body).fontSize);
    currentFontSize = (currentFontSize / bodyFontSize) * 100; // Convert to percentage

    const ScreenWidth = Screen.offsetWidth;  // Get the screen width including padding and border
    const contentWidth = Screen.scrollWidth; // Get the content width including its overflow

    
    // console.log("Screen Width: " + ScreenWidth); 
    // console.log("Content Width: " + contentWidth);
    // console.log("currentFontSize: " + currentFontSize);
    // console.log("bodyFontSize: " + bodyFontSize);
    // console.log("Screen.style.fontSize", Screen.style.fontSize);


 
    // if (contentWidth > ScreenWidth && currentFontSize > minFontSize) {
        // console.log("t1");
        // Decrease font size until it fits or reaches the minimum
        Screen.style.fontSize = `${Math.max(minFontSize, (ScreenWidth / contentWidth) * currentFontSize)}%`;
    // } else if (contentWidth <= ScreenWidth && currentFontSize < maxFontSize) {
        // console.log("t2");
        // Increase font size until it fills the width or reaches the maximum
        // Screen.style.fontSize = `${Math.min(maxFontSize, (ScreenWidth / contentWidth) * currentFontSize)}%`;
    // }

    // Toggle scroll if the content is still too wide
    Screen.style.overflowX = (parseFloat(Screen.style.fontSize) <= minFontSize && contentWidth > ScreenWidth) ? 'scroll' : 'hidden';

    // console.log("currentFontSize 1: " + currentFontSize); //remains 350
    // console.log("Screen.style.fontSize 1", Screen.style.fontSize);
}
  


 
  
function formatNumberWithCommas(input) {

    // Check if the input contains non-numeric characters (except for +, -, *, /, .)
    // if (/[^0-9+\-*/.]/.test(input)) {
    //     return input; // If the input contains invalid characters, return it as is
    // } 
 
    // Split the input by operators to handle each number separately
    let formattedInput = input.replace(/(\d+(\.\d+)?)/g, (match) => {
        // Convert the matched number to a string
        let numberString = match.toString();

        // Split the number into integer and decimal parts
        let [integerPart, decimalPart] = numberString.split(".");

        // Format the integer part with commas
        // \B is useful when you want to match a pattern that isn't at the boundary of a word.
        integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ","); 
   
        // If there is no decimal part, return the integer part
        if (decimalPart === undefined) {
            return integerPart;
        } else if (decimalPart === "") {
            return `${integerPart}.`; // Return the integer part followed by a dot if no digits after decimal
        }

        // Combine the integer part with the decimal part, if it exists
        return `${integerPart}.${decimalPart}`;
    });

    return formattedInput;
}




function unformatNumber(formattedNumber) {
    // Remove all commas from the string
    return formattedNumber.replace(/,/g, '');
}






//keyboard shortcuts

let a = document.getElementsByClassName("keyboard-shortcuts")
// console.log(a); 

const KeyboardShortcutToggleSwitch = document.getElementById('KeyboardShortcutToggleSwitch');
// const status = document.getElementById('status'); 

KeyboardShortcutToggleSwitch.addEventListener('change', function (e) {
    if (e.target.checked) {
        for (let i = 0; i < a.length; i++) {
            a[i].hidden = false
        }
    } else {
        for (let i = 0; i < a.length; i++) {
            a[i].hidden = true
        }
    }
});

if (KeyboardShortcutToggleSwitch.checked) {
    for (let i = 0; i < a.length; i++) {
        a[i].hidden = false
    }
} else {
    for (let i = 0; i < a.length; i++) {
        a[i].hidden = true
    }
}




//switch color mode


 
 

//keyboard input

let validInputArr = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "(", ")", "+", "-", "/", "*", "Backspace", "Enter", "c", "Escape", "ArrowUp", "ArrowLeft", "r", "t", "f"]
document.addEventListener("keydown", (e) => {
    e.preventDefault();            
    // console.log(e.key);
    Screen.style = "border-color: gray" 
    if (validInputArr.includes(e.key)) {
        // console.log("INCLUDES");
        keyText = e.key;
  
     
        // Prevent entering more than one decimal point in the current number segment
        if (keyText === ".") {
            // Split the ScreenValue by operators to get the current number segment
            let lastSegment = ScreenValue.split(/[\+\-\*\/]/).pop();

            console.log(lastSegment);

            // Check if the last segment already contains a decimal point
            if (lastSegment.includes(".")) {
                Screen.style = "border-color: rgb(206, 45, 93)";
                adjustFontSize();
                return;
            }
        }

        switch (keyText) {
            case "ArrowLeft":
                process_CE()
                break;

            case "Escape":
                process_C()
                break;

            case "Backspace":
                process_Backspace()
                break;

            case "t":
                process_Truncate()
                break;

            case "f":
                process_Floor()
                break;

            case "c":
                process_Ceil()
                break;

            case "r":
                process_Round()
                break;

            case "ArrowUp":
                process_TogglePlusMinus()
                break;

            case "Enter":
                process_Equals()
                break;
  
            default:
                ScreenValue += keyText
                Screen.innerText = formatNumberWithCommas(ScreenValue)
        }
    
        // console.log("Keyboard Screen Value: " + ScreenValue); 
        adjustFontSize();
  
    }
    else {
        console.log(e.key + " INPUT NOT INCLUDED");
    }
})
    