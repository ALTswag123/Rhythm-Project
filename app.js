//I'm javascripting

function levelBClick(id) {
    const button = document.getElementById(id);
    const thumb = document.getElementById("level-thumb-img");
    if (button) {
        button.classList.toggle("active");
        thumb.classList.toggle("active");
    }
}

//main blocks
var block;
var block2;
var block3;
var block4;

var score = 0;
var visibleScore;

// var blockContainer = [
//     block,
//     block2,
//     block3,
//     block4
// ];

function gameStart() {
    block = new component(272, 32, "white", 9, 0);
    block2 = new component(272, 32, "white", 302, 0);
    block3 = new component(272, 32, "white", 594, 0);
    block4 = new component(272, 32, "white", 886, 0);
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
        this.interval = setInterval(updateGameArea, 2);
    },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

function component(width, height, color, x, y) {
    this.width = width;
    this.height = height;
    this.x = x;
    this.y = y;
    this.fallSpeed;
    this.update = function(){
        ctx = gameArea.context;
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        this.y += this.fallSpeed;
        if (this.y >= 1000){
            this.y = -34;
        }
    }
}

function drawJudgeLine() {

}

function toTopSet() {
    return Math.floor(Math.random() * 3);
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
    // block.y += 1;
    // block2.y += 1;
    // block3.y += 1;
    // block4.y += 1;
    block.update();
    block2.update();
    block3.update();
    block4.update();
    visibleScore.update();
}

gameStart();