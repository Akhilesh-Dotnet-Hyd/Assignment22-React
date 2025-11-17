import React from "react";

const Header = () => {
  return (
    <header style={{  backgroundColor: "#d31f1fff", color: "white" }}>
      <h1>My React App</h1>
      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
};

export default Header;
