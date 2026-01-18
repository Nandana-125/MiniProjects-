// console.log("Hello world");
// //declaring variable
// let name = "Nandana"; //String literal
// console.log(name);

// //constants any variable that doesnt require reassigning
// //any variable that requires reassigning would be using let

// const interestRate = 0.3;
// console.log(interestRate);

// //primitives and reference types
// //primitives : String , Number , Boolean , undefined , null

// let age = 23; // number literal
// let isApproved = true; //boolean literal
// let lastName = null; // null literal  // in situations where we want to clear the value of the variable
// age = "twenty three";
// //Dynamic typing
// // JS is a dynamic language
// // the type of a variable can be changed at runtime
// // type of operator can be used to check the type of the variable .
// console.log(typeof age);

// //reference types :
// // {} is called  object literal
// // we define it in key value pairs
// //
// let product = {
//   item: "pen",
//   price: 5,
// };

// //dot notation
// product.item = "pencil";

// // bracket notation
// product["item"] = "Ink pen ";
// console.log(product);

// //array

// let selectedColors = ["red", "blue"];
// console.log(selectedColors[1]);
// console.log(selectedColors.length);
// // an array is an object in javascript

// // reference type
// //object arrays and function

// // functions are fundamental building blocks of javascript

// function greet(name) {
//   //body of the function - logic of the function
//   console.log("Hello " + name);
// }

// greet("Nandana");

// //types of function

// // function that calculates a value

// function square(number) {
//   return number * number;
// }

// let no = square(2);
// console.log(no);

// //console.log is also a function call

// //function is a set of statements that performs a tasks or performs a calculation

function displayName() {
  let name = document.getElementById("nameInput").value;
  document.getElementById("result").innerText = "Hello" + name;
}
