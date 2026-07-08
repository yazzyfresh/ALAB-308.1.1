// Data Manipulation with JavaScript

// Part 1: Math Problems

const n1 = 10;
const n2 = 15;
const n3 = 20;
const n4 = 5;

// Check if numbers equal 50
const numbersEqual50 = n1 + n2 + n3 + n4 === 50;

console.log("Do the numbers equal 50? " + numbersEqual50);

// Check if numbers are divisible by 5
const divisibleBy5 =
  n1 % 5 === 0 && n2 % 5 === 0 && n3 % 5 === 0 && n4 % 5 === 0;

console.log("Are all numbers divisible by 5? " + divisibleBy5);

// Check if first number is bigger than last number
const firstBigger = n1 > n4;

console.log("Is the first number bigger than the last? " + firstBigger);

// Arithmetic chain
let mathAnswer = n2 - n1;
mathAnswer = mathAnswer * n3;
mathAnswer = mathAnswer % n4;

console.log("The math answer is " + mathAnswer);

// Check numbers are 25 or less
const numbersUnder25 = n1 <= 25 && n2 <= 25 && n3 <= 25 && n4 <= 25;

console.log("Are all numbers 25 or less? " + numbersUnder25);

// Part 2: Road Trip

const miles = 1500;
const gasCost = 3;
const budget = 175;

// Going 55 MPH
let gallons = miles / 30;
let totalCost = gallons * gasCost;
let hours = miles / 55;

console.log("55 MPH:");
console.log("Gallons needed: " + gallons);
console.log("Fuel cost: $" + totalCost);
console.log("Can afford it? " + (totalCost <= budget));
console.log("Trip time: " + hours + " hours");

// Going 60 MPH
gallons = miles / 28;
totalCost = gallons * gasCost;
hours = miles / 60;

console.log("60 MPH:");
console.log("Gallons needed: " + gallons);
console.log("Fuel cost: $" + totalCost);
console.log("Can afford it? " + (totalCost <= budget));
console.log("Trip time: " + hours + " hours");

// Going 75 MPH
gallons = miles / 23;
totalCost = gallons * gasCost;
hours = miles / 75;

console.log("75 MPH:");
console.log("Gallons needed: " + gallons);
console.log("Fuel cost: $" + totalCost);
console.log("Can afford it? " + (totalCost <= budget));
console.log("Trip time: " + hours + " hours");

console.log(
  "60 MPH seems like the best option because it saves gas but does not take too long.",
);
