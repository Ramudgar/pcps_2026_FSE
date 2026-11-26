console.log(document);

let para1=document.getElementById("para1");
console.log(para1);
let para1Content=para1.textContent="Hello  ";

console.log(para1Content);

let para=document.getElementsByClassName("para")[0];
console.log(para)
let paraContent=para.textContent
para.innerHTML="This is <strong> dom and event </strong> handling."
console.log(paraContent);


function clickme(){
    alert("Hey, I am clicked");
    let btn=document.getElementById("clickme");
    btn.style.backgroundColor="Blue";
    btn.style.color="white";
    btn.textContent="clicked"
}

let change_txt= document.querySelector("#change-txt");
change_txt.onclick= function(){
    change_txt.textContent="changed"
}

let submitBtn=document.getElementById("submit");
submitBtn.addEventListener("click",function(){
    alert("Form is submitted!")
});