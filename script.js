console.log('hii');
// var name='amartya';//var is not used
let city='bengaluru';
const college='MSR';
console.log(city+college);

let age = 15;
if (age > 18) {
    console.log('adult');
} else {
    console.log('minor');
}
// F


function add(a,b){
    return a+b;
}
console.log(add(4,5))
const multiply = function(x,y){
    return x*y;
}
console.log(multiply(5,4));

const greet = () => {
    alert('this is arrow function');
};

greet()

//DOM - Document Object Model
// HTML-Document
//Elements in html - objects
 let count=0;

 function increase(){
    count++;
    document.getElementById('count').innerText= count;
 }
 function decrease(){
    count--;
    document.getElementById('count').innerText= count;
 }


 function changebg() {
    let r= Math.trunc(Math.random()* 255);
     let g= Math.trunc(Math.random()* 255);
      let b= Math.trunc(Math.random()* 255);
      const body_bg= document.querySelector('body');
      body_bg.style.cssText = `background-color: rgb(${r} ${g} ${b})`
      const h2_bg= document.querySelector('#rgb')
      h2_bg.innerHTML=`RGB: (${r} ${g} ${b})`;
 }

 function toggleMode() {
    document.body.classList.toggle("dark-mode");
}
function subscribe(){
    let btn = document.getElementById("subscribeBtn");

    if(btn.innerHTML === "Subscribe"){
        btn.innerHTML = "Subscribed";
        btn.classList.add("subscribed");
    }
    else{
        btn.innerHTML = "Subscribe";
        btn.classList.remove("subscribed");
    }
}