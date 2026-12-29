export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export const preguntas = {
  turno: {
    pregunta: "¿Necesito turno?",
    respuesta:
      "Sí. Atendemos de 9 a 17 h con turno previo. También podemos ir a tu domicilio si lo coordinamos antes.",
  },
  donde: {
    pregunta: "¿Dónde atienden?",
    respuesta:
      "Trabajamos desde Asunción y atendemos en Central, Ciudad del Este, Pedro Juan Caballero, Encarnación y otras localidades. Muchas consultas se pueden resolver a distancia.",
  },
  demora: {
    pregunta: "¿Cuánto tardan en responder?",
    respuesta: "Respondemos los mensajes dentro de las 48 horas.",
  },
  pago: {
    pregunta: "¿Cómo se puede pagar?",
    respuesta: "En efectivo o por transferencia.",
  },
  resultado: {
    pregunta: "¿Pueden asegurarme un resultado?",
    respuesta:
      "No, y nadie puede hacerlo. Lo que sí hacemos es explicarte qué opciones tenés y qué se puede esperar de cada una.",
  },
  socios: {
    pregunta: "¿Puedo abrir una empresa sin socios?",
    respuesta: "Sí. Una EAS puede formarla una sola persona.",
  },
  firmar: {
    pregunta: "¿Conviene consultar antes de firmar?",
    respuesta:
      "Sí. Antes de firmar se pueden pedir cambios; después es más difícil. Podés mandarnos el contrato y lo revisamos juntos.",
  },
  otroPais: {
    pregunta: "Vivo en otro país. ¿Me pueden ayudar?",
    respuesta:
      "Sí. Acompañamos a personas y empresas que llegan de otro país, desde la radicación y la cédula hasta la apertura de su empresa.",
  },
  testamento: {
    pregunta: "¿Qué pasa si no hay testamento?",
    respuesta:
      "También se puede hacer la sucesión. Trabajamos con sucesiones con testamento y sin testamento.",
  },
  declaratoria: {
    pregunta: "¿Qué es la declaratoria de herederos?",
    respuesta: "Es el trámite que reconoce quiénes heredan.",
  },
} satisfies Record<string, Pregunta>;
