"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
//Colors
var reset = "\x1b[0m";
var red = "\x1b[31m";
var green = "\x1b[32m";
var yellow = "\x1b[33m";
var cyan = "\x1b[36m";
var magenta = "\x1b[35m";
var bold = "\x1b[1m";
function askQuestion(question) {
    return new Promise(function (resolve) {
        rl.question(question, resolve);
    });
}
function startGame() {
    return __awaiter(this, void 0, void 0, function () {
        var correctAnswers, menuGameChoose, _a, firstPlayerName, secondPlayerName, sumFirstPlayer, sumSecondPlayer, num1, num2, operation, correct, start, answer, end, timeTaken;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    correctAnswers = 0;
                    console.log("\n".concat(bold).concat(cyan, "=== Math Game ===").concat(reset, "\n"));
                    _a = Number;
                    return [4 /*yield*/, askQuestion("".concat(yellow, "Hi, welcome to the math game menu:\n1 - play alone\n2 - two players\nChoose: ").concat(reset))];
                case 1:
                    menuGameChoose = _a.apply(void 0, [_b.sent()]);
                    firstPlayerName = "";
                    secondPlayerName = "";
                    sumFirstPlayer = 0;
                    sumSecondPlayer = 0;
                    if (!(menuGameChoose === 2)) return [3 /*break*/, 4];
                    console.log("");
                    return [4 /*yield*/, askQuestion("".concat(cyan, "Enter first player name: ").concat(reset))];
                case 2:
                    firstPlayerName = _b.sent();
                    return [4 /*yield*/, askQuestion("".concat(cyan, "Enter second player name: ").concat(reset))];
                case 3:
                    secondPlayerName = _b.sent();
                    console.log("");
                    _b.label = 4;
                case 4:
                    if (!(correctAnswers < 10)) return [3 /*break*/, 6];
                    num1 = Math.floor(Math.random() * 20) + 1;
                    num2 = Math.floor(Math.random() * 20) + 1;
                    operation = Math.random() < 0.5 ? "+" : "*";
                    correct = void 0;
                    if (operation === "+") {
                        correct = num1 + num2;
                    }
                    else {
                        correct = num1 * num2;
                    }
                    if (menuGameChoose === 2) {
                        if (correctAnswers % 2 === 0) {
                            console.log("\n".concat(magenta).concat(bold, "It's ").concat(firstPlayerName, "'s turn").concat(reset));
                        }
                        else {
                            console.log("\n".concat(magenta).concat(bold, "It's ").concat(secondPlayerName, "'s turn").concat(reset));
                        }
                    }
                    console.log("".concat(cyan, "What is ").concat(num1, " ").concat(operation, " ").concat(num2, " ?").concat(reset));
                    start = Date.now();
                    return [4 /*yield*/, Promise.race([
                            askQuestion("".concat(yellow, "Your answer: ").concat(reset)),
                            new Promise(function (resolve) {
                                return setTimeout(function () { return resolve("TIMEOUT"); }, 30000);
                            })
                        ])];
                case 5:
                    answer = _b.sent();
                    end = Date.now();
                    timeTaken = (end - start) / 1000;
                    //TIMEOUT
                    if (answer === "TIMEOUT") {
                        console.log("\n".concat(red).concat(bold, "Time is up!").concat(reset));
                        if (menuGameChoose === 2) {
                            if (correctAnswers % 2 === 0) {
                                console.log("".concat(green).concat(secondPlayerName, " is the winner! \uD83C\uDFC6").concat(reset, "\n"));
                            }
                            else {
                                console.log("".concat(green).concat(firstPlayerName, " is the winner! \uD83C\uDFC6").concat(reset, "\n"));
                            }
                        }
                        else {
                            console.log("".concat(yellow, "You answered ").concat(correctAnswers, " questions correctly").concat(reset));
                        }
                        rl.close();
                        process.exit();
                    }
                    //WRONG
                    if (Number(answer) !== correct) {
                        console.log("\n".concat(red).concat(bold, "Wrong answer!").concat(reset));
                        if (menuGameChoose === 2) {
                            if (correctAnswers % 2 === 0) {
                                console.log("".concat(green).concat(secondPlayerName, " is the winner! \uD83C\uDFC6").concat(reset, "\n"));
                            }
                            else {
                                console.log("".concat(green).concat(firstPlayerName, " is the winner! \uD83C\uDFC6").concat(reset, "\n"));
                            }
                        }
                        else {
                            console.log("".concat(yellow, "You answered ").concat(correctAnswers, " questions correctly").concat(reset));
                        }
                        rl.close();
                        process.exit();
                    }
                    //CORRECT
                    console.log("".concat(green, "Correct!").concat(reset, " ").concat(cyan, "Time: ").concat(timeTaken.toFixed(2), "s").concat(reset));
                    //score update
                    if (menuGameChoose === 2) {
                        if (correctAnswers % 2 === 0) {
                            sumFirstPlayer++;
                        }
                        else {
                            sumSecondPlayer++;
                        }
                    }
                    correctAnswers++;
                    return [3 /*break*/, 4];
                case 6:
                    //END GAME
                    console.log("\n".concat(bold, "=== Game Over ===").concat(reset, "\n"));
                    if (menuGameChoose === 2) {
                        console.log("".concat(cyan, "Final Score:").concat(reset));
                        console.log("".concat(firstPlayerName, ": ").concat(sumFirstPlayer));
                        console.log("".concat(secondPlayerName, ": ").concat(sumSecondPlayer));
                        if (sumFirstPlayer > sumSecondPlayer) {
                            console.log("\n".concat(green).concat(bold).concat(firstPlayerName, " Wins! \uD83C\uDFC6").concat(reset));
                        }
                        else if (sumSecondPlayer > sumFirstPlayer) {
                            console.log("\n".concat(green).concat(bold).concat(secondPlayerName, " Wins! \uD83C\uDFC6").concat(reset));
                        }
                        else {
                            console.log("\n".concat(yellow).concat(bold, "It's a tie! \uD83E\uDD1D").concat(reset));
                        }
                    }
                    else {
                        console.log("".concat(green).concat(bold, "Congratulations! You answered all 10 questions correctly! \uD83C\uDF89").concat(reset));
                    }
                    rl.close();
                    return [2 /*return*/];
            }
        });
    });
}
startGame();
