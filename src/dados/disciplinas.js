// Coleção local de disciplinas do aluno.
// Em uma aplicação real isso viria de uma API; aqui simula o retorno de um back-end
// e alimenta a renderização de lista (.map()) na tela de Disciplinas.

export const disciplinas = [
  {
    id: 1,
    nome: 'Front-end',
    professor: 'Lucas Beskow Vergara',
    cargaHoraria: 80,
    periodo: '4º período',
    progresso: 65,
    status: 'Em progresso',
    resumo: 'React, componentização, hooks, rotas e consumo de API.',
  },
  {
    id: 2,
    nome: 'Estrutura de Dados',
    professor: 'Equipe SATC',
    cargaHoraria: 60,
    periodo: '4º período',
    progresso: 48,
    status: 'Em progresso',
    resumo: 'Algoritmos de ordenação e caminho mínimo em grafos.',
  },
  {
    id: 3,
    nome: 'UX Design',
    professor: 'Equipe SATC',
    cargaHoraria: 40,
    periodo: '4º período',
    progresso: 34,
    status: 'Em progresso',
    resumo: 'Usabilidade, heurísticas de Nielsen e prototipação.',
  },
  {
    id: 4,
    nome: 'Inteligência Artificial Aplicada',
    professor: 'Equipe SATC',
    cargaHoraria: 60,
    periodo: '4º período',
    progresso: 21,
    status: 'Em progresso',
    resumo: 'Machine Learning, classificação e engenharia de atributos.',
  },
  {
    id: 5,
    nome: 'Engenharia de Software',
    professor: 'Equipe SATC',
    cargaHoraria: 60,
    periodo: '3º período',
    progresso: 100,
    status: 'Concluída',
    resumo: 'Processos, requisitos e metodologias ágeis.',
  },
]
