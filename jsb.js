var timer = 60;
var score = 0;
var HitRn = 0;




function IncreaseScore(){
    score += 10;
    document.querySelector("#score").textContent = score;
}

function Makebubble(){
var clutter = " ";

for( var i = 1; i <= 119; i++){
    var rn=Math.floor(Math.random()*10)
    clutter  += `<div class="bubble">${rn}</div>`;
}

document.querySelector("#pbot").innerHTML = clutter;
}

function RunTime(){
  var timerint = setInterval(function(){
    if(timer > 0){
        timer--;
    }else{
        clearInterval(timerint);
        document.querySelector("#pbot"). innerHTML = `<h1> GAME OVER </h1>`;
    }
    document.querySelector("#timer").textContent = timer;
   }, 1000);
}

function GetHitNew(){
    HitRn = Math.floor(Math.random()*10);
    document.querySelector("#hitvalue").textContent = HitRn;
}

document.querySelector("#pbot").addEventListener("click", function(e){
    var clickedNumber =Number(e.target.textContent)
    if(clickedNumber === HitRn){
        IncreaseScore();
        Makebubble();
        GetHitNew();
    }
})

GetHitNew();
RunTime();
Makebubble();