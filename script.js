/* ===========================
   ELEMENTS
=========================== */

const dobScreen = document.getElementById("dobScreen");
const happyScreen = document.getElementById("happyScreen");
const wishScreen = document.getElementById("wishScreen");
const finalScreen = document.getElementById("finalScreen");

const verifyBtn = document.getElementById("verifyBtn");
const wishBtn = document.getElementById("wishBtn");
const blowBtn = document.getElementById("blowBtn");

const dobInput = document.getElementById("dob");
const wishInput = document.getElementById("wishInput");

const error = document.getElementById("error");
const candle = document.getElementById("candle");

const fireSound = document.getElementById("fireSound");
const bgMusic = document.getElementById("bgMusic");

/* ===========================
   DOB AUTO FORMAT
=========================== */

dobInput.addEventListener("input", function(){

let value = this.value.replace(/\D/g,"");

if(value.length > 2){
value = value.substring(0,2) + "/" + value.substring(2);
}

if(value.length > 5){
value = value.substring(0,5) + "/" + value.substring(5);
}

this.value = value.substring(0,10);

});

/* ===========================
   DOB VERIFY
=========================== */

verifyBtn.addEventListener("click",()=>{

const dob = dobInput.value.trim();

if(
dob === "30/06/2005" ||
dob === "30-06-2005"
){

error.innerHTML="";

dobScreen.classList.remove("active");

happyScreen.classList.add("active");

/* Fireworks start */
startFireworks();

/* Fireworks sound */

fireSound.currentTime=0;

fireSound.play().catch(()=>{});

/* Optional background music */

if(bgMusic){

bgMusic.volume=.3;

bgMusic.play().catch(()=>{});

}

/* Floating hearts */

setInterval(createHeart,700);

}
else{

error.innerHTML="❌ Wrong Date Of Birth";

}

});

/* ===========================
   WISH BUTTON
=========================== */

wishBtn.addEventListener("click",()=>{

happyScreen.classList.remove("active");

wishScreen.classList.add("active");

});

/* ===========================
   BLOW CANDLE
=========================== */

blowBtn.addEventListener("click",()=>{

if(wishInput.value.trim()===""){

alert("Please type your birthday wish ❤️");

return;

}

candle.innerHTML="💨";

setTimeout(()=>{

wishScreen.classList.remove("active");

finalScreen.classList.add("active");

},1800);

});

/* ===========================
   STARS
=========================== */

const stars=document.getElementById("stars");

for(let i=0;i<180;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*3+"s";

star.style.animationDuration=
2+Math.random()*4+"s";

stars.appendChild(star);

}

/* ===========================
   FLOATING HEARTS
=========================== */

function createHeart(){

const hearts=document.getElementById("hearts");

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-30px";

heart.style.animationDuration=
4+Math.random()*4+"s";

heart.style.fontSize=
20+Math.random()*20+"px";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

/* ===========================
   FIREWORKS (CANVAS)
=========================== */

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas(){

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

let particles=[];

class Particle{

constructor(x,y,color){

this.x=x;
this.y=y;

this.color=color;

this.radius=2+Math.random()*3;

this.speedX=(Math.random()-0.5)*8;

this.speedY=(Math.random()-0.5)*8;

this.alpha=1;

this.gravity=.05;

}

update(){

this.x+=this.speedX;

this.y+=this.speedY;

this.speedY+=this.gravity;

this.alpha-=0.015;

}

draw(){

ctx.save();

ctx.globalAlpha=this.alpha;

ctx.beginPath();

ctx.arc(
this.x,
this.y,
this.radius,
0,
Math.PI*2
);

ctx.fillStyle=this.color;

ctx.fill();

ctx.restore();

}

}

function createExplosion(x,y){

const colors=[

"#ff006e",
"#00f5ff",
"#ffee00",
"#00ff88",
"#ffffff",
"#ff8800",
"#ff00ff"

];

const color=
colors[
Math.floor(
Math.random()*colors.length
)
];

for(let i=0;i<80;i++){

particles.push(

new Particle(
x,
y,
color
)

);

}

}

function animateFireworks(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

for(let i=particles.length-1;i>=0;i--){

particles[i].update();

particles[i].draw();

if(particles[i].alpha<=0){

particles.splice(i,1);

}

}

requestAnimationFrame(
animateFireworks
);

}

animateFireworks();

function startFireworks(){

setInterval(()=>{

const x=
Math.random()*canvas.width;

const y=
Math.random()*
(canvas.height/2);

createExplosion(x,y);

},700);

}

/* ===========================
   ENTER KEY SUPPORT
=========================== */

dobInput.addEventListener(
"keydown",
function(e){

if(e.key==="Enter"){

verifyBtn.click();

}

});

wishInput.addEventListener(
"keydown",
function(e){

if(e.key==="Enter"){

blowBtn.click();

}

});

/* ===========================
   PREVENT RIGHT CLICK
=========================== */

document.addEventListener(
"contextmenu",
e=>e.preventDefault()
);

/* ===========================
   DISABLE TEXT SELECT
=========================== */

document.addEventListener(
"selectstart",
e=>e.preventDefault()
);

console.log("❤️ Happy Birthday Husain ❤️");