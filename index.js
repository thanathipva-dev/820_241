/**
 * &&
 * ||
 * ! not
 */

let number1 =10;
let number2 =20;

let result = number1 > 5 && number2 < 10;
console.log(result);

let counter = 0;
while(counter <= 10){
    console.log("HI");
    counter++;
}

for(let i = 0; i <= 9; i++){
    console.log("HI");
}

let age = [10, 20, 30, 40, 50];
console.log(age[0]);
console.log(age[2]);

age[0] = 15;
console.log(age[0]);

age.push(60);
console.log(age);

age.pop();
console.log(age);

let ages = [30, 10, 20, 50, 40];
ages.sort();
console.log(ages);