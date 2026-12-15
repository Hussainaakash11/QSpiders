// JSON = Javascript Object Notation

const user = {
    fullname: "Virat Kohli",
    age: 38,
    team: "India",
    isMarried: true
}

// ? JS to JSON 
// ! JSON.stringify()

const jsonData = JSON.stringify(user, null, 8);
console.log("jsonData:", jsonData);
console.log(typeof jsonData); // string

// ? JSON to JS
// ! JSON.parse()
const newJs = JSON.parse(jsonData)
console.log("newJs:", newJs);
console.log(typeof newJs); // object