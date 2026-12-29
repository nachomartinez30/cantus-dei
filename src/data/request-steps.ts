export type RequestStepId = "esquema" | "fecha" | "ubicacion" | "resumen";

/** Steps to request music, in order: explained on the page and followed in the guide. */
export const requestSteps: { id: RequestStepId; title: string; summary: string; help: string }[] = [
  {
    id: "esquema",
    title: "Elija los cantos",
    summary: "Proponga un canto para cada momento de la misa.",
    help: "Arrastre cada canto a su lugar o toque el signo +. Si aún no los ha decidido, puede continuar; con gusto le oriento.",
  },
  {
    id: "fecha",
    title: "Indique fecha y hora",
    summary: "Elija el día y la hora de la celebración.",
    help: "¿Cuándo se celebrará la misa? Si aún no lo sabe, puede continuar.",
  },
  {
    id: "ubicacion",
    title: "Busque el lugar",
    summary: "Encuentre el templo para que yo reciba la ubicación exacta.",
    help: "¿Dónde se celebrará la misa? Escriba el nombre del templo y elíjalo de la lista.",
  },
  {
    id: "resumen",
    title: "Revise y envíe",
    summary: "WhatsApp se abrirá con el mensaje ya escrito. Solo falta enviarlo.",
    help: "Estos datos irán en su mensaje. WhatsApp se abrirá con todo escrito; solo falta enviarlo.",
  },
];
