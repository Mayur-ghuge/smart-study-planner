import React, { useEffect, useState } from 'react';
import AddSubject from '../components/AddSubject';
import StudyPlan from '../components/StudyPlan';
import { fetchSubjects, createSubject } from '../services/api';

function Dashboard({ setView }) {
  const [subjects, setSubjects] = useState([]);
  const [days, setDays] = useState(1);
  const [dailyHours, setDailyHours] = useState(2);
  const [plans, setPlans] = useState([]);
  const [maxSubjects, setMaxSubjects] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔄 LOAD SUBJECTS
  const loadSubjects = async () => {
    try {
      setLoading(true);
      const data = await fetchSubjects();
      setSubjects(data);
    } catch (err) {
      console.error(err);
      setError('Unable to load subjects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  // ➕ ADD SUBJECT
  const handleAddSubject = async (subject) => {
    try {
      await createSubject(subject);
      await loadSubjects();
    } catch (err) {
      console.error(err);
      alert("Failed to add subject");
    }
  };

  // 🗑 CLEAR GENERATED PLANS ONLY
  const handleClearPlan = () => {
    setPlans([]);
  };

  // 💾 SAVE PLAN
  const handleSavePlan = (newPlan) => {
    setPlans((prev) => [...prev, newPlan]);
  };

  return (
    <div style={styles.container}>

      {/* 🔝 TOP BAR */}
      <div style={styles.topBar}>
        <div>
  <h2 style={styles.title}>📊 Dashboard</h2>

  <p style={styles.subtitle}>
    Create your personalized study schedule based on subject difficulty and study hours.
  </p>
</div>

        <button
          onClick={() => setView('home')}
          style={styles.backBtn}
        >
          ⬅ Home
        </button>
      </div>

      {/* 🔢 SUBJECT COUNT */}
      <input
        type="number"
        min="1"
        placeholder="How many subjects?"
        onChange={(e) => setMaxSubjects(parseInt(e.target.value))}
        style={styles.input}
      />

      {/* ⏱ DAILY HOURS */}
      <input
        type="number"
        min="1"
        placeholder="Daily Study Hours"
        onChange={(e) => setDailyHours(parseInt(e.target.value))}
        style={styles.input}
      />

      {/* 📅 TOTAL DAYS */}
      <input
        type="number"
        min="1"
        placeholder="Total Days"
        onChange={(e) => setDays(parseInt(e.target.value))}
        style={styles.input}
      />

      {/* ➕ ADD SUBJECT */}
      <div style={styles.card}>
        <AddSubject
          onAdd={handleAddSubject}
          subjectsCount={subjects.length}
          maxSubjects={maxSubjects}
        />
      </div>

      {/* 🔄 STATUS */}
      {loading && <p style={styles.info}>Loading subjects...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {/* 📅 PLAN */}
      {!loading && !error && (
        <div style={styles.card}>
          <StudyPlan
            subjects={subjects}
            days={days}
            dailyHours={dailyHours}
            onDeletePlan={handleClearPlan}
            onSavePlan={handleSavePlan}
          />
        </div>
      )}

      {/* 📚 SAVED PLANS */}
      {plans.length > 0 && (
        <div style={styles.card}>
          <h3 style={{ marginBottom: "10px" }}>
            📚 Saved Plans History
          </h3>

          {plans.map((plan, idx) => (
            <div key={idx} style={styles.planBox}>
              <strong>Plan {idx + 1}</strong>

              {plan.map((day, i) => (
                <p key={i} style={styles.planText}>
                  Day {i + 1}: {day.join(", ")}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

/* 🔥 STYLES */
const styles = {
  container: {
  maxWidth: '900px',
  margin: 'auto',
  padding: '20px',
  minHeight: '100vh'
},

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },

  title: {
    margin: 0
  },

  subtitle: {
  marginTop: "5px",
  color: "#666",
  fontSize: "14px",
  lineHeight: "1.5"
},

  card: {
    background: '#ffffff',
    padding: '20px',
    marginBottom: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
  },

  backBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#333",
    color: "white",
    cursor: "pointer"
  },

  input: {
    marginBottom: "15px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "100%"
  },

  info: {
    textAlign: "center"
  },

  error: {
    color: "red",
    textAlign: "center"
  },

  planBox: {
  background: "#f9f9f9",
  padding: "12px",
  borderRadius: "8px",
  marginBottom: "12px",
  border: "1px solid #eee"
},

  planText: {
    margin: "5px 0",
    fontSize: "14px"
  }
};

export default Dashboard;