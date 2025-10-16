const prompt1= require('prompt-sync')();
const prompt2= require('prompt-sync')();
let price= parseInt(prompt1("give me the price"));
let discount= parseInt(prompt2("give me the discount"));
console.log(price - (price * discount / 100));