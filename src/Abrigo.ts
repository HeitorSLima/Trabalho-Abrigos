import { Local } from "./Local";

export class Abrigo extends Local{
    protected capacidade:number //Capacidade máxima do abrigo
    protected vagasOcupadas:number //Número de vagas já ocupadas

    constructor(nome:string, endereco:string, cidade:string, telefone:string, capacidade:number, vagasOcupadas:number){
        super(nome, endereco, cidade, telefone)
        this.capacidade = capacidade
        this.vagasOcupadas = vagasOcupadas
    }

    //Métodos
    mostrarInfo():string{ //Sobrescreve o método da classe "Local", e retorna os valores inseridos para os atributos em ambas as classes
        return `Nome: ${this.nome} | Endereço: ${this.endereco} | Cidade: ${this.cidade} | Telefone: ${this.telefone} | Capacidade: ${this.capacidade} | Vagas ocupadas: ${this.vagasOcupadas}`
    }
    
    ocuparVaga(qtd: number): void {
        if(this.vagasOcupadas + qtd <= this.capacidade){
            this.vagasOcupadas += qtd
            console.log(`O número de vagas ocupadas foi atualizada para ${this.vagasOcupadas}`)
        } else {
            console.log("Abrigo lotado")
        }
    }

    getVagasDisponiveis(): number {
        return this.capacidade - this.vagasOcupadas
    }

    getVagasOcupadas():number {
        return this.vagasOcupadas;
    }
    setVagasOcupadas(valor:number):void{
        this.vagasOcupadas = valor
        console.log(`Valor definido para ${this.vagasOcupadas}`)
    }

    getCapacidade():number {
        return this.capacidade;
    }
    setCapacidade(valor:number):void{
        this.capacidade = valor
        console.log(`Valor definido para ${this.capacidade}`)
    }

}