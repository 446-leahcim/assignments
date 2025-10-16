const prompt = require('prompt-sync')();

height= parseInt(prompt("how tall are you in inches"));
weight= parseInt(prompt("how much do you weigh in LB"));

speed = ((height * height ) / weight);
console.log("how fast you were going " + speed + "bmi")