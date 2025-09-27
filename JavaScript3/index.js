
// let t1 = performance.now();
// for(let i=1; i <= 100; i++){
//     let para = document.createElement("p");
//     para.textContent = "This Is Para No:" +i;
//     document.body.appendChild(para);
// };
// let t2 = performance.now();
// console.log(t2-t1);

// let t3 = performance.now();
// let div = document.createElement("div");
// for(let i=1; i <= 100; i++){
//     let paragraph = document.createElement("p");
//     paragraph.textContent = "This Is Para No:" +i;
//     div.appendChild(paragraph);
// };
// document.body.appendChild(div);
// let t4 = performance.now();
// console.log(t4-t3);

// let t5 = performance.now();
// let documentFragment = document.createDocumentFragment();
// for(let i=1; i <= 100; i++){
//     let paragraph = document.createElement("p");
//     paragraph.textContent = "This Is Para No:" +i;
//     // No Reflow No Repaint For The Below Line
//     documentFragment.appendChild(paragraph);
// };
// document.body.appendChild(documentFragment);
// let t6 = performance.now();
// console.log(t6-t5);

// let myName = ()=>{
//     console.log("Mudassir Ahmed")
// }

// console.log("Hi");
// setTimeout(myName,5000);
// console.log("Bye");
// console.log("Bye");
// console.log("Bye");
// console.log("Bye");
// console.log("Bye");
// console.log("Bye");
// console.log("Bye");

// Promises

// let promise = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         console.log("Muhammad Ahmed");
//     }, 10000);
//     resolve("Tariq");
//     reject("Mudassir");
// });

// promise.then((message)=>{
//     console.log("this is the message Name:"+ message);
//     return "This I The Second Message: "
// }).then((message)=>{
//     console.log(message);
//     return "This Is The Third Message: "
// }).then((message)=>{
//   console.log(message);
// }).catch((error)=>{
//     console.error(error)
// }).finally(()=>{
//     console.log("Run Every Time");
// })

// let promise = new Promise((resolve,reject)=>{
//     let succes = false;
//     if(succes){
//         resolve("Succes Is Run");
//     }
//     else{
//         reject("Give Error");
//     }
// });

// promise.then((message)=>{
//     console.log(message);
//     return "This Is Second Succes";
// }).then((message)=>{
//     console.log(message);
//     return "This Is Third Succes";
// }).then((message)=>{
//     console.log(message);
// }).catch((error)=>{
//     console.error("Your Succes Is Not Coming But Never Give up");
// }).finally(()=>{
//     console.log("Keep Struggle For Your Best");
// })

// 

//  let promise1 = new Promise((resolve,reject)=>{
//     setTimeout(resolve,1000,"First");
// });
// let promise2 = new Promise((resolve,reject)=>{
//     setTimeout(resolve,2000,"Second");
// });
// let promise3 = new Promise((resolve,reject)=>{
//     setTimeout(resolve,3000,"Third")
// });
// // let promise3 = new Promise ((resolve,reject)=>{
// //     setTimeout(reject,3000,"Sorry Server Issue")
// // });
// // IF promise.all is all resolve so it is Run Otherwise it is rejected and catch function is execute
// Promise.all([ promise3, promise2, promise1]).then((values)=>{
//     console.log(values);
// }).catch((error)=>{
//     console.error(error);
// })

// Using async Func we run async code like sync code 
// async function myName() {
//     setTimeout(function(){
//         console.log("Mudassir")
//     },2000);
//     setTimeout(function(){
//         console.log("Ahmed")
//     },3000);
//     setTimeout(function(){
//         console.log("Muhammad")
//     },4000);
//     setTimeout(function(){
//         console.log("Tariq")
//     },5000);
// };
// myName();


// async function fakeApi(){
//     let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
//     let data1 = await response.json();
//     console.log(data1);
// }
// fakeApi();

// async function run code of async and sync line by line similar when all are sync work 

// let myName = (name)=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(function(){
//             console.log(name);
//             resolve("succes");
//         },2000);
//     })
// }
// async function asyncFunc(params) {
//     console.log("First Name....");
//     await myName("Mudassir");
//     console.log("Second Name....");
//     await myName("Ahmed");
//     console.log("Third Name....");
//     await myName("Muhammad");
//     console.log("Fourth Name....");
//     await myName("Tariq");
// }
// asyncFunc();
// let para = document.querySelector("#fPara")
// let button = document.querySelector("#btn")
// async function studentTitle() {
//     let response = await fetch("https://jsonplaceholder.typicode.com/todos");
//     let data = await response.json();
//     console.log(data);
//     para.textContent = data[7].title
//     console.log(para);
// }
// button.addEventListener("click",studentTitle)