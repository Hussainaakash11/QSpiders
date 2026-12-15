/**
 * ! What is an Object in Js?
 * ? Object is a block of code which has states(properties) and behaviours(methods) and it can store heterogeneous types of data.
 * ? Object is a non-primitive (reference based) data.
 * ? We can store data in key value pairs and each key value pair is seperated by comma(,).
 * ? To access values from an object we use dot(.) operator.

const user1 = {
    fullname: "Raj",
    pincode: 110032
}
// insertion
user1.age = 21;
user1.isLogin = true;

// updation
user1.fullname = "Vivek";

// deletion
delete user1.pincode;
console.log(user1);
 */

/**
 * ! Shallow Copy vs Deep Copy
 */
const jack = {
  bike: "David Putra",
};

// ! shallow copy
// const oggy = jack;

//! deep copy
const oggy = structuredClone(jack);
oggy.bike = "Pink Scooty";

console.log("oggy:", oggy);
console.log("jack:", jack);
