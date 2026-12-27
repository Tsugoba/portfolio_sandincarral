export type EstadoFase = "hecho" | "en-curso" | "proximo";

export type Contenido = {
  meta: { titulo: string; descripcion: string };
  nav: {
    proyectos: string;
    experiencia: string;
    comoTrabajo: string;
    contacto: string;
    cambiarIdioma: string;
    secciones: string;
  };
  hero: {
    saludo: string;
    titular: string;
    rol: string;
    resumen: string;
    verProyectos: string;
    contactar: string;
    fotoAlt: string;
  };
  proyecto: {
    titulo: string;
    nombre: string;
    descripcion: string;
    capturaAlt: string;
    datos: { etiqueta: string; valor: string }[];
    hojaDeRuta: {
      titulo: string;
      fase: string;
      pasos: { nombre: string; estado: EstadoFase; estadoTexto: string }[];
    };
  };
  experiencia: {
    titulo: string;
    puestos: {
      fechas: string;
      puesto: string;
      empresa: string;
      descripcion: string;
    }[];
    casos: {
      etiqueta: string;
      titulo: string;
      contexto: string;
      accion: string;
      resultado: string;
    }[];
    etiquetas: { contexto: string; accion: string; resultado: string };
  };
  comoTrabajo: {
    titulo: string;
    archivo: string;
    pasos: string[];
    enlaceIA: string;
  };
  formacion: {
    titulo: string;
    estudios: { periodo: string; nombre: string }[];
    certificaciones: { etiqueta: string; nombre: string }[];
  };
  contacto: {
    titulo: string;
    subtitulo: string;
    email: string;
    enlaces: { etiqueta: string; href: string }[];
  };
};
