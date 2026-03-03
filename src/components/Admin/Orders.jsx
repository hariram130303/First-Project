import React from "react";
import styles from "./Orders.module.css";

export default function Orders(){
  const orders = [
    { id: 108, table: "05", type: "Dine In", status: "Processing", items: 3 },
    { id: 109, table: "10", type: "Take Away", status: "Not Picked Up", items: 2 },
    { id: 110, table: "09", type: "Dine In", status: "Served", items: 4 },
  ];

  return (
    <div className={styles.ordersPage}>
      <h2>Order Line</h2>
      <div className={styles.orderGrid}>
        {orders.map(o=>(
          <div key={o.id} className={`${styles.orderCard} ${o.status==="Served"?styles.green:o.status==="Processing"?styles.orange:styles.gray}`}>
            <div className={styles.header}>
              <div>#{o.id}</div>
              <div>{o.type}</div>
            </div>
            <div className={styles.body}>
              <p><strong>Table:</strong> {o.table}</p>
              <p><strong>Items:</strong> {o.items}</p>
              <p><strong>Status:</strong> {o.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
