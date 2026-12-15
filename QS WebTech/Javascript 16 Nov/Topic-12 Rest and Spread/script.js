/**
 * ! Rest in object


const product = {
  id: "62465465645345",
  item: "Iphone 18 pro max",
  price: 179900,
  features: {
    color: ["black", "Purple", "white"],
    storage: "1TB",
    camera: "48MP",
  },
};

const {item, ...info } = product;

console.log("item:", item);
console.log("info:", info);
 


const user = {
    fullname: "Chombu Singh",
    email: "chombu@gmail.com",
    salary:"5LPA",
    age:25,
    address: {
        city: "Noida",
        state: "UP",
        pincode: 201301
    }
};

const {fullname, age, ...info} = user;

console.log("fullname:", fullname);
console.log("age:",age)
console.log("info:", info);
*/

/**
 * ! Array Destructuring using Rest
 
const arr = [10,20,30,40,50];

const [v1,...val] = arr;

console.log("v1:", v1);
console.log("val:", val);
*/

/**
 * ! Rest Parameterized Function
 * ? It is a type of function in which we are using rest operator as a parameter.
 * 
 * ! How to add infinite numbers?
 * ! write a function that takes n number of arguments and return sum?


const calculateSum = (...num) => {
    const total = num.reduce((acc,element)=> acc + element, 0);
    return total;
}

console.log(calculateSum(10,20,30,40,50))
 */

/**
 * ! spread operator in function


const arr1 = [10,20,30,40,50];
const arr2 = [60,70,80,90,100];

const calculateSum = (...nums)=>{
    console.log("nums:", nums); // nums = [ 10,20,30,40,50, 60,70,80,90,100 ]


    const total = nums.reduce((acc,element) => acc+element,0);
    console.log("total:", total);
}

calculateSum(...arr1,...arr2);
// calculateSum(10,20,30,40,50, 60,70,80,90,100);
 */

/**
 * ! Spread operator in array
 
const arr1 = [10,20,30,40,50];
const arr2 = [60,70,80,90,100];


const bigArr = [...arr2, ...arr1]
// bigArr = [60,70,80,90,100, 10,20,30,40,50]

console.log("bigArr:", bigArr);
*/

/**
 * ! How to deep copy using json

const jack = {
    bike: "david putra"
}

const jsonData = JSON.stringify(jack)
const oggy = JSON.parse(jsonData);

console.log(jack == oggy); // false
 */

/**
 * ! spread operator in object
 
const jack = {
    bike: "david putra"
}

const oggy = { ...jack };    
oggy.bike = "Pink Scooty";

console.log("oggy:", oggy);
console.log("jack:", jack);

console.log(oggy == jack);
*/

const ironMan = {
    fullname: "Tony Stark",  
    personality: ["Geneius", "Rich"]  
}

const doctorStrange = {
    fullname: "Steven Strange",   
    power: "Magic"
}

const doom = {
     ...ironMan,
    ...doctorStrange,
    fullname: "Victor Von Doom"
}

console.log("doom:", doom);