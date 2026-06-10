class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }

    apresentar() {
        console.log(`Olá, meu nome é ${this.nome} e meu salário é R$ ${this.salario}`);
    }
}

class Desenvolvedor extends Funcionario {
    constructor(nome, salario, linguagem) {
        super(nome, salario);
        this.linguagem = linguagem;
    }

    programar() {
        console.log(`${this.nome} está programando em ${this.linguagem}`);
    }
}

class Designer extends Funcionario {
    constructor(nome, salario, ferramenta) {
        super(nome, salario);
        this.ferramenta = ferramenta;
    }

    criarLayout() {
        console.log(`${this.nome} está criando layouts usando ${this.ferramenta}`);
    }
}

const funcionario1 = new Funcionario("Levi", 2500);
const desenvolvedor1 = new Desenvolvedor("Carlos", 4500, "JavaScript");
const designer1 = new Designer("Ana", 3500, "Figma");

funcionario1.apresentar();

desenvolvedor1.apresentar();
desenvolvedor1.programar();

designer1.apresentar();
designer1.criarLayout();