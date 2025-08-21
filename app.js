const form = document.getElementById('form-atleta');
const resultado = document.getElementById('resultado');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const idade = Number(document.getElementById('idade').value);
    const peso = Number(document.getElementById('peso').value);
    const altura = Number(document.getElementById('altura').value);
    const notas = document.getElementById('notas').value
        .split(',')
        .map(n => parseFloat(n.trim()))
        .filter(n => !isNaN(n));

    if (!nome || !idade || !peso || !altura || notas.length === 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const atleta = new Atleta(nome, idade, peso, altura, notas);

    function formatarNumero(n) {
        return Number.isFinite(n) ? n.toFixed(8).replace('.', ',') : "NaN";
    }

    resultado.innerHTML = `
    <p><strong>Nome:</strong> ${atleta.obtemNomeAtleta()}</p>
    <p><strong>Idade:</strong> ${atleta.obtemIdadeAtleta()}</p>
    <p><strong>Peso:</strong> ${atleta.obtemPesoAtleta()}</p>
    <p><strong>Altura:</strong> ${atleta.altura}</p>
    <p><strong>Notas:</strong> ${atleta.obtemNotasAtleta().join(', ')}</p>
    <p><strong>Categoria:</strong> ${atleta.obtemCategoria()}</p>
    <p><strong>IMC:</strong> ${formatarNumero(atleta.obtemIMC())}</p>
    <p><strong>Média válida:</strong> ${formatarNumero(atleta.obtemMediaValida())}</p>
  `;
});
