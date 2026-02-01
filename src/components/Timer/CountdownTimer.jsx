import React from "react";
import { useState, useEffect } from "react";

export default function CountdownTimer() {
  const [time, setTime] = useState(10000);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setTime(t => Math.max(0, t - 100));
    }, 100);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div>
      <h2>Timer</h2>
      <p>{(time / 1000).toFixed(1)}s</p>
      <button onClick={() => setActive(!active)}>
        {active ? "Pause" : "Start"}
      </button>
    </div>
  );
}
