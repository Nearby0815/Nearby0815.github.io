const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const canvas = document.getElementById("canvas");
const gc = canvas.getContext("2d");

var mouseOnCanvas = false;
var mouseDown = false;
var mouseX = NaN;
var mouseY = NaN;
var lastX = NaN;
var lastY = NaN;
var drawing = false;

const img = new Image();
img.src = "Trump.jpg"
preview.src = "Trump.jpg";
canvas.width = img.width;
canvas.height = img.height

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

//AI
fileInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
        preview.src = e.target.result;
    };

    reader.readAsDataURL(file);


    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;

        gc.drawImage(img, 0, 0);
    };

});

function main() {
    //console.log(mouseDown + " " + mouseOnCanvas)

    if (mouseDown && mouseOnCanvas) {
        if (!drawing) {
            lastX = mouseX;
            lastY = mouseY;
        }
        drawing = true;
        gc.strokeStyle = "black"
        gc.lineWidth = 9;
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
    requestAnimationFrame(main);
}


main();
