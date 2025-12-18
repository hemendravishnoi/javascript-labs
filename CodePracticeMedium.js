console.log('Hemendra');



// function frequency(arr) {
//     return arr.split('').reduce((acc, cur) => {
//         acc[cur] = (acc[cur] || 0) + 1;
//         return acc;
//     }, {});
// }

// function frequency(arr) {
//     return arr.split('').reduce((acc, ch) => {
//         acc[ch] = (acc[ch] || 0) + 1;
//         return acc;
//     }, {})
// }

//non repeating first char

// const str = 'chocolate'
// function frequency(arr) {
//     return arr.split('').reduce((acc, cur) => {
//         acc[cur] = (acc[cur] || 0) + 1;
//         return acc;
//     }, {});
// }

// comst = freq = frequency(str);

// const char1 = str.split("").find(ch => freq[ch] === 1);
// //frequency
// console.log(frequency(str));

// console.log(char1);

// //anagram check
// console.log( str.split('').reverse().join('')===str);

// function Rotate (arr, k) {
// k %= arr.length;
// return arr.slice(-k).concat(arr.slice(0, -k));
// }

// console.log(Rotate([1,2,3,4,5],2));

// console.log([1,2,3,4,5].slice(1));

// console.log([1,2,3,4,5].concat('str'));

// const abc= [1,2,3,4];
// abc.push(5,6,7);

// abc.pop();

// console.log(abc);


//second best number

const arr2 = [1,2,3,4,5,2,8,1,3,7,4,3,2,9];

function SecondBest(arr) {
    let max =0;
    let second = 0;
    for(let num of arr){
       
        if(num > max){
            second = max;
            max = num;
            
        } else if (num >second && num !== max) {
            second = num;
        }
    }
    return second;
}

console.log(SecondBest(arr2));

