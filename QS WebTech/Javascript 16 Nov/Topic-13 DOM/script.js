// DOM: Document Object Model-- It is representation of HTML Code into tree like structure.
// DOM API: It is a list of properties and methods which is used to perform CRUD Operations on the DOM tree.
/*
DOM API:
1. document.head --> head tag
2. document.body --> body tag

Methods:
1. document.getElementById() --> Single Refrence
2. document.getElementsByClassName() --> HTML collection[]
3. document.getElementsByTagName() --> HTML collection[]
4. document.querySelector(Any css selector) --> First Occurance Refrences
5. document.querySelectorAll(Any css selector) --> Node list[]
*/


/*
// Accessing the HTML document's head element
const head = document.head;
console.log(head);

// Accessing the HTML document's body element
const body = document.body;
console.log(body);

// Changing the text color of the entire body
body.style.color = "black";


//    DOM Methods


// Selecting an element using its ID
const h1 = document.getElementById("heading");

// Changing the text content
h1.textContent = "Hi World";

// Changing the text color
h1.style.color = "blue";
*/

const divs = document.getElementsByClassName("child");
divs[0].computedStyleMap.color = "red";
divs[1].computedStyleMap.color = "green";
divs[2].computedStyleMap.color = "blue";
divs[3].computedStyleMap.color = "yellow";