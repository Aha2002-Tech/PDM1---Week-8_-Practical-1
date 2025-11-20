let hamlet;

function preload() {
  hamlet = loadStrings("assets/hamlet.txt");
}

function setup() {
  createCanvas(600, 600);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(0);
  let words = getWords(hamlet);
  let hamletCount = countOccurrences(words, "Hamlet");
  let opheliaCount = countOccurrences(words, "Ophelia");
  let horatioCount = countOccurrences(words, "Horatio");
  let denmarkCount = countOccurrences(words, "Denmark");

  fill(255);
  textSize(hamletCount * 0.2);
  text("Hamlet", width / 2, height / 2 - 100);

  textSize(opheliaCount * 0.6);
  text("Ophelia", width / 2 - 150, height / 2 + 50);
  textSize(horatioCount * 0.4);
  text("Horatio", width / 2 + 150, height / 2 + 50);
  textSize(denmarkCount * 1);
  text("Denmark", width / 2, height / 2 + 150);

  noLoop();
}

function getWords(lines) {
  let allWords = [];
  for (let i = 0; i < lines.length; i++) {
    let wordsInLine = splitTokens(lines[i], " ,.!?;:-()[]{}\"'");
    for (let w = 0; w < wordsInLine.length; w++) {
      allWords.push(wordsInLine[w]);
    }
  }
  return allWords;
}

function countOccurrences(words, searchWord) {
  let count = 0;
  for (let i = 0; i < words.length; i++) {
    if (words[i].toLowerCase() === searchWord.toLowerCase()) {
      count++;
    }
  }
  return count;
}
