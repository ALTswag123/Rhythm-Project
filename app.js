//I'm javascripting

function levelBClick(id) {
    const button = document.getElementById(id);
    const thumb = document.getElementById("level-thumb-img");
    if (button) {
        button.classList.toggle("active");
        thumb.classList.toggle("active");
    }
}

var diffLvl = 4;
var diffInc;

function diffClick() {
    const button = document.getElementById('diffText');
    if (button) {
        diffLvl--;

        if (diffLvl < 1) {
            diffLvl = 4;
        }
        if(diffLvl == 4){
            button.innerHTML = "Difficulty: Easy";
        } 
        else if(diffLvl == 3){
            button.innerHTML = "Difficulty: Medium";
        }
        else if(diffLvl == 2){
            button.innerHTML = "Difficulty: Hard";
        }
        else if(diffLvl == 1){
            button.innerHTML = "Difficulty: Bananas";
        }

        diffInc = diffLvl*200;
    }
}

//main blocks
var block;
var block2;
var block3;
var block4;
var jLine;

var score = 0;
var miss = 0;
var visibleScore;
var visibleMiss;
var visibleDebug;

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
    // visibleMiss = new missDisplay(1000, 106, "white");
    visibleDebug = new debugDisplay(1000, 106, "green");
    jLine = new drawJudgeLine("red");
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
    this.fallSpeed = toTopSet();
    this.update = function(){
        ctx = gameArea.context;
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        this.y += this.fallSpeed;
        if (this.y >= 1000){
            this.y = -34;
            this.fallSpeed = toTopSet();
        }
    }
}

function drawJudgeLine(color) {
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.fillRect(0, 792, 1168, 32);
        ctx.fillStyle = this.color;
    }
}

function hitCheck(y) {
    this.y = y;
    this.inArea;
    if (this.y >= 760&&this.y <= 824){
        this.inArea = true;
    } else {
        this.inArea = false;
    }
    return this.inArea;
}

function missCheck(y) {
    this.y = y;
    this.outArea;
    if (this.y < 760||this.y>824){
        this.outArea = true;
    } else {
        this.outArea = false;
    }
    return this.outArea;
}

function setBack() {
    this.distance = Math.floor(Math.random() * 1500) * -1;
    return this.distance;
}

function toTopSet() {
    this.outcome = Math.floor(Math.random() * 3);
    this.difficulty = Math.floor(score/diffInc);

    if(this.outcome == 0){
        this.outcome += 1;
    }
    
    this.final = this.outcome + this.difficulty;
    return this.final;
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

// function missDisplay(x, y, color) {
//     this.x = x;
//     this.y = y;
//     this.color = color;
//     this.update = function(){
//         ctx = gameArea.context;
//         ctx.font = "50px Arial";
//         ctx.strokeStyle = color;
//         ctx.strokeText(miss, this.x, this.y);
//     }
// }

function debugDisplay(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.font = "50px Arial";
        ctx.strokeStyle = color;
        ctx.strokeText(toTopSet(), this.x, this.y);
    }
}

document.addEventListener("keypress", (e = Event) => {
    const keyName = e.key;
    if (keyName == 'd' && hitCheck(block.y)) {
        score += 25;
        block.y = setBack();
        block.fallSpeed = toTopSet();
    }
    if (keyName == 'f' && hitCheck(block2.y)) {
        score += 25;
        block2.y = setBack();
        block2.fallSpeed = toTopSet();
    }
    if (keyName == 'j' && hitCheck(block3.y)) {
        score += 25;
        block3.y = setBack();
        block3.fallSpeed = toTopSet();
    }
    if (keyName == 'k' && hitCheck(block4.y)) {
        score += 25;
        block4.y = setBack();
        block4.fallSpeed = toTopSet();
    }
    //miss
    if (keyName == 'd' && missCheck(block.y)) {
        block.y = setBack();
        block.fallSpeed = toTopSet();
    }
    if (keyName == 'f' && missCheck(block2.y)) {
        block2.y = setBack();
        block2.fallSpeed = toTopSet();
    }
    if (keyName == 'j' && missCheck(block3.y)) {
        block3.y = setBack();
        block3.fallSpeed = toTopSet();
    }
    if (keyName == 'k' && missCheck(block4.y)) {
        block4.y = setBack();
        block4.fallSpeed = toTopSet();
    }
})

function updateGameArea() {
    gameArea.clear();
    block.update();
    block2.update();
    block3.update();
    block4.update();
    visibleScore.update();
    // visibleMiss.update();
    visibleDebug.update();
    jLine.update();
}

gameStart();