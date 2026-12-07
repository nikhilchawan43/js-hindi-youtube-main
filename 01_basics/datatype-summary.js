//primitive datatypes
// 7 categories - String, Number, Boolean, Null, Undefined, Symbol, BigInt



//Is javascript a dynamically/statically typed language?

// const id = Symbol('123')
// const id2 = Symbol('123')

// console.log(id===id2)   //false, because symbol is unique;

// const bigNumber = 23223236862876872276369816286183n;

// console.log(typeof bigNumber); // bigInt


//non-primitive datatypes
// Array, Object, Function

const heros = ['Ironman', 'Spiderman', 'Thor', 'Hulk'];
let object = {
    name: 'Tony Stark',
    age: 45,
    isAvenger: true
}

const myFunction = function(){
    console.log('Hello World');
}

console.log(typeof myFunction); // object

