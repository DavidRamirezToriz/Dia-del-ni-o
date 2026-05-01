let clicks = 0;

const colors = ['#F4617F', '#3BBFBF', '#7B5EA7', '#F07D3A', '#F9C846', '#2da86e'];

const mensajes = {
  5:  'Vas muy bien!',
  10: 'Que energia!',
  20: 'Imparable!',
  30: 'Eres un campeon!',
  50: 'Nivel dios!'
};

function mostrarJuego() {
  const sec = document.getElementById('juego');
  sec.style.display = 'block';
  sec.scrollIntoView({ behavior: 'smooth' });
}

function reventar() {
  clicks++;
  document.getElementById('contador').textContent = clicks;
  document.getElementById('balloon-body').style.background = colors[clicks % colors.length];
  const msg = document.getElementById('msg-juego');
  if (mensajes[clicks]) msg.textContent = mensajes[clicks];
}

function resetJuego() {
  clicks = 0;
  document.getElementById('contador').textContent = '0';
  document.getElementById('balloon-body').style.background = 'var(--pink)';
  document.getElementById('msg-juego').textContent = '';
}

// Smooth scroll para los links del navbar
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});