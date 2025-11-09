class Animal {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    emitirSom() {
        console.log(`${this.nome} fez um som.`);
    }
}

class Cachorro extends Animal {
    emitirSom() {
        console.log(`${this.nome} latiu: Au Au!`);
    }
}

class Gato extends Animal {
    emitirSom() {
        console.log(`${this.nome} miou: Miau!`);
    }
}

// Instâncias
const rex = new Cachorro("Rex", 4);
const felix = new Gato("Felix", 2);
const toto = new Cachorro("Totó", 1);

// Chamadas
rex.emitirSom();
felix.emitirSom();
toto.emitirSom();
