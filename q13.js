const prompt = require('prompt-sync')();
let monthly, discount, finalprice;

monthly = parseInt(prompt("enter the original value of the shirt"));
discount=parseInt(prompt("enter discount offered"));

discount = discount/100 ; 
total = (monthly * 12);
console.log("the final savings is" + total)