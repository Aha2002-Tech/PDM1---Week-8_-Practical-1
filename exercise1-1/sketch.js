let imdb_labelled;
let phrase = "";
let label = "";

function preload() {
    
    imdb_labelled = loadStrings("assets/imdb_labelled.txt");
}

function setup() {
    createCanvas(400, 400);
}

function draw() {
    background(0);

    textAlign(0,100);
    textSize(30);
    if (label === "1") {
        fill(0, 200, 0);
    } else if (label === "0") {
        fill(200, 0, 0);  
    } else {
        fill(255);
    }
    stroke(255);

    text(phrase, width / 2, height / 2, 350);
}
function keyPressed() {
    let line = random(imdb_labelled);
    let parts = split(line, "\t");
    phrase = parts[0];
    label = parts[1];
}
