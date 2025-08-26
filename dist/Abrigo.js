"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Abrigo = void 0;
const Local_1 = require("./Local");
class Abrigo extends Local_1.Local {
    constructor(nome, endereco, cidade, telefone, capacidade, vagasOcupadas) {
        super(nome, endereco, cidade, telefone);
        this.capacidade = capacidade;
        this.vagasOcupadas = vagasOcupadas;
    }
    //Métodos
    mostrarInfo() {
        return `Nome: ${this.nome} | Endereço: ${this.endereco} | Cidade: ${this.cidade} | Telefone: ${this.telefone} | Capacidade: ${this.capacidade} | Vagas ocupadas: ${this.vagasOcupadas}`;
    }
    ocuparVaga(qtd) {
        if (this.vagasOcupadas + qtd <= this.capacidade) {
            this.vagasOcupadas += qtd;
            console.log(`O número de vagas ocupadas foi atualizada para ${this.vagasOcupadas}`);
        }
        else {
            console.log("Abrigo lotado");
        }
    }
    getVagasDisponiveis() {
        return this.capacidade - this.vagasOcupadas;
    }
    getVagasOcupadas() {
        return this.vagasOcupadas;
    }
    setVagasOcupadas(valor) {
        this.vagasOcupadas = valor;
        console.log(`Valor definido para ${this.vagasOcupadas}`);
    }
    getCapacidade() {
        return this.capacidade;
    }
    setCapacidade(valor) {
        this.capacidade = valor;
        console.log(`Valor definido para ${this.capacidade}`);
    }
}
exports.Abrigo = Abrigo;
