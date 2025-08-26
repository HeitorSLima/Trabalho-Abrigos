"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.SistemaAbrigos = void 0;
const Abrigo_1 = require("./Abrigo");
const readline = __importStar(require("readline-sync"));
class SistemaAbrigos {
    constructor() {
        this.abrigos = [];
    }
    cadastrarAbrigo() {
        const nomeAbrigo = readline.question("Digite um nome de abrigo: ");
        const enderecoAbrigo = readline.question("Digite um endereço do abrigo: ");
        const cidadeAbrigo = readline.question("Digite a cidade do abrigo: ");
        const telefoneAbrigo = readline.question("Digite o telefone de contato do abrigo: ");
        const capacidadeAbrigo = Number(readline.question("Digite a capacidade de pessoas no abrigo: "));
        const vagasOcupadasAbrigo = Number(readline.question("Digite o número de vagas já ocupadas no abrigo: "));
        const abrigo = new Abrigo_1.Abrigo(nomeAbrigo, enderecoAbrigo, cidadeAbrigo, telefoneAbrigo, capacidadeAbrigo, vagasOcupadasAbrigo);
        this.abrigos.push(abrigo);
        console.log("\nAbrigo cadastrado!\n");
    }
    listarAbrigos() {
        console.log("\n--------------------");
        console.log("LISTAGEM DE ABRIGOS:");
        console.log("--------------------");
        if (this.abrigos.length === 0) {
            console.log("Nenhum abrigo cadastrado.\n");
            return;
        }
        this.abrigos.forEach((abrigo, index) => {
            console.log(`${index + 1}. ${abrigo.getNome()} - ${abrigo.getCidade()}`);
        });
        console.log("        NOME        |        ENDERECO        |   TELEFONE   | CAPACIDADE | VAGAS DISPONÍVEIS | CIDADE");
        console.log("---------------------------------------------------------------------------------------------------------------");
        this.abrigos.forEach(a => {
            console.log(`${a.getNome()} | ${a.getEndereco()} | ${a.getTelefone()} | ${a.getCapacidade()} | ${a.getVagasDisponiveis()} | ${a.getCidade()}`);
        });
        console.log("---------------------------------------------------------------------------------------------------------------\n");
    }
    procurarAbrigos() {
        const cidadeProcura = readline.question("Digite uma cidade: ");
        const encontrados = this.abrigos.filter(a => a.getCidade().toLowerCase() === cidadeProcura.toLowerCase());
        if (encontrados.length === 0) {
            console.log("Nenhum abrigo cadastrado.\n");
            return;
        }
        console.log("        NOME        |        ENDERECO        |   TELEFONE   | CAPACIDADE | VAGAS DISPONÍVEIS | CIDADE");
        console.log("---------------------------------------------------------------------------------------------------------------");
        encontrados.forEach(a => {
            console.log(`${a.getNome()} | ${a.getEndereco()} | ${a.getTelefone()} | ${a.getCapacidade()} | ${a.getVagasDisponiveis()} | ${a.getCidade()}`);
        });
        console.log("---------------------------------------------------------------------------------------------------------------\n");
    }
}
exports.SistemaAbrigos = SistemaAbrigos;
