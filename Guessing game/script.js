

const minNum = 1;
const maxNum = 100;

const answer = Math.floor(Math.random() * (maxNum - minNum)) + minNum;

let attempts = 0;
let guess;
let running = true;

while(running){
    
    guess = window.prompt(`Guess a number between ${minNum} and ${maxNum}`)
    guess = Number(guess)
    
    if(isNaN(guess)){
        window.alert("Please enter a number");
    }
    else if(guess < minNum || guess > maxNum){
        window.alert("Please enter a valid number.");
    }

    else{
        attempts++;
        if(guess < answer){
            window.alert("Too low. Try again!");
        }
        else if(guess > answer){
            window.alert("Too high. Try again!");
        }
        else{
            window.alert(`YOU DID IT, the correct number was ${answer} and it took you ${attempts} attempts to get it right!`)
            running = false;
        }
    }



}