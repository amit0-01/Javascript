// const button = document.getElementById('button');
// const text = document.querySelector('.text');
// const input = document.getElementById('input');
// const text = document.getElementByClassName('.text');
// button.addEventListener( 'click', function(){
//     text.innerHTML = 'text changed';
//     setTimeout(function(){
//         alert('text changed ');
//     },1000)

// }

// button.addEventListener( 'mouseover', function(){
//     text.innerHTML = 'text changed';
//     setTimeout(function(){
//         alert('mouseover works ');
//     },1000)

// }

// button.addEventListener( 'mouseout', function(){
//     text.innerHTML = 'text changed';
//     setTimeout(function(){
//         alert('mouseout works ');
//     },1000)

// }

// input.addEventListener( 'keydown', function(e){
//     console.log(e);
//     text.innerHTML = `The input element is ${e.key}`;
//     setTimeout(function(){
//         alert('keydown works ');
//     },1000)

// }

// );

const form = document.getElementById('Form');
const message = document.getElementById('login message');

form.addEventListener('submit', function(e){
   console.log(e);
   e.preventDefault();

   const username = document.getElementById('username').value;
   const password = document.getElementById('password').value;

   if(username == 'user' && password == 'password'){
    message.innerHTML = 'Login succesfull';
   } else{
    message.innerHTML = 'Inavlid username or password';
   }
})

window.addEventListener('load', function(e) {

    console.log(e);
    alert('page reloaded succesfully');
})