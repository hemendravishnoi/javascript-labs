//Reference Error -  Uncaught ReferenceError: x1 is not defined
//console.log("x1 =", x1);

//No error - undefined x
console.log("x (var) before initialization =", x);
var x = 10;

//Reference Error -  ReferenceError: Cannot access 'y' before initialization
//console.log("y =", y);

let y;

y = 20;

y = 'string';

//Syntax Error - SyntaxError: Identifier 'y' has already been declared
//let y = 40;

//SyntaxError: Missing initializer in const declaration
//const z;

const z = 30;

//TypeError: Assignment to constant variable.
//z= 50;


console.log("Output");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);