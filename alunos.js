// alunos.js
const alunos = [
  { nome: "Ana", nota: 8.5 },
  { nome: "Bruno", nota: 5.0 },
  { nome: "Carla", nota: 9.0 },
  { nome: "Diego", nota: 6.0 },
  { nome: "Eva", nota: 4.5 }
];

// Função que retorna alunos com nota >= 6
function aprovados(lista) {
  return lista.filter(aluno => aluno.nota >= 6);
}

// Usando a função e mostrando no console
const listaAprovados = aprovados(alunos);
console.log("Alunos aprovados:", listaAprovados);
