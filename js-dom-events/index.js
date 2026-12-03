// let firstDiv = document.querySelector("#fdiv");
// // firstDiv.style.backgroundColor = "Blue"
// firstDiv.style = "background-color:red; padding: 1rem; margin: 1rem;"
// let firstPara = document.querySelector("#fpara");
// let secondDiv = document.querySelector("#sdiv");
// let secondPara = document.querySelector("#spara");
// firstPara.style = "background-color: yellow; padding: 0.5rem;"
// secondDiv.style = "background-color:green; padding: 1rem; margin: 1rem;"
// secondPara.style = "background-color: pink; padding: 0.5rem;"

// cssText To Get Set Multiple Inline Styles
// Get
// firstDiv.style.cssText = "background-color:red; padding: 1rem; margin: 1rem;";
// set

// .setAttribute() To Set All Css Classes But Delet Previous Classes

// set
// firstDiv.setAttribute("style","background-color:blue; margin:0.5rem; padding: 0.5rem;");
// firstDiv.setAttribute("id","MudassirTraiq")
// firstDiv.setAttribute("class","Mudassir Ahmed Muhammad Tariq");
// // Get
// // Only Show Css
// // console.log(firstDiv.style.cssText);

// // To Get And Set Class By .className
// // Get

// // console.log(firstDiv.className);

// // Set
// // firstDiv.className = "container"
// // Get
// // console.log(firstDiv.className);

// // classList To Get Set Add Remove toggle and contains 

// // Get In Array Formate
// console.log(firstDiv.classList);
// // add
// firstDiv.classList.add("Memon")
// console.log(firstDiv.classList);
// // Remove
// firstDiv.classList.remove("Memon")
// console.log(firstDiv.classList);
// // Toggle
// firstDiv.classList.toggle("Ambani");
// console.log(firstDiv.classList);
// firstDiv.classList.toggle("Ambani");
// console.log(firstDiv.classList);
// // contains
// console.log(firstDiv.classList.contains("Ambani"));
// console.log(firstDiv.classList.contains("Mudassir"));
// console.log(firstDiv.classList.contains("Memon"));
// console.log(firstDiv.classList.contains("Tariq"));

// if we donot write true code is run as well as but it change into capturing Phase this is very long and bulky method that I use 

// let firstPara = document.querySelector("#fPara");
// firstPara.addEventListener("click",function nameChange1(){
//     firstPara.textContent = "Click On First Para"
// },true);
// let secondPara = document.querySelector("#sPara");
// secondPara.addEventListener("click",function nameChange2(){
//     secondPara.textContent = "Click On Second Para"
// },true);
// let thirdPara = document.querySelector("#tPara");
// thirdPara.addEventListener("click",function nameChange3(){
//     thirdPara.textContent = "Click On Third Para"
// },true);
// let fourthPara = document.querySelector("#foPara");
// fourthPara.addEventListener("click",function nameChange4(){
//     fourthPara.textContent = "Click On Fourth Para"
// },true);

// This Is a second Method this method is few bulky 

// let paras = document.querySelectorAll("p");

// for(let i=0; i<paras.length; i++){
//     let para = paras[i];
//     para.addEventListener("click",function paraFunction(){
//         alert("Click On Para:"+(i + 1));
//     })
// }

// let paras = document.querySelectorAll("p");
// let paraFunction = (event) =>{
//     alert("You Click On Para: "+event.target.textContent);
// }
// for(let i=0; i<paras.length; i++){
//     let para = paras[i];
//     para.addEventListener("click",paraFunction);
// }

// Most Easy Way To Write addEventListener is To Add On Parent Element This method is very short and not Bulky

// let div = document.querySelector("#container");
// let paraFunction = (event) =>{
//     alert("You Click On Para: "+event.target.textContent);
// }
// div.addEventListener("click",paraFunction);

// let div = document.querySelector("#container");
// let paraFunction = (event) =>{
//     if(event.target.nodeName === "SPAN"){
//         alert("You Click On Para: "+event.target.textContent);
//         console.log(event.type);
//         console.log(event.target);
//         console.log(event.clientX);
//         console.log(event.clientY);
//     }
// }
// div.addEventListener("click",paraFunction);

// We Change Anchor Tag Default Action

// let anchorTag = document.querySelector("a");
// anchorTag.addEventListener("click",(event)=>{
//     event.preventDefault();
//     anchorTag.textContent = "Click Done"
// });

// Dark And Light With Javascipt

// let button = document.querySelector("button");
// let body = document.querySelector("body");
// let para = document.querySelector("p");
// let mode = ()=>{
//     if(body.style.backgroundColor==="black"){
//         console.log("light Mode");
//          body.style.backgroundColor = "white"
//          para.style.color= "black"
//     }
//     else{
//         body.style.backgroundColor = "black"
//         console.log("Dark Mode");
//         para.style.color= "white"
//     }
   
// }
// button.addEventListener("click",mode);







