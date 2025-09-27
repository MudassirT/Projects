// async function apiPost() {
//     let option = {
//         method: "POST",
//         headers: {
//     "Content-Type": "application/json",
//   },
//         body: JSON.stringify({
//             title: "Mudassir Ahmed",
//             id: "5"
//         })
//     }
//     let response = await fetch("https://jsonplaceholder.typicode.com/todos/",option);
//     let data = await response.json();
//     console.log(data);
// }
// apiPost();

// let outerFunc = ()=>{
//     // If InnerFunc Is Return  so Name is bind with innerfunc
//     let name = "Mudassir Ahmed";
//     // This Is Nestid Function
//     let innerFunc = ()=>{
//         console.log(name);
//     }
//     return innerFunc
// };
// let inner = outerFunc();
// inner();