console.log(document);

let welcomeElement = document.getElementById("welcome");
console.log(welcomeElement);
console.log(welcomeElement.textContent); 

welcomeElement.textContent = "Hello, World!";
console.log(welcomeElement.textContent);


let paragraphElement = document.getElementsByClassName("description")[0];
console.log(paragraphElement);
console.log(paragraphElement.textContent);
paragraphElement.innerHTML = "This is a <strong>description</strong> paragraph.";

function changeBackgroundColor() {
    let btn=document.getElementById("clickButton");
    btn.style.backgroundColor = "blue";
    btn.style.color = "white";
}


let alertButton = document.getElementById("alert-msg");
alertButton.onclick = function() {
    alert("Button clicked!");
    alertButton.style.backgroundColor = "green";
    alertButton.style.color = "white";
    alertButton.textContent = "Clicked!";
};

let changeTextButton = document.getElementById("change-text");
changeTextButton.addEventListener("click",function(){
    let textElement = document.getElementById("text-to-change");
    textElement.textContent = "The text has been changed!";
});


document.getElementById("input-text").addEventListener("input", function() {
    let inputValue = this.value;
    console.log("Input value:", inputValue);
    document.getElementById("display-input").textContent = inputValue;
});