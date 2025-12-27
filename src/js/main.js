// 1
const celsius = 34; // Math.round(fahrenheit - 32) / 1.8;
const fahrenheit = Math.round(celsius * 1.8 + 32);

console.log("fahrenheit:", fahrenheit);
console.log("celsius:", celsius);
// 2
const daysInMonth = 2;
const hoursInMonth = Math.round(daysInMonth * 24);
const minutesInMonth = Math.round(hoursInMonth * 60);
console.log("daysInMonth:", daysInMonth);
console.log("hoursInMonth:", hoursInMonth);
console.log("minutesInMonth:", minutesInMonth);
// 3
const health = 100;
const energy = health;
const damage = prompt("damage taken");
console.log("hp:", health - damage);
// 4
const totalPrice = 150;
const discount = 10;
const discountedPrice = totalPrice - (totalPrice * discount) / 100;
console.log("discountedPrice:", discountedPrice);
// 5
const floatNumber = 12.78;
const roundedDown = Math.floor(floatNumber);
console.log("floatedNumber:", roundedDown);
// 6
const floatString = "45.67";
const roundedMath = Math.round(floatString);
console.log("parsedNumber:", roundedMath);
// 7
const intString = "123";
console.log(parseInt(intString));
console.log(typeof parseInt(intString));
// 8
const number = 34;
const sqrtNumber = Math.sqrt(number);
console.log("sqrtNumber:", sqrtNumber);
// 9
const integer = 42;
const stringNumber = "256";
const convertedInt = parseInt(stringNumber);
console.log("convertedInt:", convertedInt);
const convertedString = toString(integer);
console.log("convertedString:", convertedString);

