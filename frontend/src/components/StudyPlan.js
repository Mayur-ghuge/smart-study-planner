import { useState } from "react";

function StudyPlan({ subjects, days, dailyHours, onDeletePlan, onSavePlan }) {
  const [plan, setPlan] = useState([]);

  const generatePlan = () => {
    if (!subjects.length || !days || !dailyHours) {
      alert("⚠️ Fill all inputs properly");
      return;
    }

    const weightMap = {
      HARD: 3,
      MEDIUM: 2,
      EASY: 1
    };

    const totalWeight = subjects.reduce(
      (sum, s) => sum + weightMap[s.difficulty],
      0
    );

    const dayPlans = [];

    for (let d = 0; d < days; d++) {
      const today = [];

      subjects.forEach((subject) => {
        const weight = weightMap[subject.difficulty];

        const hours = ((weight / totalWeight) * dailyHours).toFixed(1);

        let suggestion = "";

        if (subject.difficulty === "HARD") {
          suggestion = "🔥 Deep Focus";
        } else if (subject.difficulty === "MEDIUM") {
          suggestion = "📘 Practice";
        } else {
          suggestion = "✨ Revision";
        }

        today.push(`${subject.name} (${hours}h) - ${suggestion}`);
      });

      dayPlans.push(today);
    }

    setPlan(dayPlans);
    onSavePlan(dayPlans);
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2 style={styles.title}>📅 Study Plan</h2>

        <div>
          <button onClick={generatePlan} style={styles.generateBtn}>
            🚀 Generate
          </button>

          {plan.length > 0 && (
            <button onClick={onDeletePlan} style={styles.deleteBtn}>
              🗑 Clear
            </button>
          )}
        </div>
      </div>

      {/* NEW TITLE */}
      <h3 style={styles.scheduleTitle}>
        📅 Generated Study Schedule
      </h3>

      {plan.length === 0 ? (
        <p style={styles.emptyText}>
          No study plan generated yet. Add subjects and click Generate.
        </p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Day</th>
              <th style={styles.th}>Subjects</th>
            </tr>
          </thead>

          <tbody>
            {plan.map((items, index) => (
              <tr key={index}>
                <td style={styles.td}>
                  <strong>Day {index + 1}</strong>
                </td>

                <td style={styles.td}>
                  {items.join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* STYLES */
const styles = {
  container: {
    textAlign: "center"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  title: {
    marginBottom: "15px"
  },

  scheduleTitle: {
    marginTop: "10px",
    marginBottom: "15px",
    color: "#333"
  },

  emptyText: {
    color: "#666",
    marginTop: "20px"
  },

  generateBtn: {
    marginRight: "10px",
    padding: "8px 14px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  deleteBtn: {
    padding: "8px 14px",
    border: "none",
    background: "#f44336",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px"
  },

  th: {
    background: "#4CAF50",
    color: "white",
    padding: "12px",
    border: "1px solid #ddd"
  },

  td: {
    padding: "12px",
    border: "1px solid #ddd",
    textAlign: "left"
  }
};

export default StudyPlan;