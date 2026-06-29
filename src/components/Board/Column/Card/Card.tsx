// import { useState } from "react";
import { useState } from "react";
import type { badge } from "@src/types/badgeType";
import "./Card.scss";

interface CardProps {
  title: string;
  description: string;
  id: number;
  badgeIds: number[];
  onEdit: (id: number) => void;
}

function Card({ title, description, id, badgeIds = [], onEdit }: CardProps) {
  let badges: badge[] = JSON.parse(localStorage.getItem("cardsBadges") || "[]");

  const badgesColor = badgeIds.map((item) => {
    return badges.find((element) => element.id == item)?.color;
  });

  return (
    <div className="card" onClick={() => onEdit(id)}>
      <div className="card__main">
        {/* <p className="card__title">{id}</p> */}
        <p className="card__main__title">{title}</p>
        <p className="card__main__description">{description}</p>
      </div>
      <div className="card__badges">
        {badgesColor
          ? badgesColor.map((item, index) => {
              return (
                <div
                  className="card__badges__badge"
                  key={index}
                  style={{ backgroundColor: item }}
                ></div>
              );
            })
          : ""}
      </div>
    </div>
  );
}

export default Card;
