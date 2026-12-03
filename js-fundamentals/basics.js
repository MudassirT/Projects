// Binary Operator

// let a = 2;
// let b = 4;

// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(a / b);
// console.log(a % b);
// console.log(a ** b);
// yani 2 ki power 5

// Urinary Operator
// console.log(a++);
// console.log(++a);

// b = ++b;
// console.log(b);

// Assingment Operator;
// let c = 2;
// c += 2
// yani c = c + 2
// console.log(c)
// This "=" is Assingment operator

// Comparsion Operator

// console.log(a < b);
// console.log(a > b);
// console.log(c <= b);
// console.log(b => c);
// let d = "2"
// console.log(a == d);
// console.log(a === d);
// console.log(a != d);
// console.log(a !== d);

// Ternary Operator
// let age = 25
// If condtion true after ? condition is print if condition false after : condition print
// let condition = (age > 18)?"You Can Vote":"You Can Not Vote"
// console.log(condition);

// let condition = (age > 18)?"You able to make your identity card":"You are not able to make identity card"
// console.log(condition)

// Logical Operator
// let a = true;
// let b = true;
// let c = false;
// let d = false;

// console.log(a && b);
// console.log(a && c);
// console.log(a || c);
// console.log(c || d);
// console.log(!a);
// console.log(!c);

// let a = 0;
// let b = 2;
// let c = 3;
// let d = 4;

// console.log(a || b || c || d)
 
// bitwise Operator

// console.log(3 & 5);
// console.log(2 | 5);
// console.log(~0);
// console.log(3 ^ 5);
// console.log(2 << 6);
// console.log(6 >> 1);

// if else if Statement

// let percetage = 30 ;

// if( percetage >= 90){
//     console.log("Congratulations! You Achieve A+ Grade.")
// }
// else if(percetage >= 80){
//     console.log("Congratulations! You Achieve A Grade.")
// }
// else if(percetage >= 70){
//     console.log("Congratulations! You Achieve B Grade.")
// }
// else if(percetage >= 60){
//     console.log("Congratulations! You Achieve B+ Grade.")
// }
// else if(percetage >= 50){
//     console.log("Congratulations! You Achieve C Grade.")
// }
// else if(percetage >= 40){
//     console.log("Congratulations! You Achieve D Grade.")
// }
// else if(percetage >= 30){
//     console.log("Congratulations! You Achieve E Grade.")
// }
// else{
//     console.log("Better Luck Next Time! You Achieve F Grade.")
// }

// Switch

// let Day = 6
// switch(Day){
//     case 1:console.log("Monday")
//     break
//     case 2:console.log("Tuesday")
//     break
//     case 3 :console.log("Wadnesday")
//     break
//     case 4 :console.log("Thursday")
//     break
//     case 5 :console.log("Friday")
//     break
//     case 6 :console.log("Saturday")
//     break
//     case 7 :console.log("Sunday")
// }

// Loop
// For Loop

// let myName = "Mudassir";

// for(let i=1; i<=10; i++){
//     console.log(myName);
// }

// loop is print at 10 times but i break and print five times
// one cycle is called itration

// for(let i=1; i<=10; i++){
//     if(i==6){
//         break;
//     }
//     else{
//         console.log(i);
//     }
// }

// loop is print at 10 times but i skip itration no 5 remaning continue 

// for(let i=1; i<=10; i++){
//     if(i==5){
//        continue;
//     }
//     else{
//         console.log(i);
//     }
// }

// While Loop

// let i = 100;
// while(i<=120){
//     console.log(i);
//     ++i;
// }

// let i = 1

// while(i<11){
//     console.log("Admed");
//         i++;
// }

// let i = 1
// while(i<9){
//     if(i==6){
//         break;
//     }
//     else{
//     console.log(i)
//     }
//     i++;
// }

// let i = 1
// while(i<9){
//     if(i==6){
//         i++; 
//         continue;
//     }
//     else{
//     console.log(i);
//     }
//     i++;
// }

// Do While Loop

// let i = 1

// do{
//     console.log("Mudassir");
//     i++;
// }while(i<9);

// if condition is false but they work at least one time 

// let i =10
// do{
//     console.log("Mudassir");
//     i++;
//  }while(i<9);

//   "Sring Concept"

// if we put string in next line its gives error

// 
// let firstName = "Mudassir
// Ahmed"
// Its Give Error

// let firstName = `Mudassir
// Tariq`;
// console.log(firstName);

// another type of string
// let myName = new String('Mudassir')
// console.log(myName)

// let op1 = "Mudassir";
// let op2 = "Ahmed";
// console.log("op1 + op2") if write they didnot plus
// console.log(`${op1} + ${op2}`) so they work

// console.log(op1.length);
// console.log(op1.toUpperCase());
// console.log(op1.toLowerCase());
// console.log(op1.substring(2));
// console.log(op1.substring(2,5));

// let sentence = "Hello Bhai Kaise Ho Sare"
// let words = (sentence.split(" "));
// console.log(words);

// let sentence = "Hello.Bhai.Kaise.Ho.Sare"
// let words = (sentence.split("."));
// console.log(words);
// let joinWords = (words.join("-"));
// console.log(joinWords)

// let words = "To Hello "Guys" Kese Ho" this is not working
// let words = "To Hello \"Guys\" Kese Ho"
// console.log(words);

// Functions

// function firstName() {
//     console.log("Mudassir Tariq");
// }
// firstName();

// function loopFunction(myName) {
//     for(let i = 1; i <= 10 ; i++){
//         console.log(myName);
//     }
// }
// loopFunction("Mudassir Tariq");

// function numSquare(num) {
//     let ans = num**2;
//     console.log(ans);
// }
// numSquare(14);

// return Functions
// function productsAverage(item1,item2) {
//     let ans1 = item1 + item2;
//     let ans2 = ans1/2
//     return ans2;
// }
// let totalItems = productsAverage(100,50);
// console.log(totalItems);

// function getPercentage(achieveMarks,totalMarks) {
//     let percentage1 = achieveMarks/totalMarks;
//     let percentage2 = percentage1*100;
//     return percentage2;
// }
// let yourpercentage = getPercentage(360,550);
// console.log(yourpercentage)

// let getMultiplication =  function (num1,num2) {
//     let multiply = num1*num2;
//     return multiply;
// }
// let multiplyNumbers = getMultiplication(5,5);
// console.log(multiplyNumbers);

// Arrow Function Popular Use

// let myName = (pleaseEnterFirstName) => {
//     console.log(pleaseEnterFirstName);
// }
// myName("Mudassir");

// let getCube = (num) => {
//     let ans = num**3;
//     return ans;
// }
// let numberCube = getCube(6);
// console.log(numberCube);

// Ojects

// let obj = {
//     yourName: "Mudassir Ahmed",
//     fatherName: "Muhammad Tariq",
//     Age: 18,
//     wieght: 70,
// }
// console.log(obj)
// console.log(typeof(obj));

// Array Is An Object 

// let arr = [1 , 2 , 3 , 4 , 5]
// console.log(arr)
// console.log(typeof(arr));

// let arr = new Array("Mudassir", "Ahmed",1,2,3)
// console.log(arr);
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr[4]);

// let array = ["Mudassir",1,"Hamza",2,"Saeed",3,"Zuhaib"]
// // console.log(array);
// array.push(4);
// array.push("Ahmed");
// array.push(5);
// array.push("Anus");
// console.log(array);
// array.pop();
// console.log(array)
// array.pop();
// console.log(array);
// array.shift();
// console.log(array);
// array.shift();
// console.log(array);
// array.unshift("Tariq");
// console.log(array);
// console.log(array.slice(2,6));
// array.splice(1,2);
// console.log(array)
// array.splice(1,2,"Mudassir");
// console.log(array)

// let array = [1,2,3,4,5,6,7,8,9];
// let getCubeOfArray = array.map((numder) => {
//     return numder**3;
// })
// console.log(getCubeOfArray);

// let array = [1,2,3,4,5,6,7,8,9];

// let arraysquare = array.map((number) => {
//     return ans = number**2;
// })

// console.log(arraysquare);

// let array = [1,2,3,4,5,6,7,8,9];

// let multiplyNumbers = array.map((numder) => {
//     return answer = numder**5;
// })

// console.log(multiplyNumbers);

// let array = [1,2,3,4,5,6,7,8,9];

// let onlyEven = array.filter((numder) => {
//     if( numder%2 == 0){
//         return true;
//     }
//     else{
//         return false;
//     }
// })
// console.log(onlyEven)

// let onlyEven = array.filter((numder) => {
//     return numder%3 == true
// })
// console.log(onlyEven)

// let array = [9,8,7,6,5,4,3,2,1];

// array.sort();
// console.log(array)

// console.log(array.indexOf(5))
// console.log(array.indexOf(7))
// console.log(array.length);

// let sum = array.reduce((acc,curr) => {
//     return ans = acc + curr
// })
// console.log(sum)

// let array = ["Mudassir",5,"Ahmed",1,"Muhammad","Tariq"]
// let length = array.length
// for(let index = 0; index < length; index++){
//     console.log(array[index])
// }

// let getelments = array.forEach((value) =>{
//     ans = value
//     return ans
// })
// console.log(array)

// array = ["Mudassir",5,"Ahmed",1,"Muhammad","Tariq"]

// for(let index in array){
//     console.log(array[index]);
// }

// hoisting
// Variable Hoisting
// only var Variable

// console.log(firstName);
// var firstName = "Mudassir"

// Error
// console.log(firstName);
// let firstName = "Mudassir"

// console.log(firstName);
// const firstName = "Mudassir"

// Function Hoisting

// firstName()
// function firstName(){
//     console.log("Hello")
// }

// Error in function Expresion
// firstName()
// let firstName = function(){
//     console.log("jee");
// }

// function firstName(name1) {
//     return function(name1){
//         return console.log(name1);
//     };
// }
// let yourName =firstName(name1)
// console.log(yourName)

// let numMultiply = function(num1,num2){
//     return function(num1,num2){
//         return num1*num2
//     }
// } 

// let yourNum = numMultiply(2,4)
// console.log(yourNum(10,5));

// let array = [
//     function(){
//        console.log("Mudassir")
//     },
//     function(){
//        console.log("Ahmed")
//     },
//     function(){
//         console.log("Muhammad")
//     },
//     function(){
//         console.log("Tariq")
//     }
// ]

// let name1 = array[0];
// name1();

// let name2 = array[1];
// name2();

// let name3 = array[2];
// name3();

// let name4 = array[3];
// name4();

// let obj = {
//     firstName: "Mudassir",
//     lastName: "Ahmed",
//     age: 18 ,
//     howare: function(){
//         console.log("hi")
//     }  
// }

// let ans1 = obj.firstName
// console.log(ans1)

// let fun = obj.howare
// fun()

// console.log(hamza)

// var hamza = function(){
//     console.log("Best Friend")
// }

// Give Error On Let Or Const 
// Variable Hoisting Only Do By Var 

// console.log(hamza)

// let hamza = function(){
//     console.log("Best Friend")
// }
// console.log(hamza)

// const hamza = function(){
//     console.log("Best Friend")
// }