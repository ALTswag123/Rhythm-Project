//I'm javascripting

function levelBClick(id) {
    const button = document.getElementById(id);
    const thumb = document.getElementById("level-thumb-img");
    if (button) {
        button.classList.toggle("active");
        thumb.classList.toggle("active");
    }
}

var block;
var score = 0;
var visibleScore;

function gameStart() {
    // block = new component(272, 32, "white", 9, 0);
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
    this.update = function(){
        ctx = gameArea.context;
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        if (block.y >= 1000){
            block.y = -34;
        }
    }
}

// function createBlock(lane) {
//     block = document.createElement(component());
// }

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