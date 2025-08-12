const intro = document.getElementById('intro');
const main = document.getElementById('mainContent');
const sound = document.getElementById('startSound');
const btn = document.getElementById('enterBtn');
const warningScreen = document.getElementById('warningScreen');

// Quitar advertencia y mostrar intro
document.getElementById('warningBtn').addEventListener('click', () => {
  warningScreen.classList.add('hidden');
  setTimeout(() => {
    warningScreen.style.display = 'none';
    intro.style.display = 'flex';
  }, 800);
});

// Pasar de intro al contenido principal
btn.addEventListener('click', () => {
  sound.play();
  intro.classList.add('hidden');
  setTimeout(() => {
    intro.style.display = 'none';
    main.style.display = 'block';
    document.body.classList.remove('lock-scroll');
    document.body.style.overflow = 'auto';
  }, 800);
});
