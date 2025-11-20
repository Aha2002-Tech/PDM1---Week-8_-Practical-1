
let hamlet;

function preload() {
hamlet= loadStrings("assets/hamlet.txt.");}
function setup(){
createCanvas(500,500);

}
function draw (){
background(0)
let string =("hamlet");
let words = splitTokens(string);
print(words);
textAlign(CENTER, CENTER);
  textSize(12);
for (let i = 0; i < words.length; i += 1) {

    let y = (i + 1) * 20;
    text(words[i], 50, y);
}


}
function countOccurrences(){





}