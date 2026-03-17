const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body')
var h1 = document.querySelector('h1')

buttons.forEach(function (button){
    button.addEventListener('click', function(e){
        console.log(e);
        console.log(e.target.id)
        if(e.target.id == 'dark'){
            body.style.backgroundColor = 'black';
            h1.style.color = 'white';
        }
        if(e.target.id == 'white'){
            body.style.backgroundColor = 'white';
            h1.style.color = 'black';
        }
    })
})