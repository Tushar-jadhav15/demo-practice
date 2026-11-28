let boxes = document.querySelectorAll(".box ")
let Resetbtn = document.querySelector("#reset")
let newGamebtn = document.querySelector("#newbtn")
let msgcontainer =document.querySelector(".msg-container")
let msg = document.querySelector("#msg")

let turn_O = true; //playerX and playerY

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]    
]


const ResetGame = ()=>{
    turn_O = true;
    enableboxes();
    msgcontainer.classList.add("hide")
}

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if(turn_O){
            box.innerText ="O";
            turn_O =false;
        }else{
            box.innerText="X";
            turn_O=true;
        }
        box.disabled=true;
        checkWinner();
    })
})

const disableboxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }

}
const enableboxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText =" ";
    }

}


const show_Winner =(winner)=>{
    msg.innerText =`Congratulations, Winner is  ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}
const checkWinner  = ()=>{
    for(pattern of winpatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val !=""  && pos2val !="" && pos3val !=""){
            if(pos1val === pos2val && pos2val === pos3val){
                show_Winner(pos1val);
            }
        }
    }

}

newGamebtn.addEventListener("click",ResetGame)
Resetbtn.addEventListener("click", ResetGame)