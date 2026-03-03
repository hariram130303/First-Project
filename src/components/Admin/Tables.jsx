import React, { useState } from "react";
import styles from "./Tables.module.css";

export default function Tables(){
  const [tables, setTables] = useState(Array.from({length:30},(_,i)=>({id:i+1,reserved:Math.random()>0.7})));
  const [name,setName]=useState(""); const [chairs,setChairs]=useState(2);

  const addTable=()=>{
    const newId = tables.length+1;
    setTables([...tables,{id:newId,reserved:false,name,chairs}]);
    setName(""); setChairs(2);
  };
  const removeTable=(id)=>{
    // re-number after delete
    const filtered = tables.filter(t=>t.id!==id).map((t,i)=>({...t,id:i+1}));
    setTables(filtered);
  }

  return (
    <div className={styles.tablesPage}>
      <h2>Tables</h2>
      <div className={styles.grid}>
        {tables.map(t=>(
          <div key={t.id} className={`${styles.tableCard} ${t.reserved?styles.reserved:styles.available}`}>
            <div>Table {String(t.id).padStart(2,"0")}</div>
            <button className={styles.del} onClick={()=>removeTable(t.id)}>🗑</button>
          </div>
        ))}
        <div className={styles.addCard}>
          <div className={styles.addInner}>
            <input placeholder="Table name (opt)" value={name} onChange={e=>setName(e.target.value)} />
            <select value={chairs} onChange={e=>setChairs(Number(e.target.value))}><option>2</option><option>4</option><option>6</option></select>
            <button onClick={addTable}>Create</button>
          </div>
        </div>
      </div>
    </div>
  );
}
