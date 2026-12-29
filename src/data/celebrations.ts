export type CelebrationIconId = "chalice" | "shell" | "rings" | "cross" | "candles" | "branch";

type CelebrationGroup = {
  title: string;
  text: string;
  /** Joyful celebrations are gold; the ones of farewell are sober. */
  tone: "joyful" | "sober";
  celebrations: { name: string; icon: CelebrationIconId }[];
};

/** Celebrations shown on the page, in this order. */
export const celebrationGroups: CelebrationGroup[] = [
  {
    title: "Para celebrar",
    text: "Con toda la alegría de la fiesta.",
    tone: "joyful",
    celebrations: [
      { name: "Primeras comuniones", icon: "chalice" },
      { name: "Bautizos", icon: "shell" },
      { name: "Bodas", icon: "rings" },
    ],
  },
  {
    title: "Para despedir y recordar",
    text: "Con respeto y cercanía para su familia.",
    tone: "sober",
    celebrations: [
      { name: "Misas de cuerpo presente", icon: "cross" },
      { name: "Triduos", icon: "candles" },
      { name: "Aniversarios luctuosos", icon: "branch" },
    ],
  },
];
