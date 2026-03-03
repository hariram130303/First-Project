import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./AdminSidebar.module.css";
import { LayoutDashboard, Table, ClipboardList, Box } from "lucide-react";

export default function AdminSidebar() {
  return (
    <aside className={styles.sidebar}>
      <NavLink to="/admin" end className={({isActive})=>isActive?styles.active:styles.link}>
        <LayoutDashboard size={18} />
      </NavLink>

      <NavLink to="/admin/tables" className={({isActive})=>isActive?styles.active:styles.link}>
        <Table size={18} />
      </NavLink>

      <NavLink to="/admin/orders" className={({isActive})=>isActive?styles.active:styles.link}>
        <ClipboardList size={18} />
      </NavLink>

      <NavLink to="/admin/menu" className={({isActive})=>isActive?styles.active:styles.link}>
        <Box size={18} />
      </NavLink>
    </aside>
  );
}
