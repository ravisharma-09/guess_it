const buttons = document.querySelectorAll('.range');
const input = document.querySelector('.number'); 
const submit = document.querySelector('.submit');
const result = document.querySelector('.di');
const attempttext = document.querySelector('.attempts');
let randomvar ;
let maxrange ;
let attempts = 0 ;
let gamestarted = false ;
 
buttons.forEach(button =>{
    button.addEventListener("click", () =>{
        if (button.id === "easy") maxrange = 10 ;
        else if(button.id ==="medium")maxrange= 50 ;
        else if(button.id ==="hard") maxrange=100 ;
        
        randomvar = Math.floor(Math.random() * maxrange) + 1 ;
        attempts = 0 ;
        gamestarted = true ;
        attempttext.textContent = "Attempts: 0";
    result.textContent = `Game started! Guess between 1 and ${maxrange}`;

    console.log("Random Number:", randomvar); // for testing
    
    });

});

submit.addEventListener("click", () => {
    if (!gamestarted){
        result.textContent = "select difficulty first!";
        return ;
    }
    const guess = Number(input.value) ;
    if (input.value === "") {
        result.textContent = "Enter a valid number!" ;
        return ;
    }
    attempts++ ;
    attempttext.textContent = `Attempts : ${attempts}`
    if(guess > randomvar){
        result.textContent = "Too high bro 🔺" ;
    }
    else if (guess < randomvar){
        result.textContent = "Too low bro 🔻" ;
    }
    else {
        result.textContent = ` you got it Correct ✅ [number is ${randomvar}]`;
        gamestarted = false;
    }
    input.value = "";

});
