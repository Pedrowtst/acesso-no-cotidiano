const situacoes = Array.from(document.querySelectorAll('.situacao'));
const andamento = document.querySelector('#andamento');
const resultadoFinal = document.querySelector('#resultado-final');
const totalAcertos = document.querySelector('#total-acertos');
const refazer = document.querySelector('#refazer');
let atual = 0;
let acertos = 0;

function mostrarSituacao(indice) {
  atual = indice;
  andamento.textContent = `Situação ${indice + 1} de ${situacoes.length}`;
  situacoes.forEach((situacao, posicao) => {
    situacao.hidden = posicao !== indice;
  });
}

function concluir() {
  situacoes[atual].hidden = true;
  andamento.hidden = true;
  resultadoFinal.hidden = false;
  totalAcertos.textContent = `Você acertou ${acertos} de ${situacoes.length} situações.`;
  resultadoFinal.querySelector('h2').focus();
}

situacoes.forEach((situacao, indice) => {
  const formulario = situacao.querySelector('form');
  const retorno = situacao.querySelector('.retorno');
  const solucao = situacao.querySelector('.solucao');
  const avancar = situacao.querySelector('.avancar');

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const escolha = new FormData(formulario).get('resposta');
    if (!escolha || formulario.hidden) return;

    const acertou = escolha === 'correta';
    if (acertou) acertos += 1;
    retorno.textContent = acertou ? 'Resposta correta' : 'Entenda a melhor opção';
    formulario.hidden = true;
    solucao.open = true;
    solucao.hidden = false;
    avancar.hidden = false;
    retorno.hidden = false;
    retorno.focus();
  });

  avancar.addEventListener('click', () => {
    if (indice + 1 === situacoes.length) {
      concluir();
    } else {
      mostrarSituacao(indice + 1);
      situacoes[atual].querySelector('h2').focus();
    }
  });
});

function iniciar() {
  acertos = 0;
  resultadoFinal.hidden = true;
  andamento.hidden = false;

  situacoes.forEach((situacao) => {
    const formulario = situacao.querySelector('form');
    const solucao = situacao.querySelector('.solucao');
    formulario.reset();
    formulario.hidden = false;
    solucao.open = false;
    solucao.hidden = true;
    situacao.querySelector('.retorno').hidden = true;
    situacao.querySelector('.avancar').hidden = true;
  });

  mostrarSituacao(0);
}

refazer.addEventListener('click', () => {
  iniciar();
  situacoes[0].querySelector('h2').focus();
});

iniciar();
