import React from "react";
import project1 from "../assets/1st-project.png";
import project2 from "../assets/2nd-project.png";
import project3 from "../assets/3rd-project.png";


const projects = [
  {
    title: "Movie Search App",
    image: project1,
    description: "A website with a large collection of movies allowing users to easily search for any film they want, with organized and visually appealing movie details"
  },
  {
    title: "Wadq Perfume Page",
    image: project2,
    description: "A carefully designed website highlighting the Wadq perfume, showcasing its features and details clearly providing a comfortable user experience"
  },
  {
    title: "Event Management App",
    image: project3,
    description: "A website for managing events that allows admins to organize and manage events easily, while enabling users to browse and book events quickly and effortlessly"
  },
];

const Projects = () => {
  return (
    <section id="projects" style={styles.container}>
      <h2 style={styles.title}>My Projects</h2>
      <div style={styles.cardsContainer}>
        {projects.map((project, index) => (
          <div key={index} style={styles.card}>
            <img src={project.image} alt={project.title} style={styles.image} />
            <div style={styles.cardContent}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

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
    gap: "2rem",
    flexWrap: "wrap",
  },
  card: {
    width: "300px",
    border: "1px solid #ccc",
    borderRadius: "0.5rem",
    overflow: "hidden",
    textAlign: "left",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  cardContent: {
    padding: "1rem",
  },
};
