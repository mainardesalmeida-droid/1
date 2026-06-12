// Seleciona elementos
const btn = document.getElementById('btnInspire');
const message = document.getElementById('message');

// Evento de clique
btn.addEventListener('click', (e) => {
  e.preventDefault();
  message.textContent = "Obrigado pelo interesse! Juntos podemos cultivar um futuro sustentável 🌱";
  message.style.opacity = 1;

  setTimeout(() => {
    message.style.opacity = 0;
  }, 5000);
});
