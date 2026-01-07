const body = document.querySelector("body");
const nightmode = document.querySelector(".nightmode")
const btnmodal = document.querySelector(".btnmodal")
const modal = document.querySelector(".modal")
const exit=document.querySelector(".exit")
nightmode.addEventListener("click" ,()=>{
    body.classList.toggle("active")
})  
btnmodal.addEventListener("click" ,()=>{
    modal.classList.add("active");
})
exit.addEventListener("click",()=>{
    modal.classList.remove("active")
})