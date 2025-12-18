document.querySelector("#GrandP"). addEventListener('click',()=>{
    console.log("Grand Parent clicked");
}, true);

document.querySelector("#Parent"). addEventListener('click',(e)=>{
    console.log("Parent clicked");
    e.stopPropagation();
},true);

document.querySelector("#GrandC"). addEventListener('click',()=>{
    console.log("Grand Child clicked");
},true);