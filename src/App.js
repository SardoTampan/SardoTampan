import React, { useState } from "react";

function App() {
  // Membuat state "count" dengan nilai awal 0
  const [count, setCount] = useState(0);

  // Fungsi untuk menambah count
  const tambah = () => {
    setCount(count + 1);
  };

  // Fungsi untuk mengurangi count
  const kurang = () => {
    if (count > 0) setCount(count - 1);
  };

  // Fungsi untuk mereset count ke 0
  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <button onClick={tambah}>Tambah</button>
      <button onClick={kurang} style={{ margin: "0 10px" }}>
        Kurang
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
