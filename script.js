let text = "Welcome to my personal portfolio!";
let i = 0;
let speed = 100;

function typeWriter() {
  if (i < text.length) {
    document.title += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

window.onload = typeWriter;
