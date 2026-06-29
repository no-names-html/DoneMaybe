import { useState, useRef } from "react";
import classes from "./AddCard.module.css";
import type { cardType } from "../../../../types/cardType";
import { useClickOutside } from "@src/hooks/clickOutside";

interface AddCardProps {
  onAddCard: (isAdded: cardType) => void;
}

let AddCard = ({ onAddCard }: AddCardProps) => {
  const [isAdd, setIsAdd] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const [cardData, setCardData] = useState({
    id: Date.now(),
    title: "",
    description: "",
  });

  function showAddCardFrom() {
    setIsAdd(true);
  }

  function sendAddCardObj() {
    onAddCard({ ...cardData });
    setCardData({
      id: Date.now(),
      title: "",
      description: "",
    });
    setIsAdd(false);
  }

  useClickOutside(ref, () => {
    if (isAdd && cardData.title !== "" && cardData.description !== "") {
      sendAddCardObj();
    } else setIsAdd(false);
  });

  return (
    <div ref={ref} style={{ width: "100%" }}>
      {isAdd ? (
        <div className={classes.formCard}>
          <div className={classes.inputsPlace}>
            <input
              type="text"
              placeholder="Title"
              className={classes.input}
              value={cardData.title}
              onChange={(e) =>
                setCardData({ ...cardData, title: e.target.value })
              }
            />
            <input
              type="text"
              value={cardData.description}
              placeholder="Description"
              className={classes.input}
              onChange={(e) =>
                setCardData({ ...cardData, description: e.target.value })
              }
            />
          </div>
        </div>
      ) : (
        <div className={classes.formCard} onClick={showAddCardFrom}>
          Додати таску
        </div>
      )}
      {isAdd && <button onClick={sendAddCardObj}>+</button>}
    </div>
  );
};

export default AddCard;
