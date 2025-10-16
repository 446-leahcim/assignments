const prompt= require('prompt-sync')();
const minutes = 60
const seconds = 60
let hours= parseInt(prompt("give me a number"));
console.log(hours * minutes * seconds);