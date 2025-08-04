document.addEventListener('DOMContentLoaded', () => {
  const enlaceRegistro = document.querySelector('#enlace-registro');
  const enlaceVolver = document.querySelector('#enlace-volver');
  const registroForm = document.querySelector('#registro-form');
  const loginForm = document.querySelector('#login-form');

  // Mostrar formulario de registro
  if (enlaceRegistro && registroForm && loginForm) {
    enlaceRegistro.addEventListener('click', (e) => {
      e.preventDefault();
      loginForm.style.display = 'none';
      registroForm.style.display = 'block';
    });
  }

  // Volver al formulario de login
  if (enlaceVolver && registroForm && loginForm) {
    enlaceVolver.addEventListener('click', (e) => {
      e.preventDefault();
      registroForm.style.display = 'none';
      loginForm.style.display = 'block';
    });
  }
});
