const myBox = document.getElementById('myBox');




document.addEventListener('keydown',event=>{
    myBox.textContent ="😁";
    myBox.style.background="tomato";
});
document.addEventListener('keyup',event=>{
    myBox.textContent ="😒";
    myBox.style.background="ligthblue";
});