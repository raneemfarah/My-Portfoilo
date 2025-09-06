import React from "react";

const skills = [
  "Python","Machine Learning & AI Basics", "React.js","JavaScript","HTML & CSS",

];
const Skills = () => {
  return (
    <section id="skills" style={styles.container}>
      <h2 style={styles.title}>My Skills</h2>
      <div style={styles.cardsContainer}>
        {skills.map((skill, index) => (
          <div key={index} style={styles.card}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
const styles = {
  container: {
    padding: "6rem 2rem",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "2rem",
  },
  cardsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#243624ff",
    color: "#fff",
    padding: "1rem 2rem",
    borderRadius: "0.5rem",
    fontWeight: "500",
    fontSize: "1.1rem",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "default",
  },
};

styles.card[':hover'] = {
  transform: "translateY(-5px)",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
};
