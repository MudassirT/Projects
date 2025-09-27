// class mustafaHanif{

//     // State
//     age=28;
//     #hieght=5.5;
//     // from # it is private we does acces in outside of class line 22 it give undefine we can acces this by getter setter

//     get myHeight(){
//         return this.#hieght
//     } 
//     // we convert private to public by getter
//     set mustafaAge(num){
//         console.log(this.age=num);
//     }
//     gender;
//     skinColour="white";
//     constructor(category){
//         return console.log(this.gender = category);
//     }
    
    

//     // Property
//     walk() {
//         console.log("7000Foot");
//     };
//     caloriesburn(){
//         console.log("200col");
//     }
// }

// let obj = new mustafaHanif().age
// console.log(obj);
// new mustafaHanif().walk()


// let obj2 = new mustafaHanif().hieght
// console.log(obj2)
// it Gives Undefined Because we use # 
// let obj3 = new mustafaHanif().myHeight
// console.log(obj3)

// new mustafaHanif("Male").gender
// new mustafaHanif(30).mustafaAge

// default Parameters

// function myName(name1 = "Mudassir Ahmed"){
//     console.log(name1);
// }
// myName("Muhammad Tariq");

// function myName(name1 = "Mudassir Ahmed"){
//     console.log(name1);
// }
// myName();

// function myName(name1 =["Mudassir","Ahmed","Muhammad","Tariq"]){
//     console.log(name1[0]);
// }
// myName();

// function myName(name1 =["Mudassir","Ahmed","Muhammad","Tariq"]){
//     console.log(name1[1]);
// }
// myName();

// function myName(name1 =["Mudassir","Ahmed","Muhammad","Tariq"]){
//     console.log(name1[2]);
// }
// myName();

// function myName(name1 =["Mudassir","Ahmed","Muhammad","Tariq"]){
//     console.log(name1[3]);
// }

// function myName(name1 ={age:18,ht:6,work:"webdoveloper"}){
//     console.log(name1.age);
// }
// myName();
// function myName(name1 ={age:18,ht:6,work:"webdoveloper"}){
//     console.log(name1.ht);
// }
// myName();
// function myName(name1 ={age:18,ht:6,work:"webdoveloper"}){
//     console.log(name1.work);
// }
// myName();

// Function In Function 

// function productName(){
//     return "Noodles"
// }
// function customertName(){
//     return "Noodles"
// }
// function orderDetails(name = customertName(),product = productName()){
//     console.log("Name: ",name,"ProductName: ",productName() )
// }
// orderDetails();

// function productName(){
//     return "Noodles"
// }
// function customertName(){
//     return "Noodles"
// }
// function orderDetails(name,product){
//     console.log("Name: ",name,"ProductName: ",product)
// }
// orderDetails(customertName(),productName());


// Math => Object

// console.log(Math.abs(-2));
// console.log(Math.round(1.6));
// console.log(Math.max(12,13,45,100,102,145,7,4,9));
// console.log(Math.min(12,13,45,100,102,145,7,4,9));
// console.log(Math.sqrt(25));
// console.log(Math.pow(3,5));
// console.log(Math.PI);
// console.log(Math.floor(1.9));
// console.log(Math.ceil(1.1));
// console.log(Math.random());
// console.log(Math.cos(90));
// console.log(Math.sin(0));
// console.log(Math.tan(60));
// console.log(Math.log(10));

// Date => Object

// let currentDate = new Date();
// console.log(currentDate)

// Month Index Start From 0

// let myDateOfBirth = new Date(2007,1,6,3)

// to update the Date Value

// myDateOfBirth.setDate(3)
// myDateOfBirth.setMinutes(54)
// myDateOfBirth.setFullYear(2006)
// console.log(myDateOfBirth)

// Object Is A Dynamic Type Language
// let obj = {
//     age: 18,
//     firstName:"Mudassir",
//     lastName: "Ahmed",
//     wieght:70
// }

// console.log(obj);
// obj.hieght = 6.1;
// // this is Dynamic we put new item in outsude the object
// console.log(obj)

// Object Cloning

// By Spread Operator ...
// let dest = {...obj}
// obj.age=19;
// console.log(dest);
// console.log(obj);
// if is cloning does not work so two ages are not diferent

// By Assign
// let dest = Object.assign({},obj);
// obj.age=21;
// console.log(dest);
// console.log(obj);
// if is cloning does not work so two ages are not diferent

// iteration Method
// let dest = {}

// for(let key in obj){
//     let keyValue = obj[key];
//     let keyName = key;
//     dest[keyName]= keyValue
// }
// obj.age=21;

// console.log(dest);
// console.log(obj);

// Error

// console.log(x; 
// it is a compile time error which is called syntax error it gives error before runing

// console.log(x);
// it is a Run time error which is called Refrence error

// Error Handling

// try{
//     console.log("This Line Print");
//     console.log(x);
//     console.log("This Line Does Not Print");
// }
// catch(error){
//     console.log("Server Busy");
//     console.log("Please Sorry")
// }

// we use finally finally run every time

// try{
//     console.log("This Line Print");
//     console.log(x);
//     console.log("Does not Execute");
// }
// catch(error){
//     console.log("Server Busy");
//     console.log("Please Sorry")
// }
// finally{
//     console.log("I Know This Code Do Not Give Any Error")
// }

// if error is not present in try block s code of catch does not print

// try{
//     console.log("This Line Print");
//     console.log("Execute");
// }
// catch(error){
//     console.log("Server Busy");
//     console.log("Please Sorry")
//     // this catch block is skip because of no any error
// }
// finally{
//     console.log("I Know This Code Do Not Give Any Error")
// }

// We Customize an error

// // let error = 404;
// // let error = 403;
// let error = 402;

// if(error == 404){
//     console.log("JSON Issue")
// }
// if(error == 403){
//     console.log("Name Issue")
// }
// if(error == 402){
//     console.log("Tax Issue")
// }

// Change HTML4

// let childPara = document.querySelector("#firstContainer");
// childPara = document.createElement("p");
// childPara.textContent("MudassirTariq")

// let childPara = document.createElement("p");
// childPara.textContent = ("MudassirTariq");
// console.log(childPara.outerHTML);
// let parent = document.querySelector("#firstContainer");
// parent.appendChild(childPara);
// parent.insertAdjacentElement("beforebegin",childPara);
// parent.insertAdjacentElement("afterbegin",childPara);
// parent.insertAdjacentElement("beforeend",childPara);
// parent.insertAdjacentElement("afterend",childPara);
// parent.removeChild(childPara);
// let childHeading = document.querySelector("h1");
// parent.removeChild(childHeading);
// console.log(parent.innerHTML);









