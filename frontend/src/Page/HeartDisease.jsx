import React, { useState } from "react";
import { predictHeartDisease } from "../API/predictHeartDiseaseAPI";

export default function HeartDisease() {
  // Initialize state using your sample data schema as baseline defaults
  const [formData, setFormData] = useState({
    age: 52,
    sex: 1,
    cp: 0,
    trestbps: 125,
    chol: 212,
    fbs: 0,
    restecg: 1,
    thalach: 168,
    exang: 0,
    oldpeak: 1.0,
    slope: 2,
    ca: 0,
    thal: 2,
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle value changes safely mapping numbers appropriately
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "oldpeak" ? parseFloat(value) || 0 : parseInt(value, 10) || 0,
    }));
  };

  const handleSubmit = async (e) => {
    console.log("cALLLLLINH");

    e.preventDefault();
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const data = await predictHeartDisease(formData);
      console.log("data", data);
      setPrediction(data.prediction);
    } catch (err) {
      setError(
        err.message || "Could not establish server connection pipeline.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Branding Header Area */}
      <div style={styles.header}>
        <div style={styles.brandIcon}>❤</div>
        <div>
          <h1 style={styles.mainTitle}>DrBuddy</h1>
          <p style={styles.tagline}>
            Heart Disease Diagnostic Module // Random Forest Pipeline
          </p>
        </div>
      </div>

      <div style={styles.layoutGrid}>
        {/* Left Side: Parameters Entry Form */}
        <form onSubmit={handleSubmit} style={styles.card}>
          <h2 style={styles.sectionTitle}>Patient Clinical Metrics</h2>
          <div style={styles.formGrid}>
            {/* Age */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Age (Years)</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                style={styles.input}
                min="1"
                max="120"
              />
            </div>

            {/* Sex */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Biological Sex</label>
              <select
                name="sex"
                value={formData.sex}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value={1}>Male</option>
                <option value={0}>Female</option>
              </select>
            </div>

            {/* Chest Pain */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Chest Pain Type (CP)</label>
              <select
                name="cp"
                value={formData.cp}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value={0}>0: Typical Angina</option>
                <option value={1}>1: Atypical Angina</option>
                <option value={2}>2: Non-anginal Pain</option>
                <option value={3}>3: Asymptomatic</option>
              </select>
            </div>

            {/* Resting Blood Pressure */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Resting Blood Pressure (mm Hg)</label>
              <input
                type="number"
                name="trestbps"
                value={formData.trestbps}
                onChange={handleInputChange}
                style={styles.input}
              />
            </div>

            {/* Serum Cholesterol */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Serum Cholesterol (mg/dl)</label>
              <input
                type="number"
                name="chol"
                value={formData.chol}
                onChange={handleInputChange}
                style={styles.input}
              />
            </div>

            {/* Fasting Blood Sugar */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Fasting Blood Sugar &gt; 120 mg/dl
              </label>
              <select
                name="fbs"
                value={formData.fbs}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value={0}>0: False / Normal</option>
                <option value={1}>1: True / Elevated</option>
              </select>
            </div>

            {/* Resting ECG */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Resting ECG Results</label>
              <select
                name="restecg"
                value={formData.restecg}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value={0}>0: Normal</option>
                <option value={1}>1: ST-T Wave Abnormality</option>
                <option value={2}>2: Left Ventricular Hypertrophy</option>
              </select>
            </div>

            {/* Max Heart Rate (Thalach) */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Max Heart Rate (Thalach)</label>
              <input
                type="number"
                name="thalach"
                value={formData.thalach}
                onChange={handleInputChange}
                style={styles.input}
              />
            </div>

            {/* Exercise Induced Angina */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Exercise Induced Angina</label>
              <select
                name="exang"
                value={formData.exang}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value={0}>0: No</option>
                <option value={1}>1: Yes</option>
              </select>
            </div>

            {/* Oldpeak */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>ST Depression (Oldpeak)</label>
              <input
                type="number"
                step="0.1"
                name="oldpeak"
                value={formData.oldpeak}
                onChange={handleInputChange}
                style={styles.input}
              />
            </div>

            {/* Slope */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Peak Exercise ST Slope</label>
              <select
                name="slope"
                value={formData.slope}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value={0}>0: Upsloping</option>
                <option value={1}>1: Flat</option>
                <option value={2}>2: Downsloping</option>
              </select>
            </div>

            {/* Major Vessels (ca) */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Fluoroscopy Vessels (0-4) (ca)</label>
              <input
                type="number"
                name="ca"
                min="0"
                max="4"
                value={formData.ca}
                onChange={handleInputChange}
                style={styles.input}
              />
            </div>

            {/* Thalassemia status */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Thalassemia Status (Thal)</label>
              <select
                name="thal"
                value={formData.thal}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value={0}>0: Normal</option>
                <option value={1}>1: Fixed Defect</option>
                <option value={2}>2: Reversible Defect</option>
                <option value={3}>3: Unknown</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Evaluating Tensors..." : "Predict Heart Disease"}
          </button>
        </form>

        {/* Right Side: Execution Output Displays */}
        <div style={styles.outputSection}>
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Diagnostic Evaluation Output</h2>

            {/* Initial Empty State */}
            {prediction === null && !loading && !error && (
              <div style={styles.emptyState}>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
                  📊
                </div>
                <p style={{ margin: 0 }}>
                  Awaiting diagnostic execution request parameters. Fill out
                  clinical data values and select evaluate.
                </p>
              </div>
            )}

            {/* Processing State */}
            {loading && (
              <div style={styles.loadingState}>
                <div style={styles.spinner}></div>
                <p>
                  Running inputs matrix through Random Forest pipeline arrays...
                </p>
              </div>
            )}

            {/* Error Fallback */}
            {error && (
              <div style={styles.errorBox}>
                <strong>⚠️ Pipeline Interface Error:</strong>
                <p style={{ margin: "4px 0 0 0", fontSize: "0.9rem" }}>
                  {error}
                </p>
              </div>
            )}

            {/* Dynamic Results Metric Display */}
            {prediction !== null && (
              <div
                style={prediction === 1 ? styles.riskCard : styles.clearCard}
              >
                <div style={styles.resultBadge}>
                  {prediction === 1
                    ? "⚠️ HIGH RISK INDICATORS"
                    : "✅ STATUS NORMAL"}
                </div>
                <h3 style={styles.resultHeading}>
                  {prediction === 1
                    ? "Heart Disease Presence Predicted"
                    : "No Critical Vectors Present"}
                </h3>
                <p style={styles.resultText}>
                  {prediction === 1
                    ? "The diagnostic classification pipeline has registered positive tensor matches for localized arterial vulnerabilities based on input metrics parameters."
                    : "The clinical metrics input parameters sit within nominal boundaries optimized by the machine learning algorithm clusters."}
                </p>
                <div
                  style={{
                    marginTop: "1rem",
                    paddingTop: "1rem",
                    borderTop: "1px solid rgba(0,0,0,0.06)",
                    fontSize: "0.8rem",
                    opacity: 0.8,
                  }}
                >
                  <strong>Model Accuracy:</strong> Evaluated on stratified
                  distribution matrices.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Modern Clean CSS Design Spec Styles object
const styles = {
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "20px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: "#1e293b",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "25px",
    borderBottom: "2px solid #e2e8f0",
    paddingBottom: "15px",
  },
  brandIcon: {
    fontSize: "2rem",
    backgroundColor: "#fef2f2",
    padding: "8px 12px",
    borderRadius: "10px",
    border: "1px solid #fee2e2",
  },
  mainTitle: {
    margin: 0,
    fontSize: "1.8rem",
    fontWeight: "800",
    color: "#ef4444",
  },
  tagline: { margin: 0, color: "#64748b", fontSize: "0.9rem" },
  layoutGrid: {
    display: "grid",
    gridTemplateColumns: "1.3fr 1fr",
    gap: "25px",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  sectionTitle: {
    margin: "0 0 20px 0",
    fontSize: "1.2rem",
    fontWeight: "700",
    color: "#0f172a",
    borderBottom: "1px solid #f1f5f9",
    paddingBottom: "8px",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
    marginBottom: "20px",
  },
  inputGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "0.82rem", fontWeight: "600", color: "#475569" },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "0.9rem",
    backgroundColor: "#f8fafc",
  },
  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "0.9rem",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "#ffffff",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  outputSection: { display: "flex", flexDirection: "column" },
  emptyState: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#94a3b8",
    fontSize: "0.9rem",
    lineHeight: "1.5",
  },
  loadingState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    padding: "40px 20px",
    color: "#2563eb",
    fontWeight: "600",
  },
  spinner: {
    width: "30px",
    height: "30px",
    border: "3px solid #dbeafe",
    borderTop: "3px solid #2563eb",
    borderRadius: "50%",
  },
  errorBox: {
    backgroundColor: "#fef2f2",
    border: "1px solid #fee2e2",
    borderRadius: "8px",
    padding: "15px",
    color: "#b91c1c",
  },
  riskCard: {
    backgroundColor: "#fff5f5",
    border: "1px solid #feb2b2",
    borderRadius: "8px",
    padding: "20px",
    color: "#9b2c2c",
  },
  clearCard: {
    backgroundColor: "#f0fff4",
    border: "1px solid #9ae6b4",
    borderRadius: "8px",
    padding: "20px",
    color: "#22543d",
  },
  resultBadge: {
    display: "inline-block",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "0.75rem",
    fontWeight: "800",
    backgroundColor: "rgba(0,0,0,0.06)",
    marginBottom: "10px",
  },
  resultHeading: { margin: "0 0 8px 0", fontSize: "1.2rem", fontWeight: "700" },
  resultText: { margin: 0, fontSize: "0.92rem", lineHeight: "1.5" },
};
