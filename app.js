let gameSeq=[];
let userSeq=[];

let btns=["red","orange","purple","green"]; 
let started= false;
let level=0;

let score=document.querySelector(".score");
let icons=document.querySelectorAll(".icon");
let h2=document.querySelector("h2");
let highscore=document.querySelector(".highscore");
let body=document.querySelector("body");

let highScore=0;

function levelUp(){
    userSeq=[];
    level++;
    score.innerHTML=`<b>LEVEL ${level}</b>`;

    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    flashBtn(randBtn);
};

function flashBtn(btn){
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 100);
};

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 150);
};    

function btnPress(){
    let btn=this;
    
    userFlash(btn);
    userSeq.push(btn.id);
    console.log(userSeq);
 
    checkAns(userSeq.length-1);
    
};

function checkAns(Idx){
    console.log(`current level ${level}`);
    

    if(userSeq[Idx]===gameSeq[Idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,600);
        }
    }else{
        score.innerHTML=`<b>SCORE ${level}</b>`;
        h2.innerHTML='GAME OVER!<i class="fa-solid fa-heart-crack"></i><br> Press any key to start';
        body.classList.add("gameOverScreen");

        setTimeout(function(){
            body.classList.remove("gameOverScreen");
        },150);
        if(level>highScore){
            highScore=level;
            highscore.innerHTML=`<i class="fa-solid fa-star"></i> HIGHSCORE: ${highScore}`;
        }
        reset();
    }
}; 

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
};

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        h2.innerText="";
        levelUp();
    }
});



for(icon of icons){
    icon.addEventListener("click",btnPress);
    
};

