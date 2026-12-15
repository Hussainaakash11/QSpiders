/**
 * ! Destructuring in JS?
 * ? The process of extracting values from an array or object is known as Destructuring.


const user = {
    fullname: "Amit",
    age: 28,
    city: "Noida",
    pincode: 201301
}

const {fullname,city,age,pincode} = user;

console.log(fullname);
console.log(age);
console.log(city);
console.log(pincode);
 */

/**
 * ! Example of Array Destructuring

const movies = ["dhamaal", "php", "welcome", "dhol"];

const [m1,,m3,] = movies;

console.log(m1);
console.log(m3);
 */
/**
 * ! Destructure city,state and fullname


const user = {
    fullname: "Tinku",
    info:{
        age: 24,
        isWorking: true,
        address: {
            city: "Noida",
            state: "UP",
            pincode: 201301
        }
    }
}

const {fullname, info:{address:{city,pincode,state}}} = user;

console.log(fullname);
console.log(city);
console.log(state);
console.log(pincode);
 */

import { product } from "./app.js";

const {
  id,
  item,
  price,
  features: { color },
} = product;

console.log(id);
console.log(item);
console.log(price);
console.log(color);
