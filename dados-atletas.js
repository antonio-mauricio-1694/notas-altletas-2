/**
 * Projeto: Dados dos Atletas
 * Autor: Isluc
 * Descrição: Classe Atleta com cálculo de Categoria, IMC e Média Válida,
 * além de um exemplo de uso que imprime a saída nos moldes do enunciado.
 */

class Atleta {
    /**
     * @param {string} nome
     * @param {number} idade
     * @param {number} peso
     * @param {number} altura - em metros (ex.: 1.70)
     * @param {number[]} notas - array de notas numéricas
     */
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = Array.isArray(notas) ? [...notas] : [];
    }

    // ---------------- Métodos de Cálculo ----------------

    /** Calcula a categoria do atleta conforme a idade */
    calculaCategoria() {
        const i = this.idade;
        if (i >= 9 && i <= 11) return "Infantil";
        if (i >= 12 && i <= 13) return "Juvenil";
        if (i >= 14 && i <= 15) return "Intermediário";
        if (i >= 16 && i <= 30) return "Adulto";
        return "Sem categoria";
    }

    /** Calcula o IMC = peso / (altura^2) */
    calculaIMC() {
        if (!this.altura || this.altura <= 0) return NaN;
        return this.peso / (this.altura * this.altura);
    }

    /**
     * Calcula a média válida:
     * - Ordena as notas
     * - Remove a menor e a maior
     * - Faz a média do restante
     * Se houver menos de 3 notas, faz a média simples
     */
    calculaMediaValida() {
        const n = this.notas.filter((x) => Number.isFinite(x));
        if (n.length === 0) return NaN;
        if (n.length < 3) return n.reduce((a, b) => a + b, 0) / n.length;

        const ordenadas = [...n].sort((a, b) => a - b);
        ordenadas.shift();
        ordenadas.pop();
        return ordenadas.reduce((a, b) => a + b, 0) / ordenadas.length;
    }

    // ---------------- "Getters" solicitados ----------------

    obtemNomeAtleta() { return this.nome; }
    obtemIdadeAtleta() { return this.idade; }
    obtemPesoAtleta() { return this.peso; }
    obtemNotasAtleta() { return [...this.notas]; }
    obtemCategoria() { return this.calculaCategoria(); }
    obtemIMC() { return this.calculaIMC(); }
    obtemMediaValida() { return this.calculaMediaValida(); }
}

// ---------------- Exemplo de uso ----------------

const atleta = new Atleta(
    "Cesar Abascal",
    30,
    80,
    1.70,
    [10, 9.34, 8.42, 10, 7.88]
);

// Formata média e IMC com 8 casas e vírgula decimal
function formatarNumero(n) {
    if (!Number.isFinite(n)) return "NaN";
    return n.toFixed(8).replace(".", ",");
}

// Exibe no console
console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Altura: ${atleta.altura}`);
console.log(`Notas: ${atleta.obtemNotasAtleta().join(",")}`);
console.log(`Categoria: ${atleta.obtemCategoria()}`);
console.log(`IMC: ${formatarNumero(atleta.obtemIMC())}`);
console.log(`Média válida: ${formatarNumero(atleta.obtemMediaValida())}`);
