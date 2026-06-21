// Celsius to Fahrenheit
let celsius = Number(prompt("Enter Your Temperature in Celsius Number"));
celsius = celsius * 9 / 5 + 32;
alert("Your Fahrenheit Temperature is " + Math.round(celsius) + "°F");

// Fahrenheit to Celsius
let fahrenheit = Number(prompt("Enter Your Temperature in Fahrenheit Number"));
fahrenheit = (fahrenheit - 32) * 5 / 9;
alert("Your Celsius Temperature is " + Math.round (fahrenheit) + "°C");