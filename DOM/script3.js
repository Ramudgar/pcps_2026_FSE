console.log(document);

// console.log(document.getElementById("heading1"));
let heading1 = document.getElementById("heading1");
console.log(heading1);
let headingContent = heading1.textContent="Hello Worl";
console.log(headingContent);

let description = document.getElementsByClassName("description")[0];
console.log(description);
// let descriptionContent = description.textContent;
let descriptionContent = description.innerHTML="This is a simple example of using the <br> <strong>Document Object Model</strong>.";
console.log(descriptionContent);


let domInfo=document.querySelector("#domInfo");
console.log(domInfo.textContent);

let newel=document.createElement("p");
newel.textContent="This is a new paragraph created using the DOM.";

let container=document.querySelector("#container");
container.appendChild(newel);


let paragraphs=document.querySelector("#para");
paragraphs.textContent="This is a new paragraph created using the DOM.";
paragraphs.appendChild(newel);
document.body.appendChild(newel);

domInfo.style.color="red";
domInfo.style.fontSize="20px";

function Clickme(){
    alert("Button clicked!");
    let clickButton=document.querySelector("#clickButton");
    clickButton.style.backgroundColor="blue";
    clickButton.style.color="white";
    clickButton.textContent="Clicked!";
}


let showHelloButton=document.querySelector("#showHelloButton");
showHelloButton.onclick=function(){
    let hello=document.querySelector("#hello");

    hello.style.display="block";
    
}

let submitButton=document.querySelector("#submitButton");
submitButton.addEventListener("click", function(){
    alert("Form submitted!");
    submitButton.style.backgroundColor="green";
    submitButton.style.color="white";
    submitButton.textContent="Submitted!";
});

let inputField=document.querySelector("#inputField");
inputField.addEventListener("input", function(){
    let inputValue=inputField.value;
    console.log("Input value: " + inputValue);
});