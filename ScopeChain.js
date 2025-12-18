function check() {
    //console.log(a);
    checkInside();
    function checkInside(){
        console.log(a);
    }
}

var a = 10;
check();

//Lexical environment example
function outerFunction() {
    var outerVar = 'I am from outer function'; 
    function innerFunction() {
        console.log(outerVar);
    }
    innerFunction();
}

outerFunction();
//console.log(outerVar); // This will throw an error because outerVar is not in scope here.

//Scope chain example
function firstFunction() {
    var firstVar = 'I am from first function';
    function secondFunction() {
        var secondVar = 'I am from second function';
        function thirdFunction() {
            console.log(firstVar);
            console.log(secondVar);
        }
        thirdFunction();
    }
    secondFunction();
}
firstFunction();
//console.log(secondVar); // This will throw an error because secondVar is not in scope here.