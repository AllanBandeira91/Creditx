// Popup de boas-vindas
window.addEventListener('load', () => {
  const popup = document.getElementById('welcomePopup');
  if(popup){
    popup.style.display = 'block';
    document.getElementById('closePopup').addEventListener('click', () => {
      popup.style.display = 'none';
    });
  }

  // Destacar botão ativo no footer baseado na página atual
  const footerButtons = document.querySelectorAll('.app-footer button, .footer-link button');
  footerButtons.forEach(btn => btn.classList.remove('active'));

  const currentPage = window.location.pathname.split("/").pop();
  if(currentPage === "eu.html"){
      document.querySelector('.footer-link button').classList.add('active');
  } else {
      document.querySelector('.app-footer button:first-child').classList.add('active'); // Início por padrão
  }
});

// CARROSSEL DE PROMOÇÕES
const track = document.querySelector('.carousel-track');
const items = Array.from(track.children);
const indicators = document.querySelectorAll('.carousel-indicators div');

let index = 0;
let isDragging = false;
let startPos = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID;

// Atualiza indicador ativo
function setActiveIndicator(i) {
  indicators.forEach(ind => ind.classList.remove('active'));
  indicators[i].classList.add('active');
}

// Automatic slide
function autoSlide() {
  index = (index + 1) % items.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  setActiveIndicator(index);
}
let slideInterval = setInterval(autoSlide, 4000); // troca a cada 4s

// Drag manual
track.addEventListener('mousedown', dragStart);
track.addEventListener('touchstart', dragStart);
track.addEventListener('mouseup', dragEnd);
track.addEventListener('mouseleave', dragEnd);
track.addEventListener('touchend', dragEnd);
track.addEventListener('mousemove', dragAction);
track.addEventListener('touchmove', dragAction);

function dragStart(e) {
  clearInterval(slideInterval); // pausa automático
  isDragging = true;
  startPos = getPositionX(e);
  track.style.transition = 'none';
}

function dragEnd() {
  if(!isDragging) return;
  isDragging = false;
  const movedBy = currentTranslate - prevTranslate;
  if(movedBy < -50 && index < items.length - 1) index++;
  if(movedBy > 50 && index > 0) index--;
  setPositionByIndex();
  slideInterval = setInterval(autoSlide, 4000);
}

function dragAction(e) {
  if(!isDragging) return;
  const currentPosition = getPositionX(e);
  currentTranslate = prevTranslate + currentPosition - startPos;
  track.style.transform = `translateX(${currentTranslate}px)`;
}

function getPositionX(e) {
  return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
}

function setPositionByIndex() {
  currentTranslate = -index * track.offsetWidth;
  prevTranslate = currentTranslate;
  track.style.transition = 'transform 0.5s ease-in-out';
  track.style.transform = `translateX(${currentTranslate}px)`;
  setActiveIndicator(index);
}

// Indicadores clicáveis
indicators.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    index = i;
    setPositionByIndex();
  });
});