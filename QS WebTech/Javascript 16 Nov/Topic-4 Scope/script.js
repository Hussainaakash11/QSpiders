/**
 * ! Example-1
console.log("start");
var a = 10;
let b = 20;
{
    a = 100;
    console.log("a in first block:", a);
}

{
    b = 200;
    console.log("b in second block:", b);
}

console.log("end");
*/

/**
 * ! Example-2
 * 

console.log("start");
let a = 10;
var b = 20;
const c = 30;
{
  let a = 10;
  console.log(a);
  const c = 300;
  console.log(b);
  b = 200;
  c = 30;
  console.log(b);
}
console.log(a);
console.log(b);
console.log("end");
 */
/**
 * ! Example-3

console.log("start");
var b = 20;
const c = 30;
{
  let a = 100;
  console.log(a);
  console.log(b);
  console.log(c);
}
console.log(a);
console.log(b);
console.log("end");
 */

/**
 * ! example-4
 */

console.log("start");
let a = 10;
const b = 20;
{
  var c = 30;
  console.log(a);
  console.log(b);
  console.log(c);
}
console.log(a);
console.log(b);
console.log(c);
console.log("end");
