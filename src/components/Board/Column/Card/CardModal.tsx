import BigModal from "@src/components/ui/bigModal/BigModal";
import MyButton from "@src/components/ui/MyButton/MyButton";
import MyInput from "@src/components/ui/MyInput/MyInput";
import type { cardType } from "@src/types/cardType";
import type { modalType } from "@src/types/modalType";
import type { badge } from "@src/types/badgeType";
import { useEffect, useRef, useState } from "react";
import defaultBadge from "@src/helpers/defaultBadge.ts";

import classes from "@src/components/Board/Column/Card/CardModal.module.scss";

interface modalProps {
  title: string;
  description: string;
  id: number;
  badgesIds: number[];
  columnId: number;
  onClose: () => void;
  onConfirm?: (cardData: cardType) => void;
  onRemove?: () => void;
}

let CardModal = ({
  id,
  title,
  description,
  badgesIds,
  columnId,
  onClose,
  onConfirm,
  onRemove,
}: modalProps) => {
  //Налаштування для модалки карточки
  const myModalSettings: modalType = {
    title: "Редагування карточки",
    footerButtons: {
      confirm: {
        title: "Зберегти",
        isShow: true,
        onConfirm: () => saveChanges(),
      },
      delete: {
        title: "Видалити",
        isShow: true,
        onRemove: onRemove,
      },
    },
    onClose: onClose,
  };

  const [modalCardTitle, setCardTitle] = useState(title);
  const [modalCardDescription, setCardDescription] = useState(description);
  const [badges, setBadge] = useState<badge[]>([]);

  useEffect(() => {
    const storedBadges = localStorage.getItem("cardsBadges");

    if (storedBadges) {
      setBadge(JSON.parse(storedBadges));
    }
  }, []);

  const onChangeBadgeTitle = (id: number, title: string) => {
    const newBades = badges.map((badge) => {
      return badge.id === id ? { ...badge, title } : badge;
    });

    setBadge(newBades);

    localStorage.setItem("cardsBadges", JSON.stringify(badges));
  };

  let editTitle = (title: string) => {
    setCardTitle(title);
  };
  let editDescription = (description: string) => {
    setCardDescription(description);
  };

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  let saveChanges = () => {
    onConfirm?.({
      title: modalCardTitle,
      description: modalCardDescription,
      id: id,
      badgesIds: arrOfBadgesIds,
      columnId: 1,
    });
  };

  // const [selectedBadges, setSelectedBadges] = useState<cardType.badge[]>([]);
  // const [isChangeBadgeTitle, setChangeBadgeTitle] = useState(false);
  const [badgeId, setBadgeId] = useState(0);

  function changeBadgeTitle(id: number) {
    // setChangeBadgeTitle(true);
    setBadgeId(id);
  }

  const inputRef = useRef<HTMLInputElement | null>(null);

  const [arrOfBadgesIds, setArrBadges] = useState<number[]>(badgesIds || []);

  const chandeArrBadges = (id: number) => {
    const isBadge = arrOfBadgesIds?.findIndex((item) => item == id);

    let newArr: number[];
    if (isBadge !== -1) {
      newArr = arrOfBadgesIds.filter((item) => item !== id);
    } else {
      newArr = [...arrOfBadgesIds, id];
    }

    setArrBadges(newArr);
    console.log("newArr", newArr);

    console.log("chandeArrBadges", arrOfBadgesIds);
  };

  // const [arrOfBadgesIds.

  useEffect(() => {
    if (badgeId !== null) {
      inputRef.current?.focus();
    }
  }, [badgeId]);

  return (
    <BigModal {...myModalSettings}>
      <h2>Редагування карточки</h2>
      <div>
        <MyInput
          type="text"
          label="Назва карточки"
          placeholder="Card Title"
          value={modalCardTitle}
          onChange={(e) => editTitle(e.target.value)}
        />

        <MyInput
          type="text"
          label="Опис карточки"
          placeholder="Card Title"
          value={modalCardDescription}
          onChange={(e) => editDescription(e.target.value)}
        />

        {/* <MyButton variant="dark" onClick={() => setIsDropdownOpen(true)}>
          Мітки
        </MyButton> */}

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <MyButton variant="dark" onClick={() => setIsDropdownOpen(true)}>
            Мітки
          </MyButton>
          {badges.map((item) => {
            for (let id of arrOfBadgesIds) {
              if (item.id == +id) {
                return (
                  <MyButton
                    key={item.id}
                    className="w-xl"
                    size="sm"
                    style={{
                      backgroundColor: item.color,
                    }}
                  >
                    {item.title}
                  </MyButton>
                );
              }
            }
          })}
        </div>

        {isDropdownOpen && (
          <div className={classes.dropDownBlock}>
            <p>Обрані мітки</p>
            {badges.map((badge) => {
              return (
                <div key={badge.id} className={classes.defaultBadge}>
                  <input
                    type="checkbox"
                    value={badge.id}
                    defaultChecked={arrOfBadgesIds.includes(+badge.id)}
                    onChange={(e) => chandeArrBadges(+e.target.value)}
                  />
                  <MyButton
                    className="w-xl"
                    size="sm"
                    style={{
                      backgroundColor: badge.color,
                      width: "stretch",
                      height: "37px",
                      padding: "0",
                    }}
                    onClick={() => changeBadgeTitle(badge.id)}
                  >
                    {badgeId === badge.id ? (
                      <input
                        ref={inputRef}
                        className={classes.fullBadgeInput}
                        type="text"
                        value={badge.title}
                        onChange={(e) =>
                          onChangeBadgeTitle(badge.id, e.target.value)
                        }
                      />
                    ) : (
                      badge.title
                    )}
                    {/* {badge.title}
                    <input type="text" className={classes.fullBadgeInput} /> */}
                  </MyButton>
                  <MyButton size="sm" variant="ghost">
                    Редагування
                  </MyButton>
                </div>
              );
            })}
            <MyButton
              variant="ghost"
              size="sm"
              style={{ width: "stretch" }}
              onClick={() => setIsDropdownOpen(false)}
            >
              Cтворити мітку
            </MyButton>
            <MyButton
              variant="outline"
              size="sm"
              style={{ width: "stretch" }}
              onClick={() => setIsDropdownOpen(false)}
            >
              Закрити
            </MyButton>
          </div>
        )}

        {/* <h1>Назва карточки</h1>
        <input
          type="text"
          placeholder="Card Title"
          value={modalCardTitle}
          onChange={(e) => editTitle(e.target.value)}
        />

        <p>Опис карточки</p>
        <input
          type="text"
          placeholder="Card Title"
          value={modalCardDescription}
          onChange={editDescription}
        /> */}
      </div>
    </BigModal>
  );
};

export default CardModal;
