/* =========================
TYPEWRITER
========================= */

const typingText =
"Loading Tonyyy's Premium Birthday Celebration...";

let typeIndex = 0;

function typeWriter(){

    if(typeIndex < typingText.length){

        document.getElementById("typing").innerHTML +=
        typingText.charAt(typeIndex);

        typeIndex++;

        setTimeout(typeWriter,50);

    }

}

typeWriter();

/* =========================
STARS
========================= */

const starCanvas =
document.getElementById("stars");

const starCtx =
starCanvas.getContext("2d");

function resizeCanvas(){

    starCanvas.width =
    window.innerWidth;

    starCanvas.height =
    window.innerHeight;

}

resizeCanvas();

window.addEventListener(
"resize",
resizeCanvas
);

const stars=[];

for(let i=0;i<250;i++){

    stars.push({

        x:Math.random()*window.innerWidth,

        y:Math.random()*window.innerHeight,

        r:Math.random()*2,

        a:Math.random()

    });

}

function animateStars(){

    starCtx.clearRect(
    0,
    0,
    starCanvas.width,
    starCanvas.height
    );

    stars.forEach(star=>{

        starCtx.beginPath();

        starCtx.fillStyle=
        `rgba(255,255,255,${
        0.5+Math.sin(
        Date.now()*0.002+
        star.x
        )*0.5
        })`;

        starCtx.arc(
        star.x,
        star.y,
        star.r,
        0,
        Math.PI*2
        );

        starCtx.fill();

    });

    requestAnimationFrame(
    animateStars
    );

}

animateStars();

/* =========================
SCENES
========================= */

const intro =
document.getElementById(
"intro"
);

const gameScene =
document.getElementById(
"gameScene"
);

const cardScene =
document.getElementById(
"cardScene"
);

const cakeScene =
document.getElementById(
"cakeScene"
);

const celebrationScene =
document.getElementById(
"celebrationScene"
);

function showScene(scene){

document
.querySelectorAll(".scene")
.forEach(sec=>{

sec.classList.remove(
"active"
);

});

scene.classList.add(
"active"
);

}

/* =========================
START BUTTON
========================= */

document
.getElementById(
"startBtn"
)
.onclick=()=>{

showScene(
gameScene
);

startGame();

};

/* =========================
SHINCHAN GAME
========================= */

const shinchan =
document.getElementById(
"shinchan"
);

const scoreText =
document.getElementById(
"score"
);

const progress =
document.getElementById(
"progress"
);

let score=0;

let moveTimer;

function moveShinchan(){

const x =
Math.random()*
(window.innerWidth-180);

const y =
Math.random()*
(window.innerHeight-180);

shinchan.style.left=
x+"px";

shinchan.style.top=
y+"px";

}

function startGame(){

moveShinchan();

moveTimer=
setInterval(
moveShinchan,
900
);

}

shinchan.onclick=()=>{

score++;

scoreText.innerHTML=
score;

progress.style.width=
(score*10)+"%";

moveShinchan();

if(score>=10){

clearInterval(
moveTimer
);

setTimeout(()=>{

showScene(
cardScene
);

},1000);

}

};

/* =========================
BIRTHDAY CARD
========================= */

document
.getElementById(
"showCakeBtn"
)
.onclick=()=>{

showScene(
cakeScene
);

startCountdown();

};

/* =========================
COUNTDOWN
========================= */

const countdown =
document.getElementById(
"countdown"
);

function startCountdown(){

countdown.style.display=
"block";

let count=5;

countdown.innerHTML=
count;

const timer=
setInterval(()=>{

count--;

countdown.innerHTML=
count;

if(count<=0){

clearInterval(
timer
);

countdown.innerHTML=
"🎉";

blowCandles();

}

},1000);

}

/* =========================
BLOW CANDLES
========================= */

function blowCandles(){

document
.querySelectorAll(
".flame"
)
.forEach(flame=>{

flame.style.opacity="0";

});

}

/* =========================
CUT CAKE
========================= */

document
.getElementById(
"cutCakeBtn"
)
.onclick=()=>{

launchCelebration();

};

/* =========================
FIREWORKS
========================= */

const fireCanvas =
document.getElementById(
"fireworks"
);

const fireCtx =
fireCanvas.getContext("2d");

fireCanvas.width=
window.innerWidth;

fireCanvas.height=
window.innerHeight;

let particles=[];

function createFirework(){

const x=
Math.random()*
fireCanvas.width;

const y=
Math.random()*
fireCanvas.height/2;

for(let i=0;i<80;i++){

particles.push({

x,
y,

vx:
(Math.random()-0.5)*8,

vy:
(Math.random()-0.5)*8,

life:100

});

}

}

function animateFireworks(){

fireCtx.clearRect(
0,
0,
fireCanvas.width,
fireCanvas.height
);

particles.forEach((p,index)=>{

p.x+=p.vx;
p.y+=p.vy;

p.life--;

fireCtx.beginPath();

fireCtx.fillStyle=
`rgba(255,215,0,${
p.life/100
})`;

fireCtx.arc(
p.x,
p.y,
3,
0,
Math.PI*2
);

fireCtx.fill();

if(p.life<=0){

particles.splice(
index,
1
);

}

});

requestAnimationFrame(
animateFireworks
);

}

animateFireworks();

/* =========================
CELEBRATION
========================= */

function launchCelebration(){

showScene(
celebrationScene
);

setInterval(()=>{

createFirework();

},500);

}