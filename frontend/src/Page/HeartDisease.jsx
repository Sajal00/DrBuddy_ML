import React, { useState, useCallback } from "react";
import { predictHeartDisease } from "../API/predictHeartDiseaseAPI";

const INITIAL_FORM_DATA = {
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
};

const SELECT_OPTIONS = {
  sex: [
    { value: 1, label: "Male" },
    { value: 0, label: "Female" },
  ],
  cp: [
    { value: 0, label: "0: Typical Angina" },
    { value: 1, label: "1: Atypical Angina" },
    { value: 2, label: "2: Non-anginal Pain" },
    { value: 3, label: "3: Asymptomatic" },
  ],
  fbs: [
    { value: 0, label: "0: False / Normal" },
    { value: 1, label: "1: True / Elevated" },
  ],
  restecg: [
    { value: 0, label: "0: Normal" },
    { value: 1, label: "1: ST-T Wave Abnormality" },
    { value: 2, label: "2: Left Ventricular Hypertrophy" },
  ],
  exang: [
    { value: 0, label: "0: No" },
    { value: 1, label: "1: Yes" },
  ],
  slope: [
    { value: 0, label: "0: Upsloping" },
    { value: 1, label: "1: Flat" },
    { value: 2, label: "2: Downsloping" },
  ],
  thal: [
    { value: 0, label: "0: Normal" },
    { value: 1, label: "1: Fixed Defect" },
    { value: 2, label: "2: Reversible Defect" },
    { value: 3, label: "3: Unknown" },
  ],
};

const FORM_FIELDS = [
  {
    name: "age",
    label: "Age (Years)",
    type: "number",
    min: 1,
    max: 120,
  },
  {
    name: "sex",
    label: "Biological Sex",
    type: "select",
  },
  {
    name: "cp",
    label: "Chest Pain Type (CP)",
    type: "select",
  },
  {
    name: "trestbps",
    label: "Resting Blood Pressure (mm Hg)",
    type: "number",
  },
  {
    name: "chol",
    label: "Serum Cholesterol (mg/dl)",
    type: "number",
  },
  {
    name: "fbs",
    label: "Fasting Blood Sugar > 120 mg/dl",
    type: "select",
  },
  {
    name: "restecg",
    label: "Resting ECG Results",
    type: "select",
  },
  {
    name: "thalach",
    label: "Max Heart Rate (Thalach)",
    type: "number",
  },
  {
    name: "exang",
    label: "Exercise Induced Angina",
    type: "select",
  },
  {
    name: "oldpeak",
    label: "ST Depression (Oldpeak)",
    type: "number",
    step: "0.1",
  },
  {
    name: "slope",
    label: "Peak Exercise ST Slope",
    type: "select",
  },
  {
    name: "ca",
    label: "Fluoroscopy Vessels (0-4) (ca)",
    type: "number",
    min: 0,
    max: 4,
  },
  {
    name: "thal",
    label: "Thalassemia Status (Thal)",
    type: "select",
  },
];

export default function HeartDisease() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]:
        name === "oldpeak" ? parseFloat(value) || 0 : parseInt(value, 10) || 0,
    }));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const response = await predictHeartDisease(formData);
      setPrediction(response.prediction);
    } catch (err) {
      setError(
        err.message || "Could not establish server connection pipeline.",
      );
    } finally {
      setLoading(false);
    }
  };

  const renderInputField = (field) => {
    const { name, label, type, ...rest } = field;

    return (
      <div key={name} style={styles.inputGroup}>
        <label style={styles.label}>{label}</label>

        {type === "select" ? (
          <select
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            style={styles.select}
          >
            {SELECT_OPTIONS[name].map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            style={styles.input}
            {...rest}
          />
        )}
      </div>
    );
  };

  const isHighRisk = prediction === 1;

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.titleContainer}>
          <h1 style={styles.mainTitle}>DrBuddy</h1>
        </div>
      </header>

      <div style={styles.layoutGrid}>
        {/* Form Section */}
        <form onSubmit={handleSubmit} style={styles.card}>
          <h2 style={styles.sectionTitle}>Patient Clinical Metrics</h2>

          <div style={styles.formGrid}>{FORM_FIELDS.map(renderInputField)}</div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Evaluating Tensors..." : "Predict Heart Disease"}
          </button>
        </form>

        {/* Output Section */}
        <section style={styles.outputSection}>
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Diagnostic Evaluation Output</h2>

            {!prediction && !loading && !error && (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>📊</div>

                <p style={styles.emptyText}>
                  Awaiting diagnostic execution request parameters. Fill out
                  clinical data values and select evaluate.
                </p>
              </div>
            )}

            {loading && (
              <div style={styles.loadingState}>
                <div style={styles.spinner}></div>

                <p>
                  Running inputs matrix through Random Forest pipeline arrays...
                </p>
              </div>
            )}

            {error && (
              <div style={styles.errorBox}>
                <strong>⚠️ Pipeline Interface Error:</strong>

                <p style={styles.errorText}>{error}</p>
              </div>
            )}

            {prediction !== null && (
              <div style={isHighRisk ? styles.riskCard : styles.clearCard}>
                <div style={styles.resultBadge}>
                  {isHighRisk ? "⚠️ HIGH RISK INDICATORS" : "✅ STATUS NORMAL"}
                </div>

                <h3 style={styles.resultHeading}>
                  {isHighRisk
                    ? "Heart Disease Presence Predicted"
                    : "No Critical Vectors Present"}
                </h3>

                <p style={styles.resultText}>
                  {isHighRisk
                    ? "The diagnostic classification pipeline has registered positive tensor matches for localized arterial vulnerabilities based on input metrics parameters."
                    : "The clinical metrics input parameters sit within nominal boundaries optimized by the machine learning algorithm clusters."}
                </p>

                <div style={styles.modelInfo}>
                  <strong>Model Accuracy:</strong> Evaluated on stratified
                  distribution matrices.
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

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

  titleContainer: {
    flex: 1,
    textAlign: "center",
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
    margin: "0 0 20px",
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

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "0.82rem",
    fontWeight: "600",
    color: "#475569",
  },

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
  },

  outputSection: {
    display: "flex",
    flexDirection: "column",
  },

  emptyState: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#94a3b8",
  },

  emptyIcon: {
    fontSize: "2.5rem",
    marginBottom: "0.5rem",
  },

  emptyText: {
    margin: 0,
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

  errorText: {
    margin: "4px 0 0",
    fontSize: "0.9rem",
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

  resultHeading: {
    margin: "0 0 8px",
    fontSize: "1.2rem",
    fontWeight: "700",
  },

  resultText: {
    margin: 0,
    fontSize: "0.92rem",
    lineHeight: "1.5",
  },

  modelInfo: {
    marginTop: "1rem",
    paddingTop: "1rem",
    borderTop: "1px solid rgba(0,0,0,0.06)",
    fontSize: "0.8rem",
    opacity: 0.8,
  },
};
