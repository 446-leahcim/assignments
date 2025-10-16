const prompt = require('prompt-sync')();

minutes= parseInt(prompt("how long is the movie"));
 
totaltime = ((minutes / 60) % 60);
console.log("the movie is " + totaltime + "hrs")