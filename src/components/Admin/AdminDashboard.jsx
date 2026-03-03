import React, { useState } from "react";
import styles from "./AdminDashboard.module.css";
import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { Users, DollarSign, ClipboardList, UserCheck } from "lucide-react";

export default function AdminDashboard() {
  const [orderRange, setOrderRange] = useState("Daily");
  const [revenueRange, setRevenueRange] = useState("Daily");

  // static / placeholder data (replace with API fetch)
  const orderSummaryDaily = [
    { name: "Take Away", value: 6 },
    { name: "Served", value: 9 },
    { name: "Dine In", value: 5 },
  ];
  const COLORS = ["#22c55e", "#3b82f6", "#facc15"];

  const revenueDaily = [
    { day: "Mon", value: 3000 }, { day: "Tue", value: 5000 }, { day: "Wed", value: 4000 },
    { day: "Thu", value: 6000 }, { day: "Fri", value: 8000 }, { day: "Sat", value: 7000 }, { day: "Sun", value: 9000 },
  ];

  const chefs = [
    { name: "Manesh", ordersTaken: 3 },
    { name: "Pritam", ordersTaken: 7 },
    { name: "Yash", ordersTaken: 5 },
    { name: "Tenzen", ordersTaken: 8 },
  ];

  const tables = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    reserved: [5, 9, 12, 17, 20, 21, 22, 26, 29].includes(i + 1),
  }));

  return (
    <div className={styles.dashboard}>
      <div className={styles.topBar}>
        <input placeholder="Filter..." className={styles.filterInput} />
      </div>

      <h2 className={styles.sectionTitle}>Analytics</h2>

      <div className={styles.cardsGrid}>
        <div className={styles.card}><UserCheck size={26} className={styles.icon} /><div><p>Total Chefs</p><h3>04</h3></div></div>
        <div className={styles.card}><DollarSign size={26} className={styles.icon} /><div><p>Total Revenue</p><h3>₹12,380</h3></div></div>
        <div className={styles.card}><ClipboardList size={26} className={styles.icon} /><div><p>Total Orders</p><h3>20</h3></div></div>
        <div className={styles.card}><Users size={26} className={styles.icon} /><div><p>Total Clients</p><h3>65</h3></div></div>
      </div>

      <div className={styles.analyticsGrid}>
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <h4>Order Summary</h4>
            <select className={styles.dropdown} value={orderRange} onChange={e=>setOrderRange(e.target.value)}>
              <option>Daily</option><option>Weekly</option><option>Monthly</option>
            </select>
          </div>
          <div className={styles.orderContent}>
            <div className={styles.orderValues}>
              <div><h3>09</h3><p>Served</p></div>
              <div><h3>05</h3><p>Dine In</p></div>
              <div><h3>06</h3><p>Take Away</p></div>
            </div>
            <div className={styles.pieChart}>
              <ResponsiveContainer width="100%" height={120}>
                <PieChart>
                  <Pie data={orderSummaryDaily} dataKey="value" innerRadius={30} outerRadius={45}>
                    {orderSummaryDaily.map((entry,index)=><Cell key={index} fill={COLORS[index%COLORS.length]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <h4>Revenue</h4>
            <select className={styles.dropdown} value={revenueRange} onChange={e=>setRevenueRange(e.target.value)}>
              <option>Daily</option><option>Weekly</option><option>Monthly</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueDaily}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <h4>Tables</h4>
            <div className={styles.legend}><span><span className={styles.dotGreen}></span>Reserved</span><span><span className={styles.dotGray}></span>Available</span></div>
          </div>
          <div className={styles.tablesGrid}>
            {tables.map(t=>(
              <div key={t.id} className={`${styles.tableBox} ${t.reserved?styles.reserved:styles.available}`}>
                Table {t.id.toString().padStart(2,"0")}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.tableSection}>
        <h4>Chef Orders</h4>
        <table className={styles.dataTable}>
          <thead><tr><th>Chef Name</th><th>Order Taken</th></tr></thead>
          <tbody>{chefs.map((c,i)=><tr key={i}><td>{c.name}</td><td>{String(c.ordersTaken).padStart(2,"0")}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
