const myheading=document.querySelector('h1');
const myimage=document.querySelector('img');
const myButton=document.querySelector('button');

myimage.addEventListener('click',()=>{
    const mySrc=myimage.getAttribute("src");

    if(mySrc==='images/images.jpeg'){
        myimage.setAttribute("src","images/jcb.jpeg");
    }
    else {
        myimage.setAttribute("src","images/images.jpeg");
    }
});


function setUsername(){
const myName=prompt('Please enter your name.');
if(!myName){
    myheading.textContent='Hello World! Guest';
    return;
}
localStorage.setItem('name',myName);
myheading.textContent=`Hello World!, ${myName}`;
}



const storedName = localStorage.getItem('name');
if (storedName) {
  myheading.textContent = `Hello World!, ${storedName}`;
} else {
  setUsername();
}


myButton.addEventListener('click',()=>{
    setUsername();
});





