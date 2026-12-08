/*=====================================================
    Simon ❤️ Nabina
    Happy 5th Anniversary
    script.js - Part 1
=====================================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loadingScreen").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loadingScreen").style.display = "none";

        },1000);

    },3000);

});

const intro = document.getElementById("intro");
const music = document.getElementById("bgMusic");
const cupid = document.getElementById("cupid");
const heart = document.getElementById("heartArrow");
const wish = document.getElementById("wishSection");

let started = false;

intro.addEventListener("click",function(){

    if(started) return;

    started = true;

    music.play();

    startCupid();

});

function startCupid(){

    cupid.style.display="block";

    cupid.style.left="-300px";

    let pos=-300;

    let fly=setInterval(()=>{

        pos+=4;

        cupid.style.left=pos+"px";

        if(pos>=120){

            clearInterval(fly);

            shootHeart();

        }

    },15);

}

function shootHeart(){

    heart.style.display="block";

    heart.style.left="200px";
    heart.style.top="180px";

    let x=200;

    let y=180;

    let move=setInterval(()=>{

        x+=8;
        y-=1;

        heart.style.left=x+"px";
        heart.style.top=y+"px";

        createSparkle(x,y);

        if(x>window.innerWidth/2){

            clearInterval(move);

            explodeHeart();

        }

    },16);

}

function explodeHeart(){

    heart.style.display="none";

    for(let i=0;i<150;i++){

        createHeart();

    }

    setTimeout(()=>{

        wish.scrollIntoView({

            behavior:"smooth"

        });

    },1200);

}

function createHeart(){

    const h=document.createElement("div");

    h.innerHTML="❤️";

    h.className="floatingHeart";

    h.style.left=Math.random()*window.innerWidth+"px";

    h.style.top=Math.random()*window.innerHeight+"px";

    h.style.fontSize=(15+Math.random()*40)+"px";

    document.body.appendChild(h);

    let duration=3000+Math.random()*3000;

    setTimeout(()=>{

        h.remove();

    },duration);

}

function createSparkle(x,y){

    const s=document.createElement("div");

    s.className="spark";

    s.style.left=x+"px";

    s.style.top=y+"px";

    document.body.appendChild(s);

    setTimeout(()=>{

        s.remove();

    },500);

}

/*==========================
Typewriter
===========================*/

const message=document.getElementById("typewriter");

const fullText=message.innerText;

message.innerText="";

let index=0;

function typeLetter(){

    if(index<fullText.length){

        message.innerHTML+=fullText.charAt(index);

        index++;

        setTimeout(typeLetter,35);

    }

}

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            typeLetter();

            observer.disconnect();

        }

    });

});

observer.observe(message);

/*==========================
Relationship Timer
===========================*/

const timer=document.getElementById("timeTogether");

function updateTimer(){

    const startDate=new Date("December 10, 2021 00:00:00");

    const now=new Date();

    const diff=now-startDate;

    const days=Math.floor(diff/(1000*60*60*24));

    const years=Math.floor(days/365);

    const hours=Math.floor(diff/(1000*60*60));

    const minutes=Math.floor(diff/(1000*60));

    timer.innerHTML=

    `
    <h2>${years} Years</h2>

    <h3>${days} Days</h3>

    <h3>${hours} Hours</h3>

    <h3>${minutes} Minutes</h3>
    `;

}

updateTimer();

setInterval(updateTimer,60000);