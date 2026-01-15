const API_URL = '/api';

async function performLogin() {
  const user = document.getElementById('username').value;
  const pwd = document.getElementById('password').value;
  const errorDisplay = document.getElementById('errorDisplay');

  if (!user || !pwd) {
    errorDisplay.textContent = 'Preencha usuário e senha.';
    return;
  }

  errorDisplay.textContent = 'Autenticando...';
  errorDisplay.style.color = '#fff';

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user, pwd })
    });

    const data = await response.json();

    if (response.ok) {
      errorDisplay.style.color = '#00ff88';
      errorDisplay.textContent = 'Sucesso! Entrando...';
      // Redireciona para o painel principal
      setTimeout(() => {
        window.location.href = '/index.html';
      }, 800);
    } else {
      errorDisplay.style.color = '#ff5555';
      errorDisplay.textContent = data.error || 'Erro no login.';
    }
  } catch (error) {
    console.error(error);
    errorDisplay.style.color = '#ff5555';
    errorDisplay.textContent = 'Erro ao conectar-se ao servidor.';
  }
}

// Permitir login pressionando Enter
document.getElementById('password').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    performLogin();
  }
});
