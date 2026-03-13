const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const startBtn = document.getElementById("startBtn");
const retryBtn = document.getElementById("retryBtn");
const statusText = document.getElementById("status");
const scoreText = document.getElementById("score");
const eatSound = document.getElementById("eatSound");

const grid = 20;

let snake;
let food;
let dx;
let dy;
let game;
let speed = 150;
let score = 0;
let running = false;

function initGame(){

snake = [
{x:200,y:200},
{x:180,y:200},
{x:160,y:200}
];

food = randomFood();

dx = grid;
dy = 0;

score = 0;
speed = 150;

scoreText.textContent = score;
statusText.textContent = "";

running = true;

clearInterval(game);
game = setInterval(gameLoop,speed);
}

function randomFood(){
return {
x:Math.floor(Math.random()*20)*grid,
y:Math.floor(Math.random()*20)*grid
};
}

document.addEventListener("keydown",changeDirection);

function changeDirection(e){

if(!running) return;

if(e.key==="ArrowUp" && dy===0){
dx=0; dy=-grid;
}
else if(e.key==="ArrowDown" && dy===0){
dx=0; dy=grid;
}
else if(e.key==="ArrowLeft" && dx===0){
dx=-grid; dy=0;
}
else if(e.key==="ArrowRight" && dx===0){
dx=grid; dy=0;
}
}

function gameLoop(){

ctx.clearRect(0,0,400,400);

let head = {x:snake[0].x+dx, y:snake[0].y+dy};

if(head.x<0 || head.x>=400 || head.y<0 || head.y>=400){
gameOver();
return;
}

for(let part of snake){
if(head.x===part.x && head.y===part.y){
gameOver();
return;
}
}

snake.unshift(head);

if(head.x===food.x && head.y===food.y){

score++;
scoreText.textContent = score;

eatSound.play();

food = randomFood();

speed -= 5;

clearInterval(game);
game = setInterval(gameLoop,speed);

}else{
snake.pop();
}

drawFood();
drawSnake();

}

function drawFood(){

ctx.fillStyle="red";
ctx.fillRect(food.x,food.y,grid,grid);

}

function drawSnake(){

snake.forEach((part,index)=>{

ctx.fillStyle="#0f380f";
ctx.fillRect(part.x,part.y,grid,grid);

if(index===0){

ctx.fillStyle="white";

ctx.fillRect(part.x+4,part.y+4,4,4);
ctx.fillRect(part.x+12,part.y+4,4,4);

}

});

}

function gameOver(){

running=false;

clearInterval(game);

statusText.textContent="Game Over";

retryBtn.style.display="inline-block";

}

startBtn.onclick=()=>{
startBtn.style.display="none";
retryBtn.style.display="none";
initGame();
}

retryBtn.onclick=()=>{
retryBtn.style.display="none";
initGame();
}