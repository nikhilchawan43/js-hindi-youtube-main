"use strict"; // treat all JS code as newer version

//alert(3+3) // we are using nodejs, not browser, so alert will not work

let name1 = "nikhil"
let age = 29
let isLoggedIn = false
let state;

//number => 2 to power 53
//bigint => larger than 2 to power 53
//string => any text inside single or double quotes
//boolean => true or false
//null => empty value -- its object type, but it is primitive value
//undefined => value is not assigned
//symbol => unique value, used as object property

//object => key value pair, used to store data

// console.log(typeof null);

// let isLoggedin = 1;

// console.log(Boolean(isLoggedin)); // boolean

// let arr = ["nikhil", "kumar", "singh"]; // array is object type

// console.log(arr); // object

// const myDetails = {
//     name: "nikhil",
//     age: 29,
//     isLoggedIn: false
// }

// console.log(myDetails); // object

//functions

// function sayHi(){
//     console.log("Hi from nikhil");
// }

// sayHi(); // calling function

// //arrow function

// const sayHello = () => {
//     console.log("Hello from nikhil");
// }

// sayHello(); // calling arrow function

//parameters

// const param1 = (topic) => {
//     console.log(`learning ${topic}`);
// }

// param1(`nikhil`)

//return functions

// const getSal = () => {
//     const sal = 10000;
//     return sal;
// }

// getSal(); // calling function, but it will not return anything to console

// const salary = getSal(); // calling function and storing return value in variable

// console.log(salary); // printing return value to console

// const param2 = (nameVal, age) => {
//     console.log(`I am ${nameVal}`);
//     return age;
// }

// const mySelf = param2("nikhil", 29)

// console.log(mySelf); // printing return value to console


//arithmetic operators

//+,-,*,/,%,++,--

//comparison operators
// console.log(2===1)

//logical operators
// console.log(2!==2 && 1!==1) // true
// console.log(3===5 || 86>5555) //either one is true, so it will return true
// console.log(!(5===2)) //reverse