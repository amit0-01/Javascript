// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             console.log("weather data");
//             resolve(200);
//         }, 2000);
//     });
// }

// async function getweatherData() {
//     await api();
//     await api();
// }

// let count =1;

// function getData(dataId){
//     return new Promise((resolve, reject) => {
//         setTimeout( () =>{
//            console.log("data", dataId);
//            resolve("success");
//         }, 2000);
//     })
// }
 
// async function getAllData() {
//     // while(count<=100){
//     // await getData(count);
//     await getData(1);
//     await getData(2);
//     await getData(3);
//     await getData(4);
//     await getData(5);
//     await getData(6);
//     await getData(7);
//     await getData(8);
//     await getData(9);
//     await getData(10);
//     await getData(11);
//     await getData(12);
//     // count++;
//     // }

// }

// (async function () {
//     // while(count<=100){
//     // await getData(count);
//     await getData(1);
//     await getData(2);
//     await getData(3);
//     await getData(4);
//     await getData(5);
//     await getData(6);
//     await getData(7);
//     await getData(8);
//     await getData(9);
//     await getData(10);
//     await getData(11);
//     await getData(12);
//     // count++;
//     // }

// }) ();

// callbacks

// function  sum(a,b){
//     console.log(a+b);
// }

// function calculator(a, b, sumCallback){
//     sumCallback(a,b);
// }

// calculator(1, 3, sum);


// function getData(dataId, getNextData){
//     setTimeout( ()=>{
//         console.log("data", dataId);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }

// getData(1, () =>{
//     console.log("getting data 2 ...");
//     getData(2, ()=>{
//         console.log("getting data 3 ...");
//         getData(3, ()=>{
//             console.log("getting data 4 ...");
//             getData(4);
//         })
//     })
// })


// promise

// let promise = new Promise((resolve, reject) =>{
//       console.log("hello");
//       resolve("success");
// });

// function getData(dataId, getNextData){
//     return new Promise((resolve, reject) =>{
//        setTimeout( ()=>{
//         console.log("data", dataId);
//         resolve("success");
//         if(getNextData){
//             getNextData();
//         }
//        }, 5000);
//     })
// }

// const getPromise = ()=>{
//     return new Promise((resolve,reject) =>{
//         console.log("i am a promise");
//         resolve("success");
//         // reject("error");
//     })
// }

// let promise = getPromise();
// promise.then((res) =>{
//     console.log("promise fulfilled", res);
// });

// promise.catch((err)=>{
//     console.log("rejected",err);
// })

// function asyncFunc() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() =>{
//             console.log("some data1");
//             resolve("success");
//         }, 4000);
//     });
// }


// function asyncFunc2() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() =>{
//             console.log("some data2");
//             resolve("success");
//         }, 4000);
//     });
// }

// console.log('fetching data...1');
// let p1 = asyncFunc();
// p1.then((res)=>{
//     console.log('fetching data...2');
// let p2 = asyncFunc2();
// p1.then((res)=>{
// })
// })


//  async function hello(){
//     setInterval( ()=>{
//           console.log("Hello");
//     }, 4000)
// };

// function world(){
//     console.log('world');
// }


// async function main(){
//     await hello();
//     world();
// }

// main();




//  function hello() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Hello");
//             resolve(); 
//         }, 4000);
//     });
// }
//  function world() {
//     console.log('world');
// }

// async function main() {
//     await hello(); 
//     await world(); 
// }

// main(); 


