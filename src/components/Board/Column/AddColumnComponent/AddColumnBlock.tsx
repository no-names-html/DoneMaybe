import classes from "./AddColumnBlock.module.scss";
import type { columnType } from "@src/types/columnType";
import { useState, useRef } from "react";
import { useClickOutside } from "@src/hooks/clickOutside";

interface AddColumnBlockProps {
  onAddColumn: (isAdded: columnType) => void;
}

let AddColumnBlock = ({ onAddColumn }: AddColumnBlockProps) => {
  const [isAddColumn, setIsAddColumn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const [newColumn, setNewColumn] = useState({
    id: crypto.randomUUID(),
    title: "",
    cards: [],
  });

  function showAddColumnForm() {
    setIsAddColumn(!isAddColumn);
  }

  function sendAddColumnObj() {
    onAddColumn({ ...newColumn });
  }

  useClickOutside(ref, () => {
    if (isAddColumn && newColumn.title !== "") {
      sendAddColumnObj();
      setNewColumn({
        id: crypto.randomUUID(),
        title: "",
        cards: [],
      });
      setIsAddColumn(false);
    } else setIsAddColumn(false);
  });

  return (
    <div ref={ref} className={classes.mainBlock}>
      {/* <div onClick={showAddColumnForm}>+ Додати нову колонку колонку</div> */}
      {isAddColumn ? (
        <div className={classes.createForm} onDoubleClick={showAddColumnForm}>
          <input
            type="text"
            placeholder="Назва колонки"
            value={newColumn.title}
            onChange={(e) =>
              setNewColumn({ ...newColumn, title: e.target.value })
            }
          />
          <button onClick={sendAddColumnObj}>Додати</button>
        </div>
      ) : (
        <div onClick={showAddColumnForm}>+ Додати нову колонку колонку</div>
      )}
    </div>
  );
};
export default AddColumnBlock;
