import Card from "./Card/Card";
import { useState } from "react";
import "./Column.scss";

import type { cardType } from "../../../types/cardType";
import AddCard from "./AddCard/AddCard";

interface ColumnProps {
  cardInfo: cardType[];
  title: string;
  id: string;
  badgeIds: number[];
  onAddCardInColumn: (columnId: string, card: cardType) => void;
  onEdit: (id: number) => void;
}

interface addCardObjType {
  id: number;
  title: string;
  description: string;
}

let Column = ({
  cardInfo,
  title,
  id,
  badgeIds,
  onAddCardInColumn,
  onEdit,
}: ColumnProps) => {
  function AddCardHendler(obj: addCardObjType) {
    onAddCardInColumn(id, obj);
  }

  return (
    <div className="column">
      <div className="column__headerBlock">
        <h4 className="column__Header">{title}</h4>
      </div>
      {cardInfo.map((card) => (
        <Card
          title={card.title}
          onEdit={onEdit}
          description={card.description}
          badgeIds={card.badgesIds}
          id={card.id}
          key={card.id}
        />
      ))}

      <AddCard onAddCard={AddCardHendler} />
    </div>
  );
};

export default Column;
