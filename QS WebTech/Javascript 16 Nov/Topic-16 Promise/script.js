/* Promise: It is a special type of object which represents eventual completion or a failure of an async operation.
    Promise has 3 stages:
    1. Pending.
    2. Fulfilled.
    3. Rejected. 
*/


// Way-1: Handle promise using then catch method/ How to call API

/*
fetch("https://dummyjson.com/products?skip=1&limit=20")
    .then((response) => {
        if(response.ok){
            return response.json();
        }
        else{
            throw new Error("Something Went Wrong");
        }
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });
*/

// Way 2: Handle Promise using Async, await.

const getProducts= async()=>{
try{
    const response = await fetch("https://dummyjson.com/users")
    console.log("response",response);

    if(response.ok){
    const data = await response.json()
    console.log(data);
}
else{
    throw new Error("Something Went Wrong");
}
}catch (error){
    console.log(error);
}
}

console.log("Start");
getProducts();
console.log("End");