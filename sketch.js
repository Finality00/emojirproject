function setup() {
  createCanvas(400, 400);
}

function draw() {
background(161,252,3,);  
  
  
  //face
  fill(255,230,80);
  stroke(160,120,30);
  ellipse(200,200,300,300)
  
  
  //eyse
  fill(128, 81, 10)
  ellipse(150,150,40,40);
  ellipse(250,150,40,40);
  fill(250)
  ellipse (145,145,8,8)
  ellipse(245,145,8,8)

  
  //mouth
  fill(255,200,180)
  stroke(0)
  arc(200, 220, 180, 150, 0, PI);
  
  
  //tongue
  fill(255,100,100)
  arc(200, 230, 85, 220, 0, PI);
  line(199,239,199,333)

}

function mousePressed (){
  console.log (mouseX,mouseY);
  
}