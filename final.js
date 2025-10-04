let submit=document.querySelector(".btn")
let popup=document.querySelector(".popup")
let ok=document.querySelector(".ok")
submit.addEventListener("click",()=>{
    popup.classList.add("open-popup")
})

ok.addEventListener("click",()=>{
    popup.classList.remove("open-popup")
})