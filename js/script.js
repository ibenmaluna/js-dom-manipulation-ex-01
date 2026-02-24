
"use strict";

// const bruges når det er en fast regel 
const websiteBody = document.body;

const headingOne = document.querySelector("h1");

websiteBody.style.background = "yellow"

headingOne.style.fontSize = "3rem";
headingOne.style.color = "Maroon";

//let skrives ind når der skal laves en ny variabel 
let paragraph = document.querySelector("p");
paragraph.style.fontSize="2rem";
paragraph.style.fontWeight="700"

// husk hashtags når du skal have fat i disse id
const listItemOne = document.querySelector("#list-item-one");
const listItemTwo = document.querySelector("#list-item-two");
const listItemthree = document.querySelector("#list-item-three");

listItemOne.style.listStyleType="circle";
listItemTwo.style.listStyleType="disc";
listItemthree.style.listStyleType="square";

let ul = document.querySelector("ul");
ul.style.fontSize="22px"