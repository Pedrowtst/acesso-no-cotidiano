const pagina = document.documentElement;
const botao = document.querySelector('#alternar-contraste');
const chave = 'acesso-no-cotidiano-contraste';

function aplicarContraste(ativado) {
  if (ativado) {
    pagina.dataset.contraste = 'alto';
  } else {
    delete pagina.dataset.contraste;
  }
  botao.setAttribute('aria-pressed', String(ativado));
}

try {
  aplicarContraste(localStorage.getItem(chave) === 'alto');
} catch {
  aplicarContraste(false);
}

botao.hidden = false;
botao.addEventListener('click', () => {
  const ativado = botao.getAttribute('aria-pressed') === 'false';
  aplicarContraste(ativado);

  try {
    localStorage.setItem(chave, ativado ? 'alto' : 'padrao');
  } catch {
    // O contraste ainda funciona na página atual quando o navegador bloqueia o armazenamento.
  }
});
