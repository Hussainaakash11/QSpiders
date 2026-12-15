
// comment = ctrl + /
// Inspector = ctrl + shift + i
// console.log(3 && 4);   4
// console.log(0 && 5);   0

// console.log(3 || 4)              //3
// console.log(0 || 5)              //5
// console.log(0.0 || "Raj")        //"Raj"
// console.log(0 || null)           // null
// console.log(undefined || 0.0)    // 0.0


// Loose Not Equality vs Strict Not Equality
// != vs !==

const a = "@";
const b = '#';
// console.log(a != b); //true


const x = 10 - "m"; // x = NaN 
const y = 10 - "m"; // y = NaN

console.log(x != y); // NaN != NaN  true