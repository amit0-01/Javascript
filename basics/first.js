/*console.log("my first javascript page")

let myName="amit";
let myRollnumber="12001158";
let group=6;
console.log(myName);
console.log(myRollnumber);
console.log(group);

let otherName="othername";

// objects

let student={
    name:"amit",
    age:23,
    cgpa:7.84,
};

console.log(student["name"]);
console.log(student["cgpa"]);

// practice
let instagram={
    username:"shrdhakhapra",
    follow:false,
    posts:195,
    followers:"568k",
    following:4,


};
console.log(typeof instagram);
console.log(typeof instagram['username']);

//operators

let a=5;
let b=2;
console.log(a==b);
console.log(a>2);

//conditional statements
let age=25;
if(age>18){
    console.log("you can vote");
}
else{
    console.log("you cannot vote");
}

//practice problem

let num=prompt("enter the number: ");
if(num%3===0){
    console.log(num, "is multiple of 3");
}
else{
    console.log(num, "is not multiple of 3");
}

// find average marks of studedents

let marks=[1,2,3,4,5,6,6,8,9,10];
let sum=0;
for (let val of marks){
    sum=sum+val;
}
avg=sum/marks.length;
console.log(avg);

let btn1=document.querySelector("#btn1");

btn1.onclick = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX, evt.clienty);
    // console.log("btn1 was clicked");
    //let a= 25;
    //a++;
    //console.log(a); 
}

let div=document.querySelector("div");

div.onmouseover = (evt) =>{
   // console.log("you are inside div");
   console.log(evt);
   console.log(evt.type);
   console.log(evt.target);
   console.log(evt.clientX, evt.clienty); 

}; 
*/

//event listener

// let btn1=document.querySelector("#btn1");

// btn1.addEventListener("click", (evt) =>{
//    console.log("button was  clicked");
//    console.log(evt);
//    console.log(evt.type);
// });

// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked - handler2");
// });

// const div = document.getElementById('div');
// const button = document.getElementById('button');

// let count = 1;

// button.addEventListener('click', function(){
//     const el = document.createElement("li");
//     el.innerText = count;
//     div.appendChild(el);
//     count++


// })
// let a = 10;
// let b = 20;
// result = a+b;

// async function fetchApi(){
//     const api = await fetch('https://jsonplaceholder.typicode.com/todos');
//     console.log(await api.json()); 
// }
// fetch('https://jsonplaceholder.typicode.com/todoshttps://jsonplaceholder.typicode.com/todos')
// .then( function(data){
//    console.log(data.json());
// })
// .then(data =>{
//     console.log(data);
// })
// .then(data => {
//     console.log(data); // This logs the actual data
//   })
// .catch( function(error){
//     console.log(error);
// })

// fetchApi();
// console.log(result);


// const text = document.getElementById('text');
// const div = document.getElementById('div');
// const button = document.getElementById('button');

// button.addEventListener('click', function(){
//     const input = text.value;
//     console.log(input);
//     localStorage.setItem("name", input);
//     value = localStorage.getItem("name", input);
//     div.innerText = value;
//     console.log(div);
// })



// function time(){
//     const time = new Date();
// const currentTime = `${time.getHours()} : ${time.getMinutes()} : ${time.getSeconds()}`;
// console.log(currentTime);
// div.innerText = currentTime;

// }

// let interval = setInterval(time, 1000);

// button.addEventListener('click', function(){
//     clearInterval(interval);
// })



// CLOSURES

// function add(a){
//     return function(b){
//         return function(c){
//             return a+b+c;
//         }
//     }
// }

// console.log(add(1)(2)(3));

// const xyz = 10;
// if(true){
//     const xyz = 20;
//     console.log(xyz);
// }
// console.log(xyz);

