"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Local = void 0;
class Local {
    constructor(nome, endereco, cidade, telefone) {
        this.nome = nome;
        this.endereco = endereco;
        this.cidade = cidade;
        this.telefone = telefone;
    }
    //Métodos
    mostrarInfo() {
        return `Nome: ${this.nome} | Endereço: ${this.endereco} | Cidade: ${this.cidade} | Telefone: ${this.telefone}`;
    }
    //Getters e setters
    getNome() {
        return this.nome;
    }
    setNome(novoNome) {
        this.nome = novoNome;
        console.log(`Nome alterado para ${this.nome}`);
    }
    getEndereco() {
        return this.endereco;
    }
    setEndereco(novoEndereco) {
        this.endereco = novoEndereco;
        console.log(`Endereço alterado para ${this.endereco}`);
    }
    getCidade() {
        return this.cidade;
    }
    setCidade(novaCidade) {
        this.cidade = novaCidade;
        console.log(`Cidade alterada para ${this.cidade}`);
    }
    getTelefone() {
        return this.telefone;
    }
    setTelefone(novoTelefone) {
        this.telefone = novoTelefone;
        console.log(`Telefone alterado para ${this.telefone}`);
    }
}
exports.Local = Local;
