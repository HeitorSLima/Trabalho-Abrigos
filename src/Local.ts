export class Local{
    protected nome:string //Nome do local
    protected endereco:string //Endereço do local
    protected cidade:string //Cidade do local
    protected telefone:string //Telefone de contato

    constructor(nome:string, endereco:string, cidade:string, telefone:string){
        this.nome = nome
        this.endereco = endereco
        this.cidade = cidade
        this.telefone = telefone
    }

    //Métodos
    mostrarInfo():string{ //Retorna os valores inseridos para os atributos
        return `Nome: ${this.nome} | Endereço: ${this.endereco} | Cidade: ${this.cidade} | Telefone: ${this.telefone}`
    }

    //Getters e setters
    getNome():string{
        return this.nome
    }
    setNome(novoNome:string):void{
        this.nome = novoNome
        console.log(`Nome alterado para ${this.nome}`)
    }
    
    getEndereco():string{
        return this.endereco
    }
    setEndereco(novoEndereco:string):void{
        this.endereco = novoEndereco
        console.log(`Endereço alterado para ${this.endereco}`)
    }

    getCidade():string{
        return this.cidade
    }
    setCidade(novaCidade:string):void{
        this.cidade = novaCidade
        console.log(`Cidade alterada para ${this.cidade}`)
    }

    getTelefone():string{
        return this.telefone
    }
    setTelefone(novoTelefone:string):void{
        this.telefone = novoTelefone
        console.log(`Telefone alterado para ${this.telefone}`)
    }
}