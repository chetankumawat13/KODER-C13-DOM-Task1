let counter = document.querySelector(".count");
let btn1 = document.querySelector(".btn1");
let btn2 = document.querySelector(".btn2");

var count = 0;

btn1.addEventListener('click', () => {
   count++;
   counter.innerHTML = count; 
})

btn2.addEventListener('click',() => {
    if(count <= 0){
        count;
    }else{
        count--;
        counter.innerHTML = count; 
    }
    
})
