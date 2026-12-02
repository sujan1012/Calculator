
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");
const clearBtn = document.getElementById("clearBtn");

let startX, startY;
let isDrawing = false;
let snapshot;

// Mouse button pressed
canvas.addEventListener("mousedown", function(e) {

    isDrawing = true;

    startX = e.offsetX;
    startY = e.offsetY;

    // Save existing drawings
    snapshot = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

});

// Mouse movement
canvas.addEventListener("mousemove", function(e) {

    if (!isDrawing) return;

    let endX = e.offsetX;
    let endY = e.offsetY;

    // Restore previous canvas
    ctx.putImageData(snapshot, 0, 0);

    let shape = shapeSelect.value;

    ctx.beginPath();

    if (shape === "line") {

        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

    }

    else if (shape === "rectangle") {

        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );

    }

    else if (shape === "circle") {

        let radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();

    }

});

// Mouse button released
canvas.addEventListener("mouseup", function() {

    isDrawing = false;

});

// Clear canvas
clearBtn.addEventListener("click", function() {

    ctx.clearRect(
        0, 0, canvas.width, canvas.height
    );

});
