import React from "react";
import { useState } from "react";


export default function MultiProgressBar() {
  const [values, setValues] = useState([20, 40, 60]);

  const update = (i, val) => {
    const copy = [...values];
    copy[i] = Number(val);
    setValues(copy);
  };

  const total = values.reduce((a, b) => a + b, 0) / values.length;

  return (
    <div>
      <h2>Progress</h2>
      {values.map((v, i) => (
        <div key={i}>
          <input type="number" value={v}
            onChange={e => update(i, e.target.value)} />
          <div style={{ background: "#ddd", height: 10 }}>
            <div style={{ width: v + "%", height: 10, background: "green" }} />
          </div>
        </div>
      ))}

      <h4>Main Avg: {total.toFixed(2)}%</h4>
    </div>
  );
}
