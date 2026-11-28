var a = 10;
var b = 11.11;
var c = false;
var d = "hi";
var e;
var f = null;

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log(typeof d);
console.log(typeof e);
console.log(typeof f);

var num1 = 20;
var num2 = "20";
console.log(num1+num2)

// strick operators === /!==
// if
if (num1==0) {
  console.log("Not an integer");
} else if (num1 % 2 === 0) {
  console.log("even");
} else {
  console.log("odd");
}

// while
c=0
while(c<=5){
    console.log(c);
    c++;
}

// for loop
for (var i=1;i<3;i++)
{
  console.log(i)
}

// Functions
function myFun(a)
{
  if(a%2==0)
  {
    return "Even" // console.log("Even")
  }
  else
  {
    return "Odd" // console.log("Odd")
  } 
}
console.log(myFun(5)) // myFun(5)

// var and let and const 

// var = global functional scope,can be used anywhere
// let = block scope, used in specified block like loops,reassigned
// const = cannot be reassigned or redeclared

function myFun(num1, num2) {
    console.log(num1 - num2); // function declaration
}

const fun1 = function (num1, num2) {
    console.log(num1 + num2); // function expression 
} 

const fun2 = (num1, num2) => {
    console.log(num1 + num2);  // arrow functions
}

const fun3 = (num1, num2) => num1 + num2

myFun(2, 3)

// Arrays

let arr=[20,"Hello",true,23.23]
console.log(arr)
arr.push(10) // end of an array
arr.unshift(30) // start of an array 
arr.pop(10) // remove an array 
console.log(arr)

// objects
let obj = {
    id: 101,
    name: "reshe",
    techStack: ["cloud", "devops", "mlops"]
}

console.log(obj.name);
console.log(obj.techStack[0]);

