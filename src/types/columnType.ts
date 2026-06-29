import type { cardType } from "./cardType";

interface columnType {
  id: string;
  title: string;
  cards: cardType[];
}

export type { columnType };
