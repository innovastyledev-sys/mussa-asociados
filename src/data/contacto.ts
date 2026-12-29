export const ESTUDIO = "Karina Mussa & Asociados";

// Solo números, con código de país y sin el signo +.
// Si queda vacío, el formulario avisa que no está activado.
export const WHATSAPP: string = "595981410531";

export const CIUDADES =
  "Asunción, Central, Ciudad del Este, Pedro Juan Caballero, Encarnación y otras localidades.";

export const enlaceWhatsapp = (texto: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
