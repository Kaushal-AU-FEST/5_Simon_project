/*1)Key press to start the game
  2)Button flash + level 1
  3)Wait for user + user press the button
    3.1)Check if cliked button was align(To track button movement --Event Listener)
            then level-2
        else
            Stop the game
            reset
  4)Matching Sequence
*/
let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;

let btns=["yellow","red","purple","green"];
let h2=document.querySelector("h2");
//------------STEP-1)Key press to start the game
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game is started");
        started=true;
        levelUp();  
    }
});

//---------STEP-2_Button flash + level 1
function levelUp(){
    userSeq=[];
    level++;  
    h2.innerText=`Level :${level}`;

    let randIdx=Math.floor(Math.random()*3);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameFlash(randbtn);
}
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}


function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

//STEP-3_Wait for user + user press the button
function btnPress(){
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    console.log(userColor);

    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

function checkAns(idx){
    // console.log("Current Level: ",level);
    // let idx=level-1;
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML=`Game Over! Your Score Was <b>${level}</b> ,<br>Press any key to start. `;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}