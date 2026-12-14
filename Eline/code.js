const root = document.documentElement;
const fileInput = document.getElementById("fileInput");
const canvas = document.getElementById("drawing");
const body = document.getElementById("body");
const gc = canvas.getContext("2d");
const nxtBtn = document.getElementById("nxt")
const clearBtn = document.getElementById("clear")
const wBtn = document.getElementById("widthInp")
var targetImageData, drawingImageData;
const picker = document.getElementById("colorPicker");
const dropMenu = document.getElementById("dropMenu");
const btnDrop = document.getElementById("dropBtn");
const settingMenu = document.getElementById("settings");
const tempCanvas = document.createElement("canvas");
const tempGc = tempCanvas.getContext("2d");
const baseColorInp = document.getElementById("cSet");
const rainbowCheckmark = document.getElementById("rSet");
const algoCheckmark = document.getElementById("aSet");
var w, h;
var rating = 0;

const imgWidth = 100;
var rep = 500;
let lineWidth = wBtn.value;

var mouseOnCanvas = false;
var mouseDown = false;
var mouseX = NaN;
var mouseY = NaN;
var lastX = NaN;
var lastY = NaN;
var drawing = false;
var color = picker.value;
let selectImg = dropMenu.textContent == "Select";
let rainbow = rainbowCheckmark.checked;
let alRun = algoCheckmark.checked;

var bgColor = 0;

//♥︎
let defaultImages = [
    "Heart.jpg",
    "Rose.png",
    "ElineVitus.jpeg",
    "Vitus2.jpg",
    "ElineVitus1.jpeg",
    "Vitus1.jpg",
    "ElineVitus3.jpeg",
    "Vitus3.jpg",
    "ElineVitus2.jpeg",
    "Vitus4.jpg",
]

var imgInd = 0;

nxtBtn.onclick = () => {
    imgInd = (imgInd + 1) % defaultImages.length
    img.src = defaultImages[imgInd];
}

clearBtn.onclick = () => {
    gc.fillStyle = color;
    gc.fillRect(0, 0, w, h);
}

dropMenu.onclick = () => {
    document.querySelector(".dropdown-content")
        .classList.toggle("show");
}

settingMenu.onclick = () => {
    document.querySelector(".settings-content")
        .classList.toggle("show");
}


btnDrop.onclick = () => {

    if (selectImg) {
        dropMenu.textContent = "Paste";
        btnDrop.textContent = "Select"
    } else {
        dropMenu.textContent = "Select";
        btnDrop.textContent = "Paste"
    }
    selectImg = !selectImg;
    document.querySelector(".dropdown-content")
        .classList.toggle("show");
};

wBtn.addEventListener("change", () => {
    let v = wBtn.value;
    v = Math.max(1, Math.min(10, v));
    lineWidth = v;
    wBtn.value = v;
})

baseColorInp.addEventListener("input", () => {
    setBaseColor(baseColorInp.value);
});

//window.alert("Draw something")


picker.addEventListener("input", () => {
    color = picker.value;
});

var img = new Image();
img.src = defaultImages[imgInd];
img.onload = async () => {
    if (selectImg) {


        canvas.width = imgWidth;
        canvas.height = imgWidth * img.height / img.width;

        tempCanvas.width = imgWidth;
        tempCanvas.height = imgWidth * img.height / img.width;

        gc.drawImage(img, 0, 0, canvas.width, canvas.height);
        targetImageData = gc.getImageData(0, 0, canvas.width, canvas.height);

        w = canvas.width;
        h = canvas.height;
        rep = 1_000_000 / w / h;
        console.log("rep set to " + rep)

        //toGrayScale(targetImageData);

        gc.beginPath();
        gc.rect(0, 0, w, h);
        gc.fillStyle = "white";
        gc.closePath();
        gc.fill();

        //gc.globalCompositeOperation = "multiply";
        adjustCanvasSize();

    } else {
        canvas.width = imgWidth;
        canvas.height = imgWidth * img.height / img.width;
        tempCanvas.width = imgWidth;
        tempCanvas.height = imgWidth * img.height / img.width;

        w = canvas.width;
        h = canvas.height;
        rep = 1_000_000 / w / h;
        console.log("rep set to " + rep)



        tempGc.drawImage(await createImageBitmap(targetImageData), 0, 0, w, h);
        targetImageData = tempGc.getImageData(0, 0, w, h);
        //targetImageData.data = toGrayScale(targetImageData);
        gc.drawImage(img, 0, 0, canvas.width, canvas.height);

        //canvas.width = preview.width;
        //canvas.height = preview.height;



        //gc.globalCompositeOperation = "multiply";
        adjustCanvasSize();
    }
    main();
};

function adjustCanvasSize() {
    canvas.style.width = "90%";
    canvas.style.height = "";
    if (canvas.getBoundingClientRect().height > window.innerHeight * 0.95) {
        let he = window.innerHeight * 0.8;  //hehe
        let wi = he * w / h;

        canvas.style.width = wi + "px";
        canvas.style.height = he + "px";
        console.log(canvas.getBoundingClientRect().height, window.innerHeight * 0.9)
    }
}

window.addEventListener("resize", adjustCanvasSize);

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

rainbowCheckmark.addEventListener("change", () => {
    rainbow = !rainbow;
    if (!rainbow) {
        setBaseColor("#ADD8E6");
    }
})

algoCheckmark.addEventListener("change", () => {
    alRun = !alRun;
})

function updatePointerPos(e) {
    const rect = canvas.getBoundingClientRect();

    mouseX = (e.clientX - rect.left) * canvas.width / rect.width;
    mouseY = (e.clientY - rect.top) * canvas.height / rect.height;
}

function setBaseColor(hexColor) {
    deciColor = parseInt(hexColor.slice(1), 16);

    let r = deciColor >> 16;
    let g = (deciColor >> 8) & 0xff;
    let b = deciColor & 0xff;

    root.style.setProperty("--baseColor", "rgb(" + r + "," + g + "," + b + ")");
    root.style.setProperty("--hoverColor", "rgb(" + Math.round(r * 0.9) + "," + Math.round(g * 0.9) + "," + Math.round(b * 0.9) + ")");
    root.style.setProperty("--secondaryBase", "rgb(" + Math.round(r * 0.95) + "," + Math.round(g * 0.95) + "," + Math.round(b * 0.95) + ")");
    root.style.setProperty("--secondaryHover", "rgb(" + Math.round(r * 0.8) + "," + Math.round(g * 0.8) + "," + Math.round(b * 0.8) + ")");
}

//AI
function hslToHex(h, s, l) {
    const lightness = l / 100;
    const a = (s / 100) * Math.min(lightness, 1 - lightness);
    const channel = n => {
        const k = (n + h / 30) % 12;
        const c = lightness - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(c * 255).toString(16).padStart(2, "0");
    };
    return `#${channel(0)}${channel(8)}${channel(4)}`;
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

    if (alRun) {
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

            }

        }
        gc.putImageData(drawingImageData, 0, 0)
    }
    bgColor = (bgColor + 0.3) % 360;
    if (rainbow) {
        //document.body.style.backgroundColor = "hsl(" + Math.round(bgColor) + ", 60%, 80%)";
        setBaseColor(hslToHex(Math.round(bgColor), 60, 80));
    }

    requestAnimationFrame(main);
}



