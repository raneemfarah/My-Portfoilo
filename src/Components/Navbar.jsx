import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <ul style={styles.ul}>
        <li>
          <a href="#about" style={styles.link}>About</a>
        </li>
        <li>
          <a href="#skills" style={styles.link}>Skills</a>
        </li>
        <li>
          <a href="#projects" style={styles.link}>Projects</a>
        </li>
        <li>
          <a href="#contact" style={styles.link}>Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
const styles = {
  nav: {
    position: "fixed",
    top: 0,
    width: "100%",
    backgroundColor: "#243624ff",
    padding: "1rem 2rem",
    zIndex: 1000,
  },
  ul: {
    display: "flex",
    listStyle: "none",
    justifyContent: "space-around",
    margin: 0,
    padding: 0,
    flexWrap: "wrap",
  },
  link: {
    color: "#fff6f6ff",
    textDecoration: "none",
    fontWeight: 500,
    cursor: "pointer",
    margin: "0.5rem 0", 
  },
};

