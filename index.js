let p = 3100000;
let r = 0.05;
let n = 12;
let t = 3;

// Calculate Total Amount
let a = p * (1 + r/n)**(n * t);

// Calculate just the Interest
let interest = a - p;

// console.log("The total amount is: ", a.toFixed(2));
console.log("The compound interest is: ", interest.toFixed(2));