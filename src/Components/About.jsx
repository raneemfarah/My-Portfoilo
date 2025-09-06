import React from "react";

const About = () => {
  return (
    <section id="about" style={styles.container}>
      <h1 style={styles.name}>Hi! I'm Raneem</h1>
      <h2 style={styles.skills}>Fullstack Developer &  Data Science Student</h2>
      <p style={styles.bio}>
        I love creating interactive web projects that combine coding and creativity
      </p>
    </section>
  );
};

export default About;
const styles = {
  container: {
    padding: "6rem 2rem",
    textAlign: "center",
  },
  name: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  skills: {
    fontSize: "1.5rem",
    fontWeight: "500",
    marginBottom: "1rem",
    color: "black",
  },
  bio: {
    fontSize: "1.2rem",
    lineHeight: "1.6",
    maxWidth: "600px",
    margin: "0 auto",
  },
};
