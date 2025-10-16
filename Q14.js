const prompt = require('prompt-sync')();
let originalprice, discount, finalprice;

friends= parseInt(prompt("enter how many friends you have"));
slicesperfriend= parseInt(prompt("enter slices per friend"));

discount = discount/100 ; 
totalslices = (friends * slicesperfriend);
console.log("the total slices are" + totalslices)