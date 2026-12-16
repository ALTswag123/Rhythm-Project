//I'm javascripting

function levelBClick(id, imgId, playId) {
    const button = document.getElementById(id);
    const thumb = document.getElementById(imgId);
    const playBtn = document.getElementById(playId);
    if (button) {
        button.classList.toggle("active");
        thumb.classList.toggle("active");
        playBtn.classList.toggle("active");
    }
}

// let yoinkRating = localStorage.getItem("Rating");
// let ratingText = document.getElementById('rating-header');
// if (yoinkRating == "S"||yoinkRating == "A"||yoinkRating == "B"||yoinkRating == "C"||yoinkRating == "D"||yoinkRating == "F"||yoinkRating == "L") {
//     ratingText.innerHTML = "Rating: " + yoinkRating;
// }


// sessionStorage.setItem("diffSave", 4);
// let raw_diffLvl = sessionStorage.getItem("diffSave");
let diffLvl = 4;
let pre_maxSpeedInc = 2;

sessionStorage.setItem("diffSave", diffLvl);
sessionStorage.setItem("maxspeedSave", pre_maxSpeedInc);

function diffClick() {
    const button = document.getElementById('diffText');
    if (button) {
        diffLvl--;

        if (diffLvl < 1) {
            diffLvl = 4;
        }
        if(diffLvl == 4){
            button.innerHTML = "Difficulty: Easy";
            pre_maxSpeedInc = 2;
        } 
        else if(diffLvl == 3){
            button.innerHTML = "Difficulty: Medium";
            pre_maxSpeedInc = 3;
        }
        else if(diffLvl == 2){
            button.innerHTML = "Difficulty: Hard";
            pre_maxSpeedInc = 5;
        }
        else if(diffLvl == 1){
            button.innerHTML = "Difficulty: Bananas";
            pre_maxSpeedInc = 6;
        }
        else {
            button.innerHTML = "Error";
        }

        sessionStorage.setItem("diffSave", diffLvl);
        sessionStorage.setItem("maxspeedSave", pre_maxSpeedInc);
    }
}

let finalDiffLvl = parseInt(sessionStorage.getItem("diffSave"));
let maxSpeedInc = parseInt(sessionStorage.getItem("maxspeedSave"));

//main blocks
let block;
let block2;
let block3;
let block4;

let jLine;
let diffInc = finalDiffLvl*200;
let score = 0;
let miss = 0;
let visibleScore;
let visibleMiss;
let visibleDebug;
let visibleTime;
let visibleEndText;
let time = 100;
let rating = "N";

// var blockContainer = [
//     block,
//     block2,
//     block3,
//     block4
// ];

function gameStart() {
    jLine = new drawJudgeLine("yellow");
    block = new component(272, 32, "white", 9, 0);
    block2 = new component(272, 32, "white", 302, 0);
    block3 = new component(272, 32, "white", 594, 0);
    block4 = new component(272, 32, "white", 886, 0);
    //clock = new timer();
    visibleScore = new scoreDisplay(1000, 56, "white");
    visibleMiss = new missDisplay(8, 56, "red");
    visibleTime = new timeDisplay(1000, 106, "lightblue");
    // visibleDebug = new debugDisplay(1000, 156, "green");
    visibleEndText = new finishDisplay(100, 500, "pink");
    gameArea.start();
}

let gameArea = {
    canvas : document.getElementById("main-canvas"),
    start : function(){
        this.canvas.width = 1168;
        this.canvas.height = 1000;
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        this.interval = setInterval(updateGameArea, 2);
        setInterval(getTime, 1000);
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
            miss += 1;
            this.y = setBack();
            this.fallSpeed = toTopSet();
        }
    }
}

function drawJudgeLine(color) {
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.fillStyle = this.color;
        ctx.fillRect(0, 792, 1168, 24);
    }
}

function hitCheck(y) {
    this.y = y;
    this.accuracy;
    if (this.y >= 760&&this.y <= 824){
        this.accuracy = 25;
    } else if(this.y >= 750&&this.y <= 834) {
        this.accuracy = 20;
    } else if(this.y >= 728&&this.y <= 856){
        this.accuracy = 13
    } else if(this.y >= 708&&this.y <= 876){
        this.accuracy = 6
    } else {
        this.accuracy = 0;
        miss += 1;
    }
    return this.accuracy;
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

    if(this.difficulty > maxSpeedInc){
        this.difficulty = maxSpeedInc;
    }
    
    this.final = this.outcome + this.difficulty;
    return this.final;
}

function instructionAlert(){
    window.alert("There's a bug when you select both levels at the same time, so please unselect your current level before selecting a different level. Controls are d-f-j-k, space key is middle for level2 but not level1. Also Please do level one first 0~0");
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

function getTime() {
    if (time > -1) {
        time--;
    }
}

function missDisplay(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.font = "50px Arial";
        ctx.strokeStyle = color;
        ctx.strokeText(miss, this.x, this.y);
    }
}

function debugDisplay(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.font = "50px Arial";
        ctx.strokeStyle = color;
        ctx.strokeText(maxSpeedInc, this.x, this.y);
    }
}

function timeDisplay(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.font = "50px Arial";
        ctx.strokeStyle = color;
        ctx.strokeText(time, this.x, this.y);
    }
}

function calcRating(num1, num2) {
    this.points = num1;
    this.oops = num2;
    this.multOops = this.oops * 5;
    this.rateScore = this.points - this.multOops;
    this.grade;

    if (this.rateScore >= 3500) {
        this.grade = "S";
    } else if (this.rateScore >= 3000) {
        this.grade = "A";
    } else if (this.rateScore >= 2500) {
        this.grade = "B";
    } else if (this.rateScore >= 2000) {
        this.grade = "C";
    } else if (this.rateScore >= 1500) {
        this.grade = "D";
    } else if (this.rateScore >= 1000) {
        this.grade = "F";
    } else {
        this.grade = "L";
    }

    return this.grade;
}

function finishDisplay(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.update = function(){
        ctx = gameArea.context;
        ctx.font = "104px Arial solid";
        ctx.strokeStyle = color;
        ctx.strokeText("Time's Up! Score: " + rating, this.x, this.y);
    }
}

document.addEventListener("keypress", (e = Event) => {
    const keyName = e.key;
    if (keyName == 'd') {
        score += hitCheck(block.y);
        block.y = setBack();
        block.fallSpeed = toTopSet();
    }
    if (keyName == 'f') {
        score += hitCheck(block2.y);
        block2.y = setBack();
        block2.fallSpeed = toTopSet();
    }
    if (keyName == 'j') {
        score += hitCheck(block3.y);
        block3.y = setBack();
        block3.fallSpeed = toTopSet();
    }
    if (keyName == 'k') {
        score += hitCheck(block4.y);
        block4.y = setBack();
        block4.fallSpeed = toTopSet();
    }
})

let textdisplayed = false;

function updateGameArea() {
    if (time > -1) {
        gameArea.clear();
        jLine.update();
        block.update();
        block2.update();
        block3.update();
        block4.update();
        //clock.update();
        visibleScore.update();
        visibleMiss.update();
        visibleTime.update();
        // visibleDebug.update();
    } else {
        rating = calcRating(score, miss);
        visibleEndText.update();

        if (textdisplayed == false) {
            window.alert("There's no back button yet so just press the previous page button. Also your rating won't save yet 3:");
            textdisplayed = true;
        }
    }
}

gameStart();