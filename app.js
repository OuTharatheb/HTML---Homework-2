// GET ALL ELEMENTS WITH ELEMENT SELECTOR
const car = document.getElementById("car");
const leftbtn  = document.getElementById("left-btn")
const rightbtn  = document.getElementById("right-btn")
const lightbtn  = document.getElementById("light-btn")
const upbtn  = document.getElementById("up-btn")
const downbtn  = document.getElementById("down-btn")
const headlight = document.getElementById("headlight")
let distance = 20 ;
// LOGIC FOR CAR MOVE LEFT
leftbtn.addEventListener("click" ,()=>{
    distance -=90;
    car.style.transform = `translateX(${distance}px)`;
})
// LOGIC FOR CAR MOVE RIGHT
rightbtn.addEventListener("click" ,()=>{
    distance +=90;
    car.style.transform = `translateX(${distance}px)`;
})
// LOGIC FOR CAR MOVE up
upbtn.addEventListener("click" ,()=>{
    distance +=30;
    car.style.transform = `translateY(${distance}px)`;
})
// LOGIC FOR CAR MOVE DOWN
downbtn.addEventListener("click" ,()=>{
    distance -=30;
    car.style.transform = `translateY(${distance}px)`;
})
// LOGIC FOR HEADLIGHT TOGGLING
let islighton=false;
lightbtn.addEventListener("click", () => {
    if (islighton){
        headlight.style.display = "none"
        islighton = false;
    }else{
        headlight.style.display = "block"
        islighton = true;
    }

})