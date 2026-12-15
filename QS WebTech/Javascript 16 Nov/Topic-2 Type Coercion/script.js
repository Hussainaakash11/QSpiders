/**
 * ! Implicit Type Coercion
 

const a = 10;
const b = "5";

const res1 = a + b;
const res2 = a - b;
const res3 = a*b;

console.log(res1);
console.log(typeof res1);
console.log(res2, typeof res2);
console.log(res3, typeof res3);


const a = "10x";
const b = 5;

const res1 = a - b;  // NaN - 5

console.log(res1);
console.log(typeof res1);
*/

/**
 * ! Explicit Type Coercion
 * ? To convert one type of data into another type forcefully(explicitly) by js engine is known as explicit type coercion.
 *
 *
 * Here we use some inbuild methods
 *     i) Number()
 *    ii) String()
 *   iii) boolean()
 *    iv) Symbol()
 *     v) BigInt()


const x = "10abcder";
const num1 = Number(x);
console.log(num1, typeof num1);

const y = "50";
const num2 = +y;

console.log(num2, typeof num2);
*/

/**
 * 
const a = "raj"; // a - string
const n = Number(a)

console.log(n); // NaN - Not a Number
console.log(typeof n); // number
*/

/**
 * ! Example-1: string to number conversion

const user = prompt("Enter fullname");
// const age = Number(prompt("Enter your age"));
const age = +prompt("Enter your age")

console.log(user, typeof user);
console.log(age, typeof age);
*/

/**
 * ! Example-2: number,string to boolean conversion
const a = {};
const bool = Boolean(a);
console.log(bool);
 */

/**
 * ! Example-3: number and boolean into string
 */

const num = 10;

const str = String(num);
console.log(str);
console.log(typeof str);