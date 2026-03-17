const arr = [1, 2, 3, 4, 5]

for(const num of arr){
    // console.log(num);
}

const greetings  = 'hello world'
for(const char of greetings){
    // console.log(char);
}

// MAPS

const map = new Map()
map.set('IN', "india")
map.set('USA', "United States of America")
map.set('Fr', "Francd")
map.set('IN', "India")

for(const [key,value] of map){
    // console.log(key, ":" , value);
}

for(const key in map){
    console.log(key);
}

const myObject = {
    js: 'javascript',
    cpp: "C++",
    rb: 'ruby',
    swift: "swift by apple"
}

for(const key in myObject){
    // console.log(myObject[key]);
}

const programming = ['js', 'rb', 'py']

programming.forEach(function(values){
// console.log(values);
})

const myNums = [1,2,3,4,5,5,6,7]

// const newNums = myNums.filter( function(num){
//    return num > 4
// })

const newNums = myNums.map( (num) => {num+10})


console.log(newNums);