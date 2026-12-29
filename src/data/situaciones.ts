import type { ImageMetadata } from "astro";
import torres from "../assets/fotos/asuncion-torres.webp";
import empresas from "../assets/fotos/empresas.webp";
import migraciones from "../assets/fotos/migraciones.webp";
import sucesiones from "../assets/fotos/sucesiones.webp";
import inmobiliario from "../assets/fotos/inmobiliario.webp";
import juicios from "../assets/fotos/juicios.webp";

export interface Situacion {
  nombre: string;
  resumen: string;
  ruta: string;
  icono: string;
  foto: ImageMetadata;
}

// Se usan en el menú, en Inicio, en el formulario y en el pie.
export const situaciones = {
  empresa: {
    nombre: "Abrir mi empresa",
    resumen: "S.A., EAS y acompañamiento diario",
    ruta: "/abrir-mi-empresa/",
    icono: "/iconos/empresas.svg",
    foto: torres,
  },
  contrato: {
    nombre: "Firmar un contrato",
    resumen: "Revisión, redacción y dictámenes",
    ruta: "/firmar-un-contrato/",
    icono: "/iconos/contratos.svg",
    foto: empresas,
  },
  paraguay: {
    nombre: "Vivir en Paraguay",
    resumen: "Residencia, cédula y legalizaciones",
    ruta: "/vivir-en-paraguay/",
    icono: "/iconos/migraciones.svg",
    foto: migraciones,
  },
  herencia: {
    nombre: "Resolver una herencia",
    resumen: "Sucesiones, partición y planificación",
    ruta: "/resolver-una-herencia/",
    icono: "/iconos/sucesiones.svg",
    foto: sucesiones,
  },
  inmueble: {
    nombre: "Comprar, vender o alquilar",
    resumen: "Contratos y trámites registrales",
    ruta: "/comprar-vender-alquilar/",
    icono: "/iconos/inmuebles.svg",
    foto: inmobiliario,
  },
  juicio: {
    nombre: "Enfrentar un juicio",
    resumen: "Causas civiles y penales",
    ruta: "/enfrentar-un-juicio/",
    icono: "/iconos/juicios.svg",
    foto: juicios,
  },
} satisfies Record<string, Situacion>;

export type Tema = keyof typeof situaciones;

export const listaSituaciones = Object.values(situaciones);
