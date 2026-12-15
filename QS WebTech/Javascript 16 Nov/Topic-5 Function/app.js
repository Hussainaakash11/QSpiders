/**
 * ! IIFE (Immediately Invoked Function Expression)
 * ? It is a type of function which is executed at that time when file is loaded.
 * ? It runs only one time when file is loaded.

(
    function getLocation(username)
    {
            const response = confirm(username +" Do you want to share your location?");
            console.log("response:", response);
    }
)("Raj");
*/

/**
 * ! Arrow Function (=>)


const subtract = (a,b) => a - b;
const multiply = (a,b) => a*b;
const power = (a,b) => a**b;

const x = subtract(10,5);
const y = multiply(25,4);
const z = power(2,2);

console.log(x)
console.log(y)
console.log(z)
 */

/**
 * ! Higher Order Function
 * ? 1. The function which accepts another function as an argument.
 * ? 2. The function which returns another function.
 * ! Callback Function
 * ? 1. The function which is passed to another function as an argument.
 * ? 2. The function which is returned by another function.
 


const college = (name, task) => {
        task(name)
}
college("Raj", (name) => console.log(name + " Btech Completed") )


// HOF
const createOrder = (productName, task) => {
    console.log("Ordered Created for "+productName);

    task(productName);
}

// CF
createOrder("Denim Jacket", (item) => console.log("Payment successfull for "+item))
*/

// ? HOF
const outer = () => {
    console.log("Inside Outer Function")

    const a = 10;
    const b = 20;

    // callback
    const inner = () => {
        console.log("Inner Function");
    }

    return inner;
}

const x = outer()
console.log(x)
x()