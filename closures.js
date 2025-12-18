// function a(x) {
//     //var x = 10;
//     return function b() {
//         console.log(x);
//     }
// }
// var c = a(5);
// //console.log(c); //prints the function b definition
// var d = a(7);

// c();
// d();
//*************************************** */
// var count =1;
// function call() {
//     return setTimeout(function (){
//         console.log(count);
//         count++;
//         if(count<=5){
//             call();
//         }
//     },1000);

// }

// call();
//***************************************
// function x() {
//     for(let i =1; i<=5; i++){
//         setTimeout(function(){
//             console.log(i)
//         }, i * 1000);
//     }
//     console.log("Hemendra");
// }
// x();

// function x() {
//     for (var i = 1; i <= 5; i++) {
//         function call(i) {
//             setTimeout(function () {
//                 console.log(i)
//             }, i * 1000);
//         }
//         call(i);
//     }
//     console.log("Hemendra");
// }
// x();


const multiply = function (x){
    return function (y) {
        console.log(x*y);
    }
}

const multiplyByTwo  = multiply(2);
multiplyByTwo(3);