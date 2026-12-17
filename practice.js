
let Guessinput = document.querySelector("#guessInput")
let submitbtn = document.querySelector("#submitBtn")
let msg = document.querySelector("#message")
let attempt = document.querySelector("#attempts")
let Resetbtn = document.querySelector("#restartBtn")

// console.log(inpt,submitbtn,msg,attempt,Resetbtn)
let RandomNumber =Math.floor(Math.random()*100 + 1)
console.log(RandomNumber)
let count = 0;
let gameOver = false;

function INput(){
if(Guessinput.value === "  "){
    msg.innerText = "Pleae Enter A Number";
    return;
}
}
submitbtn.addEventListener("click",()=>{
    let guess =Number(Guessinput.value)
    console.log(guess)

    if(gameOver){
        return;
    }
  

    if(Guessinput.value === ""){
        msg.innerText = "Please Enter A Number"
        return;
    }

    if( guess < 1 || guess > 100){
        msg.innerText = " Please Enter A number Between  to 1-100";
        return;
    }

    count++;
    attempt.innerText = count;

    if( guess > RandomNumber){
        // console.log("TOO HIGH..!")
        msg.innerText ="TOO HIGH..!";
    }
    else if( guess < RandomNumber){
        // console.log("TOO LOW..")
        msg.innerText ="TOO LOW..!";
    }else if(guess ===  RandomNumber){
        // console.log("congratulation  ! your correct..!")
        msg.innerText ="CONGRATULATION..! YOUR CORRECT..!";
    }

    else{
        msg.innerText = "Congratulations! You Won!";
        gameOver = true;
    }
})



Resetbtn.addEventListener("click",(e)=>{
    console.log("restart your game")
    Guessinput.value = "";
    count =0;
    gameOver = false;
    attempt.innerText = 0;
    msg.innerText = "GOOD LUCK ..!"
})

