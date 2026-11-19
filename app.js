//I'm javascripting

function levelBClick(id) {
    const button = document.getElementById(id);
    const thumb = document.getElementById("level-thumb-img");
    if (button) {
        button.classList.toggle("active");
        thumb.classList.toggle("active");
    }
}

const laneCount = 4;
const keyCodes = ["d", "f", "j", "k"];
const bW = 272;
const bH = 32;
const fallSpeed = 3; //time it takes(ms) for block to fall one pixel

let blocks = [];
let score = 0;
let visibleScore;

function gameStart() {
    block = new component(272, 32, "white", 9, 0);
    visibleScore = new scoreDisplay(1000, 56, "white");
    gameArea.start();
}

var gameArea = {
    canvas : document.getElementById("main-canvas"),
    start : function(){
        this.canvas.width = 1168;
        this.canvas.height = 1000;
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        this.interval = setInterval(updateGameArea, fallSpeed);
    },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

function component(lane) {
    this.lane = lane;
    this.width = bW;
    this.height = bH;
    this.x = lane * (gameArea.canvas.width / laneCount) + (gameArea.canvas.width / laneCount - this.width) / 2;
    this.y = -this.height;
    this.update = function(){
        const ctx = gameArea.context;
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        if (block.y >= 1000){
            block.y = -34;
        }
    }
}

function createBlock() {
    const newThing = new component(Math.random(Math.floor * 4) + 1);
}

function scoreDisplay(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.font = "50px Arial";
        ctx.strokeStyle = color;
        ctx.strokeText(score, this.x, this.y);
    }
}

document.addEventListener("keypress", (e = Event) => {
    const keyName = e.key;
    if (keyName == 'd') {
        score += 25;
    }
})

function updateGameArea() {
    gameArea.clear();
    block.y += 1;
    block.update();
    visibleScore.update();
}

gameStart();