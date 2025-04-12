export const matchData = [
  { id: 1, question: "Célula", answer: "Unidad básica de los seres vivos" },
  {
    id: 2,
    question: "Fotosíntesis",
    answer: "Convierte luz en energía en las plantas",
  },
  { id: 3, question: "ADN", answer: "Contiene la información genética" },
  {
    id: 4,
    question: "Mitocondria",
    answer: "Responsable de la respiración celular",
  },
  {
    id: 5,
    question: "Glóbulos rojos",
    answer: "Transportan oxígeno en la sangre",
  },
  { id: 6, question: "Ribosomas", answer: "Síntesis de proteínas" },
  {
    id: 7,
    question: "Ecosistema",
    answer: "Organismos que interactúan con su ambiente",
  },
  { id: 8, question: "Neuronas", answer: "Transmiten impulsos nerviosos" },
];

export const shuffledAnswers = [...matchData].sort(() => Math.random() - 0.5);
