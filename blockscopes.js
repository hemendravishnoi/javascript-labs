//var a = 10;
let b = 20;
const c = 30;
{
    //var a = 100;
    //let b = 200;
    const c = 300;
    console.log("Inside Block:");
    console.log("a =", a);
    console.log("b =", b);
    console.log("c =", c);
    {
        var a = 1000;
        //let b = 2000;
        //const c = 3000;
        console.log("Inside Block no 2:");
        console.log("a =", a);
        console.log("b =", b);
        console.log("c =", c);
    }
}
console.log("Ouside Block:");
console.log("a =", a);
console.log("b =", b);
console.log("c =", c);