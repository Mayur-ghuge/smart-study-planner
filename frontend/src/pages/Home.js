import React from "react";

function Home({ setView }) {
  return (
    <div style={styles.container}>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1 style={styles.title}>
          📚 AI-Powered Smart Study Planner
        </h1>

        <p style={styles.subtitle}>
          Generate personalized study schedules based on subject difficulty,
          available study hours, and study duration. Stay organized,
          improve productivity, and achieve your learning goals efficiently.
        </p>

        <button
          style={styles.button}
          onClick={() => setView("dashboard")}
        >
          Get Started 🚀
        </button>
      </div>

      {/* FEATURES SECTION */}
      <div style={styles.features}>

        <div style={styles.card}>
          <h3>🧠 Smart Planning</h3>
          <p>
            Generate study plans based on your available time and total study days.
          </p>
        </div>

        <div style={styles.card}>
          <h3>📅 Organized Schedule</h3>
          <p>
            Distribute subjects efficiently across multiple days for balanced learning.
          </p>
        </div>

        <div style={styles.card}>
          <h3>⚡ Simple & Fast</h3>
          <p>
            Easy-to-use interface that helps students quickly create study schedules.
          </p>
        </div>

        <div style={styles.card}>
          <h3>🎯 Difficulty Based Allocation</h3>
          <p>
            Automatically allocate more study hours to difficult subjects using a weighted approach.
          </p>
        </div>

      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <p>
          Built with ❤️ using React.js and Spring Boot
        </p>
      </div>

    </div>
  );
}

/* STYLES */
const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    minHeight: "100vh",
    background: "#f5f7fa"
  },

  hero: {
    marginBottom: "50px",
    marginTop: "30px"
  },

  title: {
    fontSize: "42px",
    marginBottom: "15px",
    fontWeight: "bold",
    color: "#222"
  },

  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "30px",
    maxWidth: "700px",
    marginInline: "auto",
    lineHeight: "1.7"
  },

  button: {
    padding: "14px 28px",
    borderRadius: "10px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    maxWidth: "1200px",
    margin: "0 auto"
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    width: "260px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  footer: {
    marginTop: "50px",
    color: "#777",
    fontSize: "14px"
  }
};

export default Home;