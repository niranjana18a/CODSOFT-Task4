const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.lineWidth = 20;
ctx.lineCap = "round";
let drawing = false;

// Reset drawing path when starting a new stroke
canvas.addEventListener("mousedown", (e) => {
    drawing = true;
    ctx.beginPath();  
    ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("mouseup", () => drawing = false);

canvas.addEventListener("mousemove", (e) => {
    if (!drawing) return;
    ctx.strokeStyle = "white";
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
});

// Button: clear canvas
function clearCanvas() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();   // <-- reset path so strokes do NOT continue
    document.getElementById("result").innerText = ""; 
}

// Predict function
async function predict() {
    const image = canvas.toDataURL("image/png");

    const response = await fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: image })
    });

    const result = await response.json();
    document.getElementById("result").innerText = "📌 Prediction: " + result.prediction;
}
