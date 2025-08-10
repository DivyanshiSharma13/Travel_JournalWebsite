document.addEventListener("DOMContentLoaded", () => {
  const images = [
    'images/beach.jpeg',
    'images/mountains.jpg',
    'images/desert.jpg',
    'images/flower.jpg',
    'images/lights.jpeg'
  ];

  let current = 0;
  const slideshow = document.getElementById('slideshow');

  setInterval(() => {
    current = (current + 1) % images.length;
    slideshow.src = images[current];
  }, 3000);
});
