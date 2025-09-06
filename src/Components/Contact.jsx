import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill all fields");
      return;
    }
    if (!validateEmail(form.email)) {
      setError("Please enter a valid email address");
      return;
    }
    setError("");
    alert(`Your message has been sent`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" style={styles.container}>
      <h2 style={styles.title}>Contact Me</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <p style={styles.error}>{error}</p>}
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />
        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>Send</button>
      </form>
    </section>
  );
};

export default Contact;

const styles = {
  container: {
    padding: "6rem 2rem",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "2rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    maxWidth: "400px",
    margin: "0 auto",
  },
  input: {
    padding: "0.8rem",
    fontSize: "1rem",
    borderRadius: "0.3rem",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "0.8rem",
    fontSize: "1rem",
    borderRadius: "0.3rem",
    border: "1px solid #ccc",
    resize: "vertical",
    minHeight: "100px",
  },
  button: {
    padding: "0.8rem",
    fontSize: "1rem",
    borderRadius: "0.3rem",
    border: "none",
    backgroundColor: "#243624ff",
    color: "#fff",
    cursor: "pointer",
  },
  error: {
    color: "red",
  },
};
