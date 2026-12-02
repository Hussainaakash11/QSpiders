/*
function findSum(a, b) {
  const total = a + b;
  console.log(total);
}

// findSum(10,20)
function findPower(base, expo) {
  const pow = base ** expo;
  return pow;
}
const val = findPower(10, 2);
// console.log(val)

function greet(username) {
  console.log("Good Morning", username);
}
// greet()
//console.log(greet("Akash"));

function greetUser(name = "user") {
  console.log("hello", name);
}
// greetUser()
// greetUser("Aakash")

// Function as Expression:

const multiplication = function prod(i, j) {
  return i * j;
};
// console.log(multiplication(5, 9));

const addition = function(i, j) {
  return i + j;
};
// console.log(addition(5, 9));

// const hii = function(){
//   console.log("Hii Aakash");
// }
// hii()

// IIFE

(function getLocation(username) {
  const response = confirm(username + ", do you want to share your location?");
  console.log("response:", response);
})("Aakash"); 
*/

// Arrow Function

// 1. Implicit Type
const sum = (a,b) => a+b;
const sub =(a,b) => a-b;
const mul = (a,b) => a*b;
const div = (a,b) => a/b;

const x = sum(10,5)
const y = sub(10,5)
const z = mul(10,5)
const io = div(10,5)

/*
console.log(x)
console.log(y)
console.log(z)
console.log(io)



// 2. Explicit Type

const add= (x,y) => {
  return x+y;
}
const total = add(26,4);
console.log(total);
*/


// Higher Order Function:

/*
const greeting= (name,task)=>
{
  const msg = task(name);
  console.log(msg)
}
greeting("Aakash",(user)=>'Hello '+user)

const college = (name,task) =>{
  task(name)
}
college("Aakash", (name)=> console.log(name+" BTech Completed"))

const createOrder= (prodName,task) => {
  console.log("Order Created for "+prodName);

  task(prodName)
}
createOrder("Denim", (item)=> console.log("Payment Successful for "+item));
*/

const outer=()=>{
  console.log("Insider Outer Function");
  const a=10;
  const b=20;

  // callback

  const inner = () =>{
    console.log("Inside Inner Function")
  }
  return inner;
}
const xc = outer();
console.log(xc)
xc()