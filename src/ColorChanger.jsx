import { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("#d3d3d3"); // default lightgrey

  const changeColor = () => {
    const randomColor =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
    setColor(randomColor);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div
        style={{
          width: "300px",
          height: "200px",
          backgroundColor: color,
          margin: "0 auto 20px",
          border: "2px solid black",
        }}
      ></div>

      <button onClick={changeColor}>Change Color</button>

      <p style={{ marginTop: "15px", fontSize: "18px" }}>Hex Code: {color}</p>
    </div>
  );
}

export default ColorChanger;
