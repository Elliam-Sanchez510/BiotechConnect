export const rawTrueOrFalseData = [
  {
    question: "La célula es la unidad básica de la vida.",
    answer: "Verdadero",
    explanation:
      "Las células son las unidades estructurales y funcionales fundamentales de los seres vivos.",
  },
  {
    question: "Las plantas realizan la respiración celular en la mitocondria.",
    answer: "Verdadero",
    explanation:
      "También hacen fotosíntesis, pero requieren energía que producen en las mitocondrias.",
  },
  {
    question: "El ADN solo se encuentra en el núcleo de las células animales.",
    answer: "Falso",
    explanation:
      "También se encuentra en las mitocondrias, no solo en el núcleo.",
  },
  {
    question: "Los glóbulos blancos transportan oxígeno.",
    answer: "Falso",
    explanation:
      "Los que transportan oxígeno son los glóbulos rojos mediante la hemoglobina.",
  },
  {
    question: "Los humanos tienen un sistema circulatorio cerrado.",
    answer: "Verdadero",
    explanation:
      "La sangre fluye a través de vasos, sin salir al resto del cuerpo.",
  },
  {
    question: "El sistema digestivo termina en el estómago.",
    answer: "Falso",
    explanation: "Continúa en el intestino delgado, grueso y otros órganos.",
  },
  {
    question: "La fotosíntesis ocurre en los cloroplastos.",
    answer: "Verdadero",
    explanation: "Es donde se capta la luz solar para producir energía.",
  },
  {
    question: "Los virus se consideran organismos vivos.",
    answer: "Falso",
    explanation: "No tienen metabolismo propio y necesitan una célula huésped.",
  },
  {
    question: "Los seres humanos tienen 46 cromosomas.",
    answer: "Verdadero",
    explanation: "Tienen 23 pares que suman un total de 46.",
  },
  {
    question: "La mitosis produce células sexuales.",
    answer: "Falso",
    explanation:
      "Produce células somáticas. Las sexuales se crean con meiosis.",
  },
  {
    question: "El agua es un compuesto inorgánico.",
    answer: "Verdadero",
    explanation:
      "No contiene enlaces carbono-hidrógeno como los compuestos orgánicos.",
  },
  {
    question: "El corazón tiene cuatro cavidades.",
    answer: "Verdadero",
    explanation: "Dos aurículas y dos ventrículos, separadas por válvulas.",
  },
  {
    question: "La clorofila es de color rojo.",
    answer: "Falso",
    explanation: "Es de color verde y esencial para la fotosíntesis.",
  },
  {
    question: "Las bacterias pueden tener ADN.",
    answer: "Verdadero",
    explanation:
      "El ADN bacteriano está libre en el citoplasma en una región llamada nucleoide.",
  },
  {
    question: "Las enzimas aceleran las reacciones químicas.",
    answer: "Verdadero",
    explanation: "Actúan como catalizadores biológicos específicos.",
  },
  {
    question: "Los huesos producen células sanguíneas.",
    answer: "Verdadero",
    explanation:
      "En la médula ósea se generan glóbulos rojos, blancos y plaquetas.",
  },
  {
    question:
      "El sistema nervioso central está formado por el cerebro y los pulmones.",
    answer: "Falso",
    explanation: "Está formado por el cerebro y la médula espinal.",
  },
  {
    question: "Las plantas no necesitan oxígeno.",
    answer: "Falso",
    explanation: "Respiran y requieren oxígeno para procesos celulares.",
  },
  {
    question: "El páncreas produce insulina.",
    answer: "Verdadero",
    explanation: "Es una hormona clave en la regulación del azúcar en sangre.",
  },
  {
    question: "Los tiburones son mamíferos.",
    answer: "Falso",
    explanation: "Son peces cartilaginosos, no mamíferos.",
  },
  {
    question: "La energía no se crea ni se destruye, solo se transforma.",
    answer: "Verdadero",
    explanation: "Es la primera ley de la termodinámica.",
  },
  {
    question: "La savia transporta nutrientes en las plantas.",
    answer: "Verdadero",
    explanation: "La savia bruta y elaborada transportan agua y nutrientes.",
  },
  {
    question: "Los pulmones filtran la sangre.",
    answer: "Falso",
    explanation: "Eso lo hacen los riñones; los pulmones oxigenan la sangre.",
  },
  {
    question: "El esqueleto humano tiene más de 300 huesos en la adultez.",
    answer: "Falso",
    explanation:
      "En la adultez se tienen 206 huesos; algunos se fusionan con el crecimiento.",
  },
  {
    question: "Los hongos son plantas.",
    answer: "Falso",
    explanation: "Pertenecen a su propio reino, Fungi.",
  },
  {
    question: "La hemoglobina se encuentra en los glóbulos rojos.",
    answer: "Verdadero",
    explanation: "Es la responsable del transporte de oxígeno.",
  },
  {
    question: "Los músculos se contraen gracias a señales eléctricas.",
    answer: "Verdadero",
    explanation:
      "El sistema nervioso manda impulsos eléctricos a los músculos.",
  },
  {
    question: "Las neuronas se regeneran fácilmente.",
    answer: "Falso",
    explanation: "Tienen una capacidad muy limitada de regeneración.",
  },
  {
    question: "El estómago es un órgano del sistema respiratorio.",
    answer: "Falso",
    explanation: "Pertenece al sistema digestivo.",
  },
  {
    question: "Las mariposas pasan por una metamorfosis completa.",
    answer: "Verdadero",
    explanation: "Pasando por huevo, larva, pupa y adulto.",
  },
];

function shuffleArray(array: any[]) {
  return array
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

const trueOrFalseData = shuffleArray(rawTrueOrFalseData).slice(0, 10); // solo 10

export default trueOrFalseData;
