/*What is Object?

1. An Object is a non-primitive block of memory that represents an entity with state (properties/variables) and behavior (methods).
2. It is an unordered collection of `key: value` pairs capable of storing heterogeneous data types (numbers, strings, arrays, functions, and nested objects).

*/

const student = {
  name: "Aakash",
  age: 22,
  skills: ["JS", "Python"],
  pin: 192221
};

/*

// Insertion
student.add = "Kashmir";
console.log(student.add); 

// Updation
student.age = 21;
console.log(student.age)

// Deletion
delete student.pin;
console.log(student.pin);

*/

const jack = {
    bike: "David Putra",

}

// shallow copy
const oggy = jack;
oggy.bike="Pink Scooty";

// deep copy
const cock = structuredClone(jack);
cock.bike="Duke";

console.log(oggy.bike);
console.log(jack.bike);
console.log(cock.bike);