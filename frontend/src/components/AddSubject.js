import { useState } from "react";

function AddSubject({ onAdd, subjectsCount, maxSubjects }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ validation
    if (!name.trim() || !difficulty) {
      alert("⚠️ Fill all required fields");
      return;
    }

    // ✅ subject limit check
    if (maxSubjects && subjectsCount >= maxSubjects) {
      alert("❌ Subject limit reached");
      return;
    }

    const subject = {
      name: name.trim(),
      description: description.trim(),
      difficulty: difficulty
    };

    // 🔥 DEBUG (IMPORTANT)
    console.log("Sending subject:", subject);

    // ✅ SAFE CALL
    if (typeof onAdd === "function") {
      onAdd(subject);
    } else {
      console.error("onAdd is not a function ❌");
    }

    // reset form
    setName("");
    setDescription("");
    setDifficulty("");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>➕ Add Subject</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          type="text"
          placeholder="Subject Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.input}
        />

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={styles.input}
        >
          <option value="">Select Difficulty</option>
          <option value="HARD">🔥 Hard</option>
          <option value="MEDIUM">📘 Medium</option>
          <option value="EASY">✨ Easy</option>
        </select>

        <button type="submit" style={styles.button}>
          Add Subject
        </button>
      </form>
    </div>
  );
}

/* 🔥 STYLES */
const styles = {
  container: {
    textAlign: "center"
  },
  title: {
    marginBottom: "15px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default AddSubject;