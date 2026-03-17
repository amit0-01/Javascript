//async programming code

/*console.log("one");
console.log("two");
setTimeout( ()=> {
    console.log("hello");
}, 4000);

console.log("three");
console.log("four"); */

// callbacks 

/* function sum(a, b) {
    console.log(a+b);
}

function calculator(a, b, sumCallback) {
    sumCallback(a, b);
}

calculator(1, 2, sum) */

// callback hell

/* function getData(dataId, getNextData) {
    setTimeout( ()=> {
     console.log("data", dataId);
     if (getNextData){
        getNextData();
     }
    }, 2000);
}

getData(1, () => {
    console.log("getting data2...");
    getData(2, () =>{
        console.log("getting data3...");
        getData(3, ()=>{
            console.log("getting data4...");
            getData(4);
        });
    });
}); */

// promises

/* let promise = new Promise((resolve, reject) => {
     console.log("i am a promise");
     reject("not succed");
}) */

/* function getData(dataId, getNextData) {
    return new Promise((resolve,reject) =>{
    setTimeout( ()=> {
     //console.log("data", dataId);
     //resolve("success");
     reject("error");
     if (getNextData){
        getNextData();
     }
    }, 5000);
});
} */

// then and catch property of promises
/* const getPromise = () => {
    return new Promise((resolve, reject) => {
        console.log("I am a promise");
        //resolve("success");
        reject("network error");
    })
}

let promise = getPromise();
promise.then((res) =>{
    console.log("promise fulfilled", res);
});

promise.catch((err) =>{
console.log("rejected", err);
}); */

//promise chaain

/*
function asyncFunc() {
    return new Promise((resolve, reject) =>{
      setTimeout(() =>{
       console.log("data1");
       resolve("success");
      },4000)
    });
};



function asyncFunc2() {
    return new Promise((resolve, reject) =>{
      setTimeout(() =>{
       console.log("data2");
       resolve("success");
      },4000)
    });
};


console.log("fetching data1...");
asyncFunc2().then((res) => {
    console.log("fetching data2...");
    asyncFunc2().then((res) => {});
}); */

//Async await

// function api(){
//     return new Promise ((resolve, reject) =>{
//      setTimeout(() => {
//         console.log("weather data");
//         resolve(200);
//      },2000);
//     });
// }

// async function getweatherData() {
//     await api();
//     await api();
// }

// function getData(dataId) {
//     return new Promise((resolve,reject) =>{
//     setTimeout( ()=> {
//      console.log("data", dataId);
//      resolve("success");
//     }, 2000);
// });
// } 

// async function getAllData() {
//     console.log("getting data 1...");
//     await getData(1);
//     console.log("getting data 2...");
//     await getData(2);
//     console.log("getting data 3...");
//     await getData(3);
//     console.log("getting data 4...");
//     await getData(4);
//     console.log("getting data 5...");
//     await getData(5);
// }


async function hello(){
      setTimeout(()=>{
        console.log("hello1");
      }, 5000);
       
  console.log('hello2');
}

hello();