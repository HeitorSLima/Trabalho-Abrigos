import { Abrigo } from "./Abrigo";
import * as readline from "readline-sync"

export class SistemaAbrigos {
    private abrigos: Abrigo[] = []

    constructor() {
    }

    cadastrarAbrigo(): void {
        const nomeAbrigo = readline.question("Digite um nome de abrigo: ")
        const enderecoAbrigo = readline.question("Digite um endereço do abrigo: ")
        const cidadeAbrigo = readline.question("Digite a cidade do abrigo: ")
        const telefoneAbrigo = readline.question("Digite o telefone de contato do abrigo: ")
        const capacidadeAbrigo = Number(readline.question("Digite a capacidade de pessoas no abrigo: "))
        const vagasOcupadasAbrigo = Number(readline.question("Digite o número de vagas já ocupadas no abrigo: "))

        const abrigo = new Abrigo(nomeAbrigo, enderecoAbrigo, cidadeAbrigo, telefoneAbrigo, capacidadeAbrigo, vagasOcupadasAbrigo);
        this.abrigos.push(abrigo);

        console.log("\nAbrigo cadastrado!\n");
    }

    listarAbrigos(): void {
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
            console.log(
                `${a.getNome()} | ${a.getEndereco()} | ${a.getTelefone()} | ${a.getCapacidade()} | ${a.getVagasDisponiveis()} | ${a.getCidade()}`
            );
        });
        console.log("---------------------------------------------------------------------------------------------------------------\n");
    }

    procurarAbrigos(): void{
        const cidadeProcura = readline.question("Digite uma cidade: ")
        const encontrados = this.abrigos.filter(a => a.getCidade().toLowerCase() === cidadeProcura.toLowerCase());

        if (encontrados.length === 0) {
            console.log("Nenhum abrigo cadastrado.\n");
            return;
        }

        console.log("        NOME        |        ENDERECO        |   TELEFONE   | CAPACIDADE | VAGAS DISPONÍVEIS | CIDADE");
        console.log("---------------------------------------------------------------------------------------------------------------");
        encontrados.forEach(a => {
            console.log(
                `${a.getNome()} | ${a.getEndereco()} | ${a.getTelefone()} | ${a.getCapacidade()} | ${a.getVagasDisponiveis()} | ${a.getCidade()}`
            );
        });
        console.log("---------------------------------------------------------------------------------------------------------------\n");
    }
}