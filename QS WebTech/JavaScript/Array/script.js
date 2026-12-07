/**
// Empty Array
const arr1 = [];

// Array with Literals
const arr2 = [10,20,30];


 * ! what is an Array?
 * Array is a block of code which can store heterogeneous types of data.
 * 
 * Array elements are arranged in ascending order starts from 0.
 * 
 * It is also known as Non Primitive (Reference based) data.
 * 
 * Array size is dynamic that means we can increase the size of an array.
 */

/**
 * ! pop()
 * ! push()

const arr1 = [10,20,30,"Hello"]
const x = arr1.pop();
console.log(arr1)
console.log("x:", x);


const cart = ["maggie", "coke"]
cart.push("tide","amul milk");
console.log(cart);
*/

/**
 * ! unshift(val)
 
const movies = ["drishyam","ramayan"];
movies.unshift("dune3","doomsday")
console.log(movies)
*/

/**
 * ! shift()
const items = ["tide","mortin", "cake", "maggie"]; 
items.shift();
console.log(items);
 */

// output = ["html", "css", "js","react", "java"]

// const skills = ["html", "java"];


// Splice : Used to add or remove values from an array.
// Insertion:
/*
const val = [20,34,56,43];
val.splice(1,0,30,32);
console.log(val);
*/

// Deletion:
/*
const ary = [10,200,300,20,30]
const z=ary.splice(1,2)
console.log(ary)
console.log(z)
*/

// Updation:
/*
const arry=[10,200,30,400,50];
const ab = arry.splice(1,3,20,30,40);
console.log(arry);
console.log(ab);
*/


/*
slice: It is used to copy array elements.
     - It will not modify the original array 
     - It returns array of copied elements.
     slice(startingIndex, endingIndex + 1)
    */

/*
const slice = [10,20,30,40,50,60,70,80,90]
const copySlice = slice.slice(3,8)
console.log(slice)
console.log(copySlice)
*/

// IndexOf
// indexOf(searchElement, startingFrom)

/*
const skill = ["html","css","js","java","html"]
const present = skill.indexOf("html",1)
console.log(skill)
console.log(present)
*/

// includes(searchElement, startingFrom)
/*
const skill = ["html","css","js","java","html"]
const isPresent = skill.includes("html",1)
console.log(skill)
console.log(isPresent)
*/

// Reverse
/*
const num= [10,20,30,40,50]
const s = num.reverse()
console.log(s)
console.log(num)
*/

// Sorting:
/*
It is higher order function.
- Assending Order: arr.sort((a,b)=> a-b)
- Desending Order: arr.sort((a,b)=> b-a)
*/

/*
const number = [10,20,60,70,80,30,40,50]
const e = number.sort((a,b)=>a-b)
const numberr = [10,20,60,70,80,30,40,50]
const f = numberr.sort((a,b)=>b-a)
console.log(e)
console.log(f)

*/

// buses.sort((a,b) => a.fare - b.fare)

// forEach(callback): Even you write return statement in callbacj forEach return undefined

/*
const arryy = [10,20,30,40,50,60];
arryy.forEach((element,index) =>{
    // console.log(element + " at " + index);
    console.log(`We have ${element} at ${index}`);
});

const name = "virat \n kohli";
console.log(name);

const arryy = [10,20,30,40,50,60];
const op = [];
arryy.forEach((element,index) =>{
    element*=10;
    op.push(element);
});
console.log(op);


const arryy = [1,2,3,4,5];
const op = [];
arryy.forEach((element,index) =>{
    op.push(element+10);
});
console.log(op); 

const arryy = [1,2,3,4,5];
const op = [];
const r = arryy.forEach((element) =>{
    return op.push(element**2);
});
console.log(op); 
console.log(r);
*/

//map(callback): 

const mapArray = [10,20,30,40,50];
const neww = mapArray.map((element)=>{
    return element*10;
});
console.log(mapArray); 
console.log(neww);