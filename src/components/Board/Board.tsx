import AddColumnBlock from "./Column/AddColumnComponent/AddColumnBlock";
import Column from "./Column/Column";
import classes from "./Board.module.scss";
import CardModal from "./Column/Card/CardModal";
import defaultBadge from "@src/helpers/defaultBadge";

import type { cardType } from "@src/types/cardType";
import type { columnType } from "@src/types/columnType";

import { useState, useEffect } from "react";

interface BoardProps {
  taskArr: cardType[];
}

let Board = ({ taskArr }: BoardProps) => {
  const [columns, setColumns] = useState<columnType[]>(() => {
    let savedColumns = localStorage.getItem("columns");
    if (savedColumns) {
      return JSON.parse(savedColumns);
    } else {
      return [
        {
          id: crypto.randomUUID(),
          title: "To Do",
          cards: taskArr,
        },
      ];
    }
  });

  const [cards, setCards] = useState<cardType[]>(() => {
    let savedCards = localStorage.getItem("cards");
    return savedCards ? JSON.parse(savedCards) : [];
  });

  if (!cards.length) {
    localStorage.setItem("cards", "[]");
  }

  const badges = localStorage.getItem("cardsBadges");
  if (!badges || !badges.length) {
    localStorage.setItem("cardsBadges", JSON.stringify(defaultBadge));
  }

  useEffect(() => {
    localStorage.setItem("columns", JSON.stringify(columns));
  }, [columns]);

  function addColumnHendler(column: columnType) {
    setColumns((col) => [...col, column]);
  }

  function addCardHendler(columnId: string, card: cardType) {
    setColumns((columns) =>
      columns.map((column) => {
        return column.id === columnId
          ? { ...column, cards: [...column.cards, card] }
          : column;
      }),
    );
  }

  const [isModalOpen, setIsOpenModal] = useState(false);
  const [cardData, setCardData] = useState<cardType>({
    title: "",
    description: "",
    id: null,
    columnId: null,
  });

  function getCardData(id: number) {
    columns.forEach((column) => {
      column.cards.forEach((card) => {
        if (card.id === id) {
          setCardData(card);
        }
      });
    });
  }

  function openModal(id: number) {
    getCardData(id);
    setIsOpenModal(true);
  }

  function closeHandler() {
    console.log("CLOSE WORK");
    setIsOpenModal(false);
  }

  function confirmChanges(changedCard: cardType) {
    setColumns((prevColumns) =>
      prevColumns.map((column) => {
        if (!column.cards.some((c) => c.id === changedCard.id)) {
          return column;
        }

        return {
          ...column,
          cards: column.cards.map((card) =>
            card.id === changedCard.id ? changedCard : card,
          ),
        };
      }),
    );

    setIsOpenModal(false);
  }

  return (
    <div className={classes.mainBoard}>
      {columns.map((column) => (
        <Column
          title={column.title}
          cardInfo={column.cards}
          key={column.id}
          id={column.id}
          onAddCardInColumn={addCardHendler}
          onEdit={openModal}
        />
      ))}
      <AddColumnBlock onAddColumn={addColumnHendler} />

      {!isModalOpen || (
        <CardModal
          {...cardData}
          onConfirm={confirmChanges}
          onClose={closeHandler}
        ></CardModal>
      )}
    </div>
  );
};

export default Board;
