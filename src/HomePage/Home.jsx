// Home.jsx
import React, { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  console.log(toggleTheme);

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: 20,
      }}
    >
      <h1>Giao diện hiện tại: {theme}</h1>
      <button onClick={toggleTheme}>Đổi theme</button>
    </div>
  );
}

export default Home;
