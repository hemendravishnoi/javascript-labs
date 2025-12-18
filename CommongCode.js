//Reverse
const reverse = (str) => str.split('').reverse().join('');
console.log(reverse("hemendra123"));

//Remove Duplicates
const unique = arr => [...new Set(arr)];
console.log(unique(['hem', 'sam', 'hem']));

//Flatten the array
const flatten = arr => arr.flat(Infinity);
console.log(flatten([1, 2, [3, 2, 1], [5, 6, 7]]));

//Occurance of char in string
const freq = (str) => str.split('')
    .reduce((acc, ch) => {
        acc[ch] = (acc[ch] || 0) + 1;
        return acc;
    }, {});
console.log(freq('hemendra'));

//Pallindrome
const isPallindrome = (str) => str === str.split('').reverse().join('');
console.log(isPallindrome('SVS'));

//LargetNumber
const largestNumber = function (arr) {
    return arr.reduce((acc, curr) => {
        return curr > acc ? curr : acc;
    });
}
console.log(largestNumber([1, 2, 3, 4, 3, 20]));

//LargetNumber including negative
const largestNumberWithNegative = function (arr) {
    return arr.reduce((acc, curr) => {
        return Math.max(acc, curr);
    }, -Infinity)
}
console.log(largestNumberWithNegative([-121, -22, -3, -4, -3,]));

const reverseWords = (str) => str.split(" ").reverse().join(" ");
console.log(reverseWords("I am Hemendra"));

//Make string from first lettler of evey word of sentence
const stringByFirstLetter = (str) => str.split(" ").reduce((acc, curr) => {
    return acc + curr.split("")[0];
}, "");
console.log(stringByFirstLetter("I am hemendra"));

//Group words bt first letter
const groupWordsByFirstLetter = (str) => str.split(" ").reduce((acc,curr)=>{
    const firstLetter = curr[0];
    (acc[firstLetter] = acc[firstLetter]|| []).push(curr);
    return acc;
}, {});

console.log(groupWordsByFirstLetter("I am hemendra and you are sam!"));

//Count letters in words
const countLetters = (str) => str.split("").reduce((acc,curr)=>{
    acc[curr] = (acc[curr] || 0) + 1;
    return acc;
},{})
console.log(countLetters("hemendra"));

//Promises
const P1 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("P1 called");
    },3000)
});

// Promise.all([P1]).then(res=>{
//     console.log(res);
// }).catch((err)=>{
//     console.error(err);
// })

// Promise.allSettled([P1]).then(res=>{
//     console.log(res);
// }).catch((err)=>{
//     console.error(err);
// })



// Promise.race([P1]).then(res=>{
//     console.log(res);
// }).catch((err)=>{
//     console.error(err);
// })


// Promise.any([P1]).then(res=>{
//     console.log(res);
// }).catch((err)=>{
//     console.error(err);
// })


async function handlePromise() {
    console.log("Handle Promise Start");
    const val = await P1;
    console.log("Handle Promise value captured");
    console.log(val);
    console.log("Handle Promise End");
}

handlePromise();