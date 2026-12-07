const fileInput = document.getElementById("fileInput");
const canvas = document.getElementById("drawing");
const preview = document.getElementById("preview");
const body = document.getElementById("body");
preview.id = "preview"
const gc = canvas.getContext("2d");
var targetImageData, drawingImageData;
const picker = document.getElementById("colorPicker");
var w, h;
var rating = 0;

const imgWidth = 200;
var rep = 500;
const lineWidth = 4;

var mouseOnCanvas = false;
var mouseDown = false;
var mouseX = NaN;
var mouseY = NaN;
var lastX = NaN;
var lastY = NaN;
var drawing = false;
var color = "black"


picker.addEventListener("input", () => {
    color = picker.value;
});

var img = new Image();
img.src = "BadApple.jpg"
img.onload = () => {

    const ctx = preview.getContext("2d");

    preview.width = imgWidth;
    preview.height = imgWidth * img.height / img.width;

    ctx.drawImage(img, 0, 0, preview.width, preview.height);


    canvas.width = preview.width;
    canvas.height = preview.height;

    w = preview.width;
    h = preview.height;
    rep = 1_000_000 / w / h;
    console.log("rep set to " + rep)
    let scale = Math.min(window.innerWidth / w, window.innerWidth / h);
    document.body.style.transform = "scale(" + scale + ")";
    document.body.style.transformOrigin = "top left";
    document.documentElement.style.setProperty("--ui-scale", 1 / scale);
    console.log(body.style.transform, scale)

    targetImageData = ctx.getImageData(0, 0, preview.width, preview.height);
    //toGrayScale(targetImageData);
    ctx.putImageData(targetImageData, 0, 0)

    gc.beginPath();
    gc.rect(0, 0, w, h);
    gc.fillStyle = "white";
    gc.closePath();
    gc.fill();

    //gc.globalCompositeOperation = "multiply";

    main();
};

fileInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
});


canvas.addEventListener("pointerenter", () => {
    mouseOnCanvas = true;
});

canvas.addEventListener("pointerleave", () => {
    mouseOnCanvas = false;
    mouseDown = false;
});

canvas.addEventListener("pointerdown", (e) => {
    mouseDown = true;
    updatePointerPos(e);
});

canvas.addEventListener("pointerup", () => {
    mouseDown = false;
});

canvas.addEventListener("pointermove", (e) => {
    updatePointerPos(e);
});

function updatePointerPos(e) {
    const rect = canvas.getBoundingClientRect();

    mouseX = (e.clientX - rect.left) * canvas.width / rect.width;
    mouseY = (e.clientY - rect.top) * canvas.height / rect.height;
}

function rate(img) {
    var score = 0;

    for (var i = 0; i < w * h; i++) {
        p = i * 4;

        dif = (img[p] + img[p + 1] + img[p + 2]) - (targetImageData.data[p] + targetImageData.data[p + 1] + targetImageData.data[p + 2]);
        score += Math.abs(dif);

    }

    return 1 / score;
}

function toGrayScale(img) {
    d = img.data;

    for (var i = 0; i < w * h; i++) {
        p = i * 4;

        gray = Math.round((d[p] + d[p + 1] + d[p + 2]) / 3);
        d[p] = gray;
        d[p + 1] = gray;
        d[p + 2] = gray;

    }

    img.data = d;
    return d;
}

function change(imgData, i1, i2) { //switch can't be used as a function name :(
    let t;
    t = imgData[i1];
    imgData[i1] = imgData[i2];
    imgData[i2] = t;

    t = imgData[i1 + 1];
    imgData[i1 + 1] = imgData[i2 + 1];
    imgData[i2 + 1] = t;

    t = imgData[i1 + 2];
    imgData[i1 + 2] = imgData[i2 + 2];
    imgData[i2 + 2] = t;


}

function main() {
    //console.log(mouseDown + " " + mouseOnCanvas)

    if (mouseDown && mouseOnCanvas) {
        if (!drawing) {
            lastX = mouseX;
            lastY = mouseY;
        }
        drawing = true;
        gc.strokeStyle = color;
        gc.lineWidth = lineWidth;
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
    rating = rate(drawingImageData.data);
    //console.log(drawingImageData)

    for (var n = 0; n < rep; n++) {

        x = Math.floor(Math.random() * w);
        y = Math.floor(Math.random() * h);

        i1 = (x + y * w) * 4;

        x = Math.floor(Math.random() * w);
        y = Math.floor(Math.random() * h);

        i2 = (x + y * w) * 4;

        const copy = new Uint8ClampedArray(drawingImageData.data);
        //change(drawingImageData.data, i1, i2)
        change(copy, i1, i2)


        //var after = rate(drawingImageData.data);
        var after = rate(copy);
        if (after > rating) {
            //console.log(after-rating)
            rating = after;
            drawingImageData.data.set(copy);
            //console.log(copy[i1],drawingImageData.data[i1])
            //console.log("y")
        } else {

            //change(drawingImageData.data, i1, i2)
            //console.log("n")
        }

        /*//console.log(drawingImageData.data)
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
        drawingImageData.data[i + 7] = targetImageData.data[i + 7];*/
        //console.log(x + " " + y + " " + drawingImageData.data[x][y] + " " + targetImageData.data[x][y])
    }
    gc.putImageData(drawingImageData, 0, 0)

    requestAnimationFrame(main);
}



