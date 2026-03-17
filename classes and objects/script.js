/*const obj = {
    fullName : "amit",
    marks : 123,
    myfunction : function() {
        console.log( "marks = ", this.marks);
    },
}; */

/* const employee = {
    calTax() {
        console.log("tax rate is 10%");
    },
};

const karanArjun1 = {
    salary : 50000,
    calTax() {
        console.log("tax rate is 20%");
    }
};

const karanArjun2 = {
    salary : 50000,
};

const karanArjun3 = {
    salary : 50000,
};

const karanArjun4 = {
    salary : 50000,
};

karanArjun1.__proto__ = employee;
karanArjun2.__proto__ = employee;
karanArjun3.__proto__ = employee;
karanArjun4.__proto__ = employee;

*/

/* class ToyotaCar {
    constructor(){
        console.log("creating new object");
    }
    start(){
        console.log("start");
    }

    stop(){
        console.log("stop");
    }

    setBrand(brand) {
        this.newbrand = brand;
    }
}

let fortuner = new ToyotaCar();
//fortuner.setBrand("fortuer");
let lexus = new ToyotaCar();
//lexus.setBrand("lexus"); */

// class Person {
//     eat() {
//         console.log("eat")
//     }

//     sleep(){
//         console.log("sleep");
//     }
// }

// class Engineer extends Person {
//     work(){
//         console.log( "solve problems, build something");
//     }
// }

// let amit = new Engineer();


class Car {
    constructor(name, year){
        this.name = name;
        this.year = year;
    }

    
}
console.log( amit = new Car('Buggati', 2024));
const amit1 = new Car('Rolls roys', 2024);

console.log(amit);
console.log(amit1);