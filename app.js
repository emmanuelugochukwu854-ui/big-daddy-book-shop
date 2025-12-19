console.log("Welcom to Javascript. this is skillboost");
//alert ("hello Wordl");

//--------------VARIABLES-----------------------
//let a = 5;
// let b = 10;

// let c;
// c = 10;
// c = 10 + 15;

// const d = 50;
// a = 30;
// const e = 50;

// console.log(a + b);
// console.log(c);
// console.log(d);

// let firstNameStudent;
// let firstname;

//-----------------------------------------DATA TYPES--------------------------------
// String
// Number
// Boolean
// null
// undrfined
// object
// let firstName = "Emmanuel";

// let isIRaining = true;

// let studentName = null;
// // let f;

// const car = {
//     name: "Lexus",
//     year: "2026",
// }
// console.log(typeof a);

// -------------------------------------------Arithemetic Operations---------------
//-----------addition----
// let a = 10;
// let b = 15;

// let c = a + b;

// //-----------------subtration-----------------
// let d = b - a;

// //------------------------multiplication--------------
// let e = a * b;

// //-------Division----------
// let f = b / a;

// //-------------modulus----------------
// let g = 100 % 2;

// console.log(cg);

// //------------------------Comparison Operator-----------------------
// let a = 30;
// let b = 30;

// console.log(a > b);
// console.log(b > a)
// console.log(a < b)
// console.log(b > a)
// console.log(a >= b)
// console.log(a <= b)

// let c = "30";
// let d = 30;

//console.log(a === b);

// console.log(c === d);

//-----------------------------LOGICAL OPERATORS------------------
//-----OR-----


// console.log((5 == 2) || (2 > 6));

//-------AND----------
// console.log(5 > 2 && 8 > 6 && 7 == 8);

//-----NOT-----------

// let light = false;
// console.log(!light);

//------------------CONDITIONS-----------------------------------
// let weather = "mild";
// if (weather === "sunny") {
//     // block of code 
//     console.log("Go out with a light clothing to avoid heat");
// } else if (weather === "rainy") {
//     console.log("please  ");
// }

// let ans = prompt("put in a number");

// if (isNaN(ans)) {
//     console.log("You did not put in a number");
//  } else if (ans % 2 == 0){
//     console.log("Your answer is an even number");
//  } else {
//     console.log("Your answer is an odd number");
//  }

// let score = prompt("input your score");

// if (isNaN(score)|| score < 0|| score > 100){
//   console.log("invalid input! please input a score between 0 and 100")
// } else if (score >= 70) {
//   console.log("Your grade is A");
// } else if (score >= 60) {
//   console.log("Your grade is B");
// } else if (score >= 50) {
//   console.log("Your grade is C");
// } else if (score >= 40) {
//   console.log("Your grade is D");
// } else if (score >= 30) {
//   console.log("Your grade is E");
// } else if (score >= 0) {
//   console.log("Your grade is F")
// }

//--------------------------FUNCTION----------------------------
// function greetUser(user = "user") {
//   // 
//   console.log()
// }

// greetUser();

// function fullGreeting(firstName, lastName,age) {
//   console.log(`Hello ${firstName} ${lastName}. You are ${age} years old`);
// }

// fullGreeting("Anslem", "Destiny", 18);

// function addNum(a, b) {
//   console.log(a + b);
// }

// addNum(2, 5);
// addNum(10, 15);



// let firstName = "Big"
// let lastName = "Daddy"

// console.log("Welcome to class" + " " + firstName + " " + lastName);
// console.log('Welcome to class  ${firstName} ${lastName}');

// function showDay(number){
//   switch (number) {
//     case 0:
//       console.log("Today is Sunday");
//       break;
//     case 1:
//       console.log("Today is Monday");
//       break;
//     case 2:
//       console.log("Today is tuesday");
//       break;
//     case 3:
//       console.log("Today is wednesday");
//       break;
//     case 4:
//       console.log("Today is Thursday");
//       break;
//     case 5:
//       console.log("Today is Friday");
//       break;
//     case 6:
//       console.log("Today is Saturday");

//       default:
//         console.log("Please put in a number from 0-6");
//   }
// }

// showDay(10)

// function studentName(option, scoreB, scoreC){
//   const option = prompt(
//     "Please choose any operation. \n 1. Show Total score \n 2. Show Average "
//   )
// }

// let name = "Destiny is a boy.";

// comsole.log(name.lenght);
// console.log(name.chAt(11));
// console.log(name.at(2));

// console.log(name.concat("Sometimes, he loves to sleep"));

//-----------------------OBJECTS-----------------------------------
// let person = {
//   fristName: "baby",
//   lastName:"ana",
// age: 35,
// gender: "female",
// fullName: function () {
//   // return this.fristName + " " + this.lastName;
//   return `${this.fristName} ${this.lastName}`;
// },
// greeting: function(){
//   return `hello, i am ${this.fristName} ${this.lastName}. I am ${this.age} years old.`
// },
// isMarried: function (newLastName) {
//   this.lastName =newLastName;
// },
// };

// console.log(person.name)
// console.log(person["name"])
// console.log(person.age);
// console.log(person.gender);

// function addSum(a, b) {
//   console.log(l + b);
// }

// let perimeter = 2 * addNUm(5, 6);

//  console.log(person.fullName());
// console.log(person.greeting());
// console.log(person.isMarried("Eli"));
// console.log(person.fullName());

// //-----------------------------------ARRARYS------------------------------
//  let students = ["Achiever", "Marvellous", "Anselm", "Destiny"];
//  let scores = [45, 56, 82, 74, "Ebuka"];

//  console.log(students[0]);

//  console.log(students.pop());
//  console.log(students);
//  console.log(students.push("Daniel"));
//  console.log(students);

//  console.log(students.shift());
//  console.log(students);
//  console.log(students);
//  students. unshift("big daddy");
//  console.log(students)

//  console.log(students[0]);

//  console.log(students.pop());
//  console.log(students);
//  console.log(students.push("Daniel"));
//  console.log(students);

//  console.log(students.shift());
//  console.log(students);
//  console.log(students.unshift("Michael"));
//  console.log(students);

//  console.log(students.indexOf("Emeka"));

//  console.log(students.concat(["Emmanuel", "Eli"]));

//  console.log(students);

 // students.slice(2, 0, ["Emeka", "James"]);
//  students.splice(2, 1, "Emeka", "James");
//  console.log(students);
// //-----------------Todo application---------------------------------
// let todos = ["Go to the market", "wash clothes", "Go to class"];
// const addTodo = function () {
//   const newTodo = prompt("Add a Todo to your list");
//   todos.push(newTods);
//   console.log(todos)
// };

// //addTodos();

// const deleteTodo = function(){
//   const todoDelete = prompt("What do want to delete");
//   let indexTodo = todos.indexOf(todoDelete);
//   todos.splice(indexTodo, 1);
//   console.log(todos);
// };

// deleteTodo();

// console.log(todos.indexOf("Go to the market"));

// function todoApp(){

//--------------------------function2-----------------------------------
// 

//-----------------------------------Array loops--------------------------
 //--------------------------------forEach method----------------------------
 const places = ["Airforce", "Artillery", "GRA", "Garrison"]
console.log(places[2]);

places.forEach(function (place, id, arr) {
    console.log(place);
});

const numbers = [1, 2, 3, 5, 6, 7, 8, 9, 10];

numbers.forEach(function (number, inde, arr) {
  console.log(number* 2)
});

//----------------------------Map method---------------------------------------
const fifthMultiples = numbers.map(function (number, index, arr) {
  return number * 5;
});

console.log(fifthMultiples);

const powersTwo = numbers.map(function (number, index, arr) {
  return number * number;
});
console.log(powersTwo);

//---------------------------filter method-------------------------------
const numberGreterthan20 = powersTwo.filter(function(number, id, array) {
  // return number > 30;
  return number % 5 == 0;
});

//console.log(numberGreterthan20);

  // -----------Numbers-------------
// let number = 300.3456;
let number2 = 5000;
// console.log(number.toExponential(1));
// console.log(number.toFixed(2));
// console.log(numberGreaterThan20.toPrecision(1));

// ---------Math method-----

comsole.log(Math.pow(15, 3));
console.log(Math.sqrt(100));
console.log(Math.ceil(56.67));
function Game() {
  const options = ["rock", "paper", "scissors"];

  // let randomChoice = Math.random()

  // const computerChoice =
  options[0];
  options[1];
  options[2];
}
function Game() {
  const options = ["rock", "paper", "scissors"];

  let randomChoice = Math.trunc(Math.random() * 3);
  const computerChoice = options[randomChoice];

  let choice = Number(
    prompt(
      "Choose any of the options.(Write either 1, 2, 0r 3). \n 1. rock \n 2. paper \n 3. scissors"
    )
  );

  let userChoice = options[choice - 1];

  console.log(`computer choice: ${computerChoice}`);
  console.log(`user choice: ${userChoice}`);

  if (
    (computerChoice == "rock" && userChoice == "rock") ||
    (computerChoice == "paper" && userChoice == "paper") ||
    (computerChoice == "scissors" && userChoice == "scissors")
  ) {
    console.log("Nobody wins");
  } else if (
    (computerChoice == "paper" && userChoice == "rock") ||
    (computerChoice == "scissors" && userChoice == "paper") ||
    (computerChoice == "rock" && userChoice == "scissors")
  ) {
    console.log("Computer Wins");
  } else {
    console.log("User wins");
  }
}
Game();