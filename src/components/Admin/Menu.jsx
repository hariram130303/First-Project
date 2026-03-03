import React from "react";
import styles from "./Menu.module.css";

export default function Menu(){
  const items = [
    { name: "Capricciosa", price: 200, desc: "Classic pizza" },
    { name: "Sicilian", price: 150, desc: "Thin crust" },
    { name: "Marinara", price: 90, desc: "Simple tomato" },
  ];

  return (
    <div className={styles.menuPage}>
      <h2>Menu Items</h2>
      <div className={styles.menuGrid}>
        {items.map((it,i)=>(
          <div key={i} className={styles.card}>
            <div className={styles.imageBox}>Image</div>
            <div className={styles.info}>
              <h4>{it.name}</h4>
              <p>{it.desc}</p>
              <p>₹{it.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
