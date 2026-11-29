let score = "Nikhil"

// console.log(typeof score)
// console.log(typeof(score))

let valueInNumber = Number(score) // convert number to number
// console.log(typeof valueInNumber)
// console.log(valueInNumber)

//"33" >> 33
//"33abc" >> NaN - not a number
//true >> 1; false >> 0

let isLoggedIn = "Nikhil"
let booleanIsLoggedIn = Boolean(isLoggedIn) // convert number to boolean
// console.log(booleanIsLoggedIn)

// 1 >> true; 0 >> false
// "" >> false; "Nikhil" >> true

let someNumber = 12.9

let stringNumber = String(someNumber) // convert number to string
// console.log(typeof stringNumber)
// console.log(stringNumber)

///////Operations//////
let value1 = 3
let negValue1 = -value1 // -3
//console.log(negValue1)

// console.log(3 + 2) // 5
// console.log(3 - 2) // 1
// console.log(3 * 2) // 6
// console.log(3 / 2) // 1.5
// console.log(3 % 2) // 1

// console.log(1+"2")
// console.log(1+2+"2")
// console.log(true+true)

let num1, num2, num3

num1 = num2 = num3 = 2+2 // not ideal way to write code

// console.log(num1)

let gameCounter = 100
++gameCounter // 101
console.log(gameCounter)

//link to study - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment
//another ecma link to study - https://tc39.es/ecma262/#sec-abstract-operations