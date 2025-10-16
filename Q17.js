const prompt = require('prompt-sync')();

distance= parseInt(prompt("how far in miles did you go"));
time= parseInt(prompt("how long did it take you in minutes"));

speed = ((distance / time) * 60);
console.log("how fast you were going " + speed + "mph")