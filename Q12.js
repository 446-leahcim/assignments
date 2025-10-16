
const prompt = require('prompt-sync')();
let originalprice, discount, finalprice;

originalprice= parseInt(prompt("enter the original value of the shirt"));
discount= parseInt(prompt("enter discount offered"));

discount = discount/100 ; 
finalprice = (originalprice - (originalprice * discount));
console.log("the final price is" + finalprice)