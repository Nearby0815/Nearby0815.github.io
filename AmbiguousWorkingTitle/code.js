const fileInput = document.getElementById("fileInput");
const canvas = document.getElementById("drawing");
const preview = document.getElementById("preview");
preview.id = "preview"
const gc = canvas.getContext("2d");
var targetImageData, drawingImageData;
var w, h;


var mouseOnCanvas = false;
var mouseDown = false;
var mouseX = NaN;
var mouseY = NaN;
var lastX = NaN;
var lastY = NaN;
var drawing = false;

const img = new Image();
img.src = "Trump.jpg"
img.onload = () => {

    const ctx = preview.getContext("2d");

    preview.width = 100;
    preview.height = 100 * img.height / img.width;

    ctx.drawImage(img, 0, 0, preview.width, preview.height);


    canvas.width = preview.width;
    canvas.height = preview.height;

    w = preview.width;
    h = preview.height;

    targetImageData = ctx.getImageData(0, 0, preview.width, preview.height);


    main();
};



canvas.onmouseenter = () => {
    mouseOnCanvas = true;
};

canvas.onmouseleave = () => {
    mouseOnCanvas = false;
};

canvas.onmousedown = () => {
    mouseDown = true;
};

canvas.onmouseup = () => {
    mouseDown = false;
};

canvas.onmousemove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
}

function main() {
    //console.log(mouseDown + " " + mouseOnCanvas)

    if (mouseDown && mouseOnCanvas) {
        if (!drawing) {
            lastX = mouseX;
            lastY = mouseY;
        }
        drawing = true;
        gc.strokeStyle = "black"
        gc.lineWidth = 2;
        //console.log(mouseX + " " + mouseY)
        gc.beginPath();
        gc.moveTo(lastX, lastY);
        gc.lineTo(mouseX, mouseY);
        gc.stroke();
        lastX = mouseX;
        lastY = mouseY;
    } else {
        drawing = false;
    }

    //fun stuff
    drawingImageData = gc.getImageData(0, 0, w, h);
    //console.log(drawingImageData)

    for (var i = 0; i < 10; i++) {
        //console.log(drawingImageData.data)
        x = Math.floor(Math.random() * w)
        y = Math.floor(Math.random() * h)
        i = (x + y * w) * 4;
        drawingImageData.data[i] = targetImageData.data[i];
        drawingImageData.data[i + 1] = targetImageData.data[i + 1];
        drawingImageData.data[i + 2] = targetImageData.data[i + 2];
        drawingImageData.data[i + 3] = targetImageData.data[i + 3];
        drawingImageData.data[i + 4] = targetImageData.data[i + 4];
        drawingImageData.data[i + 5] = targetImageData.data[i + 5];
        drawingImageData.data[i + 6] = targetImageData.data[i + 6];
        drawingImageData.data[i + 7] = targetImageData.data[i + 7];
        //console.log(x + " " + y + " " + drawingImageData.data[x][y] + " " + targetImageData.data[x][y])
    }

    gc.putImageData(drawingImageData, 0, 0)

    requestAnimationFrame(main);
}



