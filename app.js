//I'm javascripting

function levelBClick(id) {
    const button = document.getElementById(id);
    const thumb = document.getElementById("level-thumb-img");
    if (button) {
        button.classList.toggle("active");
        thumb.classList.toggle("active");
    }
}

function drawJudgeLine() {
    const canvas = document.getElementById("main-canvas");
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillRect(0, 800, 1170, 32);
}

// function drawBlocks() {
//     const canvas = document.getElementById("main-canvas");
//     const ctx = canvas.getContext("2d");

//     ctx.fillStyle = "rbg(255, 255, 200)";
//     ctx.fillRect(100, 100, 100, 100);
// }

drawJudgeLine();
//drawBlocks();