let UserScore = 0;
let Compscore = 0;

const choices = document.querySelectorAll(".choice");
const msgpara = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score")
const compScorepara = document.querySelector("#comp-score")


const genCompuChoice = () =>{
    const options = ["rock" , "pepar", "scissors"]; //rock // pepar  //scissors
    const RanIdx = Math.floor((Math.random()*3));
    return options[RanIdx];
}


const playGame = (userchoice) =>{
    console.log("user choice =" , userchoice)
    //genrate computer choice
    const compChoice = genCompuChoice();
    console.log("comp choice =" , compChoice)
    
    if( userchoice === compChoice){
        //  Drwa game
        drawgame();
        msgpara.innerText =" Game was Draw! Play Again"
    }else{
        let  userWin = true;
        if(userchoice === "rock"){
            //scissors , pepar
            userWin = compChoice ==="pepar" ? false :true;

        }else if(userchoice === "pepar"){
            //rock //scissors
          userwin =  compChoice ==="scissors" ? false:true;
        }else{
            // rock , pepar
          userWin =  compChoice ==="rock" ? false :true;

        }
        ShowWinner(userWin ,userchoice ,compChoice);
        
    }
    
}

const drawgame = () => {
    console.log(" game was draw..");
    msgpara.style.backgroundColor ="#081b31";
}

const ShowWinner = (userwin ,userchoice ,compChoice) =>{
    if(userwin){
         UserScore ++;
         userScorepara.innerText = UserScore;
         console.log(" You Win")
         msgpara.innerText =`You Win! your ${userchoice} beats ${compChoice}`;
         msgpara.style.backgroundColor="green";
    }
    else{
        Compscore ++;
        compScorepara.innerText =Compscore;
        console.log(" You Lose")
         msgpara.innerText = `You Lose! ${compChoice } beats  your ${userchoice}`;
         msgpara.style.backgroundColor="red";
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", (e) => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice)
    });
});