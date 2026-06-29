interface cardType {
  id: number | null;
  title: string;
  description: string;
  columnId: number | null;
  badgesIds?: Array<number>;
}

export type { cardType };
