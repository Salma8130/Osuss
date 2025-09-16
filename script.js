const track = document.querySelector('.news-track');
let trackWidth = track.offsetWidth;
let sliderWidth = document.querySelector('.news-slider').offsetWidth;
let posX = sliderWidth;

function animateNews() {
  posX -= 2; // سرعة الحركة
  if (posX < -trackWidth) {
    posX = sliderWidth; // يرجع لليمين بعد انتهاء المسافة
  }
  track.style.left = posX + 'px';
  requestAnimationFrame(animateNews);
}

animateNews();

