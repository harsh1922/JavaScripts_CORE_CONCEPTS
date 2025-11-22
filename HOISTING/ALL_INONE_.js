// HOISTING IN PRACTISE
// Hoisting is basically using varaible,function before intialization

//A] Using Var,let and Const  before intializing will output -> Undefined

console.log(a); // will give undefined
console.log(b); // will give Reference error ie can't acces befor intialization
console.log(c); // will give Reference error ie can't acces befor intialization

var a = 1;
const b = 2;
let c = 3;


// B] Using Hoisting in Function Declaration and Function Expression

// 1] Function Declaraton-

sum(1, 2);

function sum(a, b) {
    let c = a + b;
    console.log(c); // it will give the desired Output
}

// 2] Function Expression-
//A] Noraml Function
console.log(sum1(1, 2))

const sum1 = function(a, b) {
    return a + b; // ReferenceError: Cannot access 'sum1' before initialization
}

//B] Arrow Function

console.log(sum2(1, 2));

const sum2 = (a, b) => a + b; //ReferenceError: Cannot access 'sum2' before initialization

//   *********  NOTE=>>>>
//If we use function expressin with var well get output Undefined ie funtion expression depeds on Varmconst,let in Hoistn gie if fumction is stored in var output will be undefined and if function is stored in let and const then output wll be ReferenceError: Cannot access 'sum2' before initialization