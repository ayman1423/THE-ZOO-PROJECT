const track = document.querySelector('.carousel-track');
let images = Array.from(track.children);
const imgWidth = 300; // largeur d'une image
let index = 0;

// cloner toutes les images pour l'effet infini
images.forEach(img => {
  const clone = img.cloneNode(true);
  track.appendChild(clone);
});
images = Array.from(track.children);

function slide() {
  index++;
  track.style.transition = 'transform 0.5s ease-in-out';
  track.style.transform = `translateX(-${imgWidth * index}px)`;

  // reset pour effet circulaire
  if (index >= images.length / 2) { // seulement les images originales
    setTimeout(() => {
      track.style.transition = 'none';
      index = 0;
      track.style.transform = `translateX(0px)`;
    }, 500); // attendre fin transition
  }
}

// toutes les 4 secondes
setInterval(slide, 4000);
