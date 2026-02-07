class Aluno {
    constructor(nome, nota) {
        this.nome = nome;
        this.nota = nota;
    }
}

    class Turma {
    constructor() {
        this.alunos = [];
    }

    adicionarAluno(nome, nota) {
        const aluno = new Aluno(nome, nota);
        this.alunos.push(aluno);
    }

    alunosAprovados() {
        return this.alunos.filter(aluno => aluno.nota >= 6);
    }
}

// ---------- Uso do código ----------

const turma = new Turma();

turma.adicionarAluno('Ana', 8);
turma.adicionarAluno('Bruno', 5);
turma.adicionarAluno('Carlos', 6);
turma.adicionarAluno('Daniela', 9);
turma.adicionarAluno('Eduardo', 4);

const aprovados = turma.alunosAprovados();
console.log(aprovados);
