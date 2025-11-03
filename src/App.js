import React, { useState, useEffect } from "react";

function JamDigital() {
  const [waktu, setWaktu] = useState(new Date());

  // Gunakan useEffect untuk memperbarui waktu setiap detik
  useEffect(() => {
    const timer = setInterval(() => {
      setWaktu(new Date());
    }, 1000);

    // Bersihkan interval saat komponen di-unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>⏰ Jam Digital</h1>
      <h2>{waktu.toLocaleTimeString()}</h2>
    </div>
  );
}

export default JamDigital;
