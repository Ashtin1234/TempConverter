let Celsius;
let Fahrenheit;
const Temp = 9/5;
document.getElementById("myConvert").onclick = function(){
Celsius = document.getElementById("mytext").value;
Celsius = Number(Celsius);
Fahrenheit = (Celsius * Temp) + 32; 
document.getElementById("myh3").textContent = Fahrenheit + "°F";
}