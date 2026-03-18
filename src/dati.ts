export interface Todo {
  id: number;
  testo: string;
  completato: boolean;
}

export const todos: Todo[] = [
  { id: 1, testo: "Studiare i componenti React", completato: false },
  { id: 2, testo: "Completare l'esercizio sugli hook", completato: true },
  { id: 3, testo: "Leggere la documentazione di TypeScript", completato: false },
  { id: 4, testo: "Fare il push del progetto su GitHub", completato: false },
  { id: 5, testo: "Rivedere il concetto di props", completato: true },
  { id: 6, testo: "Installare l'estensione ESLint su VS Code", completato: true },
  { id: 7, testo: "Guardare il video su useState", completato: false },
  { id: 8, testo: "Creare un nuovo progetto con Vite", completato: false },
  { id: 9, testo: "Chiedere chiarimenti al docente", completato: false },
  { id: 10, testo: "Consegnare l'esercitazione entro la scadenza", completato: false },
];
