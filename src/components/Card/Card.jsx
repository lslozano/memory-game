import React from "react";
import styles from "./Card.module.css";

const Card = ({ avatar, name, handleClick }) => {
  return (
    <article
      className={styles.cardContainer}
      onClick={handleClick}
    >
      <div className={styles.cardImage}>
        <img
          src={avatar}
          alt="Character Card"
        />
      </div>
      <p className={styles.cardName}>{name}</p>
    </article>
  );
};

export default Card;
