let a = document.querySelector('#btn1')
let b = document.querySelector('#btn2')
let c = document.querySelector('#counter')

let count = 0;

a.addEventListener('click', () =>{
    count++;
    c.innerText = count;
})

b.addEventListener('click', () =>{
    count--;
    c.innerText = count;
})