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


const divs = document.getElementsByClassName("child");
divs[0].style.color = "red";
divs[1].style.color = "green";
divs[2].style.color = "blue";
divs[3].style.color = "yellow";

const divTags = document.getElementsByTagName("div")
console.log("divTags:", divTags)


const heading = document.querySelector("#heading");
h1.textContent = "Hello World";

const tag = document.querySelectorAll(".child");
console.log(tag);


const divHtmlcollection = document.getElementsByClassName("child");
const divNodelist = document.querySelectorAll(".child");

console.log(divHtmlcollection);
console.log(divNodelist);

divNodelist[4].remove();

console.log(divHtmlcollection);
console.log(divNodelist);
*/

const h1 = document.createElement("h1");
h1.textContent = "Hellooooooooooooooooo";
h1.style.color = "blue";
console.log(h1);

const rooot = document.querySelector(".rooot");
rooot.appendChild(h1);

//step 2
const cont = document.querySelector(".cont");
cont.innerHTML = `<div class="child c1">child 1</div>
<div class="child c2">child 2</div>
<div class="child c3">child 3</div>
<div class="child c4">child 4</div>
<div class="child c5">child 5</div>`;