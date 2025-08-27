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
const readline = __importStar(require("readline-sync"));
const SistemaAbrigos_1 = require("./SistemaAbrigos");
/*
//Testes de funcionamento das classes e métodos
const meuLocal = new Local("Teste", "Rua da Discordância, 123", "São Leopoldo", "51 99999-9999")
const meuAbrigo = new Abrigo("Teste 2", "Rua dos Bobos, 0", "São Leopoldo", "51 98888-8888", 200, 180)

console.log(meuLocal.mostrarInfo())
console.log(meuAbrigo.mostrarInfo())

console.log(meuLocal.getNome())
console.log(meuAbrigo.getNome())
meuLocal.setNome("Teste 3")
meuAbrigo.setNome("Teste 4")

console.log(meuLocal.getEndereco())
console.log(meuAbrigo.getEndereco())
meuLocal.setEndereco("Rua Debug, 128")
meuAbrigo.setEndereco("Rua VS-Code, 64")

console.log(meuLocal.getCidade())
console.log(meuAbrigo.getCidade())
meuLocal.setCidade("Novo Hamburgo")
meuAbrigo.setCidade("Porto Alegre")

console.log(meuLocal.getTelefone())
console.log(meuAbrigo.getTelefone())
meuLocal.setTelefone("51 98765-4321")
meuAbrigo.setTelefone("51 90101-0011")

console.log(meuAbrigo.getVagasDisponiveis())
meuAbrigo.ocuparVaga(5)
console.log(meuAbrigo.getVagasDisponiveis())

console.log(meuAbrigo.getCapacidade())
meuAbrigo.setCapacidade(200)
*/
const sistema = new SistemaAbrigos_1.SistemaAbrigos();
let controlador = true;
while (controlador) {
    console.log("\n===== ABRIGOS TEMPORARIOS =====");
    console.log("1. Cadastrar abrigo");
    console.log("2. Listar abrigos");
    console.log("3. Procurar abrigo");
    console.log("4. Sair");
    const opcao = readline.questionInt("Escolha uma opcao: ");
    switch (opcao) {
        case 1:
            sistema.cadastrarAbrigo();
            break;
        case 2:
            sistema.listarAbrigos();
            break;
        case 3:
            sistema.procurarAbrigos();
            break;
        case 4:
            console.log("Aplicativo encerrado");
            controlador = false;
            break;
        default:
            console.log("Essa opção não existe");
    }
}
