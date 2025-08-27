import * as readline from "readline-sync"
import { SistemaAbrigos } from "./SistemaAbrigos";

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

const sistema = new SistemaAbrigos();
let controlador:boolean = true;

while(controlador) {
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
            controlador = false
            break
        default:
            console.log("Essa opção não existe");
    }
}