import * as readline from "readline";

const rl: readline.Interface = readline.createInterface({
input: process.stdin,
output: process.stdout
});

//Colors
const reset = "\x1b[0m";
const red = "\x1b[31m";
const green = "\x1b[32m";
const yellow = "\x1b[33m";
const cyan = "\x1b[36m";
const magenta = "\x1b[35m";
const bold = "\x1b[1m";

function askQuestion(question: string): Promise<string> {
return new Promise((resolve: (value: string) => void) => {
rl.question(question, resolve);
});
}

async function startGame(): Promise<void> {

let correctAnswers: number = 0;

console.log(`\n${bold}${cyan}=== Math Game ===${reset}\n`);

let menuGameChoose: number = Number(await askQuestion(
`${yellow}Hi, welcome to the math game menu:\n1 - play alone\n2 - two players\nChoose: ${reset}`
));

let firstPlayerName: string = "";
let secondPlayerName: string = "";
let sumFirstPlayer: number = 0;
let sumSecondPlayer: number = 0;

if(menuGameChoose===2){
console.log("");
firstPlayerName = await askQuestion(`${cyan}Enter first player name: ${reset}`);
secondPlayerName = await askQuestion(`${cyan}Enter second player name: ${reset}`);
console.log("");
}

while (correctAnswers < 10) {

let num1: number = Math.floor(Math.random() * 20) + 1;
let num2: number = Math.floor(Math.random() * 20) + 1;

let operation: string = Math.random() < 0.5 ? "+" : "*";

let correct: number;

if (operation === "+") {
correct = num1 + num2;
} else {
correct = num1 * num2;
}

if(menuGameChoose === 2){
if(correctAnswers % 2 === 0){
    console.log(`\n${magenta}${bold}It's ${firstPlayerName}'s turn${reset}`);
}
else{
    console.log(`\n${magenta}${bold}It's ${secondPlayerName}'s turn${reset}`);
}
}

console.log(`${cyan}What is ${num1} ${operation} ${num2} ?${reset}`);

let start: number = Date.now();

let answer: string = await Promise.race([
askQuestion(`${yellow}Your answer: ${reset}`),
new Promise<string>((resolve) =>
setTimeout((): void => resolve("TIMEOUT"), 30000)
)
]);

let end: number = Date.now();
let timeTaken: number = (end - start) / 1000;

//TIMEOUT
if (answer === "TIMEOUT") {

console.log(`\n${red}${bold}Time is up!${reset}`);

if(menuGameChoose === 2){
    if(correctAnswers % 2 === 0){
        console.log(`${green}${secondPlayerName} is the winner! 🏆${reset}\n`);
    } else {
        console.log(`${green}${firstPlayerName} is the winner! 🏆${reset}\n`);
    }
} else {
    console.log(`${yellow}You answered ${correctAnswers} questions correctly${reset}`);
}

rl.close();
process.exit();
}

//WRONG
if (Number(answer) !== correct) {

console.log(`\n${red}${bold}Wrong answer!${reset}`);

if(menuGameChoose === 2){
    if(correctAnswers % 2 === 0){
        console.log(`${green}${secondPlayerName} is the winner! 🏆${reset}\n`);
    } else {
        console.log(`${green}${firstPlayerName} is the winner! 🏆${reset}\n`);
    }
} else {
    console.log(`${yellow}You answered ${correctAnswers} questions correctly${reset}`);
}

rl.close();
process.exit();
}

//CORRECT
console.log(`${green}Correct!${reset} ${cyan}Time: ${timeTaken.toFixed(2)}s${reset}`);

//score update
if(menuGameChoose === 2){
if(correctAnswers % 2 === 0){
    sumFirstPlayer++;
} else {
    sumSecondPlayer++;
}
}

correctAnswers++;
}

//END GAME
console.log(`\n${bold}=== Game Over ===${reset}\n`);

if(menuGameChoose === 2){
    console.log(`${cyan}Final Score:${reset}`);
    console.log(`${firstPlayerName}: ${sumFirstPlayer}`);
    console.log(`${secondPlayerName}: ${sumSecondPlayer}`);

    if(sumFirstPlayer > sumSecondPlayer){
        console.log(`\n${green}${bold}${firstPlayerName} Wins! 🏆${reset}`);
    }
    else if(sumSecondPlayer > sumFirstPlayer){
        console.log(`\n${green}${bold}${secondPlayerName} Wins! 🏆${reset}`);
    }
    else{
        console.log(`\n${yellow}${bold}It's a tie! 🤝${reset}`);
    }
}
else{
    console.log(`${green}${bold}Congratulations! You answered all 10 questions correctly! 🎉${reset}`);
}

rl.close();
}

startGame();