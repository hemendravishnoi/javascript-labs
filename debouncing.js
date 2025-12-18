let counter = 0;
const getData = function() {
    console.log("Fetching data...",counter++);
}

// const doSomething = function(fn, d) {
//     let timer;
//     return function() {
//         let context = this;
//         args = arguments;
//         clearTimeout(timer);
//         timer = setTimeout(()=>{
//             getData.apply(context, arguments);
//         }, d);
//     }
// }

const doSomething = function(fn, d) {
    let timer;
    return function() {
        //let context = this;
        //args = arguments;
        clearTimeout(timer);
        timer = setTimeout(()=>{
            getData();
        }, d);
    }
}
const betterFunc = doSomething(getData, 300);
//betterFunc();