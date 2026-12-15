/**
 * ! What is Function?
 * ? It is a block of code which is used to perform some specific task.
 * 
 * ? The main advantage of function is we can achieve code reusability
 * 
 * ? To call a function we need 2 things: function name and paranthesis.
 * 
 * ? The values passed during function call statement is known as arguments.
 * 
 * ? The variables declared in function definition is known as parameters.
 * ?. The variables declared  inside function even with var keyword belongs to local scope.
 

function findSum(a,b)
{
    const total = a + b;
    console.log(total);
}

// 10+20
// 30+40
// 50+60

findSum(10,20);
findSum(30,40);
findSum(50,60);


function findPower(base, expo)
{
   const pow = base**expo;

    return pow
}

const result = findPower(5,2)
console.log( result );
*/

/**
 * ? If a function does not return anything that means it return undefined.
 

function greet(username)
{
    console.log("Good Morning "+username);
}

const x = greet("Raj");
console.log(x);
*/

/**
 * ? If you don't pass any argument to a function. By default it stores undefined.
 * ! To overcome this issue we use default parameter.
 

function greet(name="random user")
{
    console.log("Hello "+name);
}

greet()
greet("Harsh")
*/

/**
 * ! Types of Function:- 
 * ? It is of 6 types
 * 1. Function Declaration Statement
 * 2. Function as Expression (First Class Function)
 * 3. Immediately Invoked Function Expression (IIFE)
 * ! 4. Arrow Function(=>)
 * 5. Higher Order Function(HOF) 
 * 6. Callback Function(CF)
 */


/**
 * ! 2. Function as Expression | First Class Function
 * ? The function which is created and stored in a variable is known as function as Expression.




const findSum = function sum(a,b)
                {   
                    const total = a + b;
                   
                }

const result1 = findSum(20,30)
console.log("result1:", result1)

const multiply = function(x,y)
                 {
                        const prod = x*y;
                        return prod;
                 }


const result2 = multiply(5,2)
console.log("result2:", result2)
 */

/**
 * ? We can not call an expression function before its declaration.
 */

greet("Harsh")   // ❌ Error
const greet = function (user)
                {
                    console.log("Hello "+user) ;
                }



greet("Raj")
