const inputSlider = document.getElementById("slider");
const lengthDisplay = document.querySelector(".value");

const passwordDisplay = document.querySelector("[password-display]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[copy-msg]");
const uppercaseCheck = document.querySelector("[uppercase]");
const lowercaseCheck = document.querySelector("[lowercase]");
const numberCheck = document.querySelector("[numbers]");
const symbolCheck = document.querySelector("[symbols]");
const indicator = document.querySelector("[indicator]");
const generateBtn = document.querySelector("[generateBtn]");
const allChechBox = document.querySelectorAll("input[type=checkbox]");
const symbols = '@#$&%>_</_-'


let password = "";
let passwordLength = 10;
let checkCount = 1;

handleSlider();


function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
};

inputSlider.addEventListener("input", (e) => {
    passwordLength = e.target.value;
    handleSlider();
});


function setIndicator(color) {
    indicator.style.backgroundColor = color;
    indicator.style.boxShadow = `0px 0px 9px 9px ${color}`;
};

function getRandNumber(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
};

function generateRandomNumber() {
    return getRandNumber(0, 10);
};

function generateLowercase() {
    return String.fromCharCode(getRandNumber(97, 123));
};

function generateUppercase() {
    return String.fromCharCode(getRandNumber(65, 91));
};

function generateSymbol() {
    return symbols.charAt(getRandNumber(0, symbols.length));
};

function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNumber = false;
    let hasSymbols = false;

    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (symbolCheck.checked) hasSymbols = true;
    if (numberCheck.checked) hasNumber = true;

    if (
        hasLower && hasUpper && hasNumber && hasSymbols && passwordLength >= 12
    ) {
        // strong
        setIndicator("#0f0");  // green
    }
    else if (
        passwordLength >= 8 &&
        (
            (hasLower && hasUpper) ||
            (hasLower && hasNumber) ||
            (hasLower && hasSymbols) ||
            (hasUpper && hasNumber) ||
            (hasUpper && hasSymbols) ||
            (hasNumber && hasSymbols)
        )
    ) {
        // medium
        setIndicator("#ff0");  // yellow
    }
    else {
        // weak
        setIndicator("#f00");  // red
    }
};

async function copyContent() {
    const password = passwordDisplay.value || passwordDisplay.innerText;

    await navigator.clipboard.writeText(password).then(() => {
        copyMsg.innerText = "copied!";
    }).catch(err => {
        copyMsg.innerText = "Failed!";
    });

    copyMsg.classList.add("active");

    setTimeout( () => {
        copyMsg.classList.remove("active");
    },2000);
};

function handleCheckBoxChange(){
    checkCount = 0;
    allChechBox.forEach((checkbox) =>{
        if(checkbox.checked){
            checkCount++;
        }
    });

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
};

allChechBox.forEach((checkbox) => {
    checkbox.addEventListener('change',handleCheckBoxChange);
});


copyBtn.addEventListener('click',() =>{
    if(passwordDisplay.value){
        copyContent();
    }
});


generateBtn.addEventListener('click',() =>{
    if(checkCount <= 0) return;
    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }

    password = "";

    let funArr = [];

    if(uppercaseCheck.checked){
        funArr.push(generateUppercase);
    }

    if(lowercaseCheck.checked){
        funArr.push(generateLowercase);
    }

    if(numberCheck.checked){
        funArr.push(generateRandomNumber);
    }

    if(symbolCheck.checked){
        funArr.push(generateSymbol);
    }

    for(let i = 0; i < funArr.length; i++){
        password += funArr[i]();
    }

    for(let i = 0; i< passwordLength-funArr.length; i++){
        let randIdx = getRandNumber(0,funArr.length);
        password += funArr[randIdx]();
    }

    password = shufflePassword(Array.from(password));
    passwordDisplay.value = password;

    calcStrength();

});

function shufflePassword(array){
    for(let i = 0; i < array.length; i++){
        const j = Math.floor(Math.random() * (i+1));
        const temp = array[i];

        array[i] = array[j];
        array[j] = temp;
    }

    let str = "";
    array.forEach((el) =>(str += el));
    return str;
};