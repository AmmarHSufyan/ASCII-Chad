let img;
let chars = "PLp0@8xTthH<>|(){}[]/$-+=~`';:,._ DXCBTl\\";
let cellWidth = 86;    // Width of each rectangle
let cellHeight = 80;   // Height of each rectangle (double the width)
let asciiSize = 80;    // Size of ASCII characters
let video;
let button;


 



function setup() {
  createCanvas(2000, 2000);
  video=createVideo('video.mp4');
  video.loop();
  video.hide();
  noStroke();
  textFont('monospace');
  textAlign(CENTER, CENTER);
  textStyle(BOLD);  // Make text bold
  //create me a button
  button = createButton('Play Video]');  // Create a button
  button.position(20, 40);  // Set position of button
  button.mousePressed(()=>{video.play()} );  // Call mousePressed() when button is pressed

  //add a text box to the canvas
  input = createInput();
  input.position(20, 70);
  input.size(200,200);
  input.value('Enter the text prompt');
 

  // input.changed(myInputEvent);/ 

}

function draw() {
  background(0);
  
  // Draw the original image stretched to canvas
  image(video, 0, 0, width, height);
  
  // Create mosaic effect
  for (let y = 0; y < height; y += cellHeight) {
    for (let x = 0; x < width; x += cellWidth) {
      // Get color for rectangle from current position
      let rectColor = get(x, y);
      
      // Get color for text from a slightly offset position
      let textColor = get(x + random(-50, 50), y + random(-50, 50));
      
      // Draw rectangle with slight transparency
      fill(red(rectColor), green(rectColor), blue(rectColor), 200);
      rect(x, y, cellWidth, cellHeight);
      
      // Draw random ASCII character
      fill(red(textColor), green(textColor), blue(textColor));
      textSize(asciiSize);
      let randomChar = chars[floor(random(chars.length))];
      text(randomChar, x + cellWidth/2, y + cellHeight/2);
    }
  }
}

 
 